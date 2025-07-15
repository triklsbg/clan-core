{ ... }:
{
  flake.clanModules = builtins.throw ''
    clanModules have been removed!

    Refer to https://docs.clan.lol/guides/migrations/migrate-inventory-services for migration.
  '';
}
