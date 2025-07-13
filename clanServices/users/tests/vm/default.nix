{
  name = "service-users";

  clan = {
    test.useContainers = false;
    directory = ./.;
    inventory = {
      machines.machine = { };

      instances = {
        users-root = {
          module.name = "users";
          module.input = "self";
          roles.default.machines.machine.settings = {
            user = "root";
            prompt = false;
          };
        };
        users-testuser = {
          module.name = "users";
          module.input = "self";
          roles.default.machines.machine.settings = {
            user = "testuser";
            prompt = false;
          };
        };
        users-admin = {
          module.name = "users";
          module.input = "self";
          roles.default.machines.machine.settings = {
            user = "admin";
            prompt = false;
            groups = [ "wheel" ];
          };
        };
      };
    };
  };

  nodes = {
    machine =
      { pkgs, lib, ... }:
      {
        environment.systemPackages = [ pkgs.tree ]; # TODO: debug

        clan.core.vars.generators.user-password-root.files.user-password.deploy = lib.mkForce true;
        clan.core.vars.generators.user-password-testuser.files.user-password.deploy = lib.mkForce true;
      };
  };

  testScript = ''
    start_all()

    machine.wait_for_unit("multi-user.target")

    # Assert that the testuser exists
    machine.succeed("id testuser")

    # TODO: debug
    machine.succeed("tree /run/secrets/vars")

    machine.fail("su - admin -c 'echo wrong-password | su - testuser -c \"echo Login successful\"'")

    output = machine.succeed("sudo --reset-timestamp --stdin -u testuser echo Login successful < /run/secrets/vars/user-password-testuser/user-password")
    assert output.strip() == "Login successful", f"Failed to log in as testuser: {output=}"

    machine.fail("sudo --reset-timestamp --stdin -iu root echo Login successful < /run/secrets/vars/user-password-testuser/user-password")

    output = machine.succeed("sudo --reset-timestamp --stdin -u root echo Login successful < /run/secrets/vars/user-password-root/user-password")
    assert output.strip() == "Login successful", f"Failed to log in as root: {output=}"
  '';
}
