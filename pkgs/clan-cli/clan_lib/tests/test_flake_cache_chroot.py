"""Test flake cache with chroot stores."""

import os
import tempfile
from pathlib import Path

import pytest

from clan_lib.flake.flake import FlakeCache, FlakeCacheEntry


def test_flake_cache_with_chroot_store(
    tmp_path: Path, monkeypatch: pytest.MonkeyPatch
) -> None:
    """Test that flake cache works correctly with chroot stores."""
    # Create a mock store path
    normal_store = "/nix/store"
    chroot_store = str(tmp_path / "nix" / "store")

    # Create the chroot store directory
    Path(chroot_store).mkdir(parents=True)

    # Create a fake derivation in the chroot store with proper nix store format
    fake_drv = "abcd1234abcd1234abcd1234abcd1234-test-package"
    fake_store_path = f"{chroot_store}/{fake_drv}"
    Path(fake_store_path).mkdir(parents=True)

    # Test 1: Cache entry with normal store path
    cache = FlakeCache()

    # Insert a store path that doesn't exist in the normal store
    non_existent_path = f"{normal_store}/{fake_drv}"
    cache.insert({"test": {"package": non_existent_path}}, "")

    # Without chroot store, this should be uncached (path doesn't exist)
    assert not cache.is_cached("test.package")

    # Test 2: Set CLAN_TEST_STORE to chroot store parent
    # CLAN_TEST_STORE should point to the parent of nix/store
    monkeypatch.setenv("CLAN_TEST_STORE", str(tmp_path))

    # Create a new cache with the chroot store
    cache2 = FlakeCache()

    # Insert the same path but now it should use chroot store
    cache2.insert({"test": {"package": fake_store_path}}, "")

    # This should be cached because the path exists in chroot store
    assert cache2.is_cached("test.package")

    # Test 3: Cache persistence with chroot store
    cache_file = tmp_path / "cache.json"
    cache2.save_to_file(cache_file)

    # Load cache in a new instance
    cache3 = FlakeCache()
    cache3.load_from_file(cache_file)

    # Should still be cached with chroot store
    assert cache3.is_cached("test.package")

    # Test 4: Cache validation fails when chroot store changes
    monkeypatch.setenv("CLAN_TEST_STORE", "/different")

    # Same cache should now be invalid
    assert not cache3.is_cached("test.package")


def test_flake_cache_entry_store_path_validation() -> None:
    """Test that FlakeCacheEntry correctly validates store paths."""
    # Test with default store
    entry = FlakeCacheEntry()

    # Insert a non-existent store path with proper format
    fake_path = "/nix/store/abcd1234abcd1234abcd1234abcd1234-fake-package"
    entry.insert(fake_path, [])

    # Should not be cached because path doesn't exist
    assert not entry.is_cached([])

    # Test with environment variable
    with tempfile.TemporaryDirectory() as tmpdir:
        # Create nix/store structure
        store_dir = Path(tmpdir) / "nix" / "store"
        store_dir.mkdir(parents=True)

        # Create a fake store path with proper format
        fake_drv = "test1234test1234test1234test1234-package"
        fake_path_obj = store_dir / fake_drv
        fake_path_obj.mkdir()
        fake_path = str(fake_path_obj)

        # Set CLAN_TEST_STORE to parent of store dir
        old_env = os.environ.get("CLAN_TEST_STORE")
        try:
            os.environ["CLAN_TEST_STORE"] = str(tmpdir)

            entry2 = FlakeCacheEntry()
            entry2.insert(str(fake_path), [])

            # Should be cached because path exists
            assert entry2.is_cached([])

        finally:
            if old_env is None:
                os.environ.pop("CLAN_TEST_STORE", None)
            else:
                os.environ["CLAN_TEST_STORE"] = old_env
