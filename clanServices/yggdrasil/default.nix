# Example clan service. See https://docs.clan.lol/guides/services/community/
# for more details

# The test for this module in ./tests/vm/default.nix shows an example of how
# the service is used.

{ packages }:
{ ... }:
{
  _class = "clan.service";
  manifest.name = "clan-core/yggdrasil";
  manifest.description = "Yggdrasil VPN";

  roles.default = {
    # interface =
    #   { lib, ... }:
    #   {
    #     # Here we define the settings for this role. They will be accessible
    #     # via `roles.morning.settings` in the role
    #
    #     options.greeting = lib.mkOption {
    #       type = lib.types.str;
    #       default = "Good morning";
    #       description = "The greeting to use";
    #     };
    #   };
    # Maps over all instances and produces one result per instance.
    perInstance =
      {
        # Role settings for this machine/instance
        settings,

        # The name of this instance of the service
        instanceName,

        # The current machine
        machine,

        # All roles of this service, with their assigned machines
        roles,
        ...
      }:
      {
        # Analog to 'perSystem' of flake-parts.
        # For every instance of this service we will add a nixosModule to a morning-machine
        nixosModule =
          { config, pkgs, ... }:
          {

            clan.core.vars.generators.yggdrasil = {

              files.privateKey = { };

              runtimeInputs = with pkgs; [
                yggdrasil
                jq
              ];

              script = ''
                yggdrasil -genconf -json | jq 'to_entries|map(select(.key|endswith("Key")))|from_entries' > $out/privateKey
              '';
            };

            services.yggdrasil = {
              persistentKeys = true;
              enable = true;
            };

            systemd.services.yggdrasil.serviceConfig.BindReadOnlyPaths = [
              "${config.clan.core.vars.generators.yggdrasil.files.privateKey.path}:/var/lib/yggdrasil/keys.json"
            ];

            # Interaction examples what you could do here:
            # - Get some settings of this machine
            # settings.ipRanges
            #
            # - Get all evening names:
            # allEveningNames = lib.attrNames roles.evening.machines
            #
            # - Get all roles of the machine:
            # machine.roles
            #
            # - Get the settings that where applied to a specific evening machine:
            # roles.evening.machines.peer1.settings
            # environment.etc.hello.text = "${settings.greeting} World!";
          };
      };
  };

  # This part gets applied to all machines, regardless of their role.
  # perMachine =
    # { machine, ... }:
    # {
      # nixosModule =
      #   { pkgs, ... }:
      #   {
      #     environment.systemPackages = [
      #       (pkgs.writeShellScriptBin "greet-world" ''
      #         #!${pkgs.bash}/bin/bash
      #         set -euo pipefail
      #
      #         cat /etc/hello
      #         echo " I'm ${machine.name}"
      #       '')
      #     ];
      #   };
    # };
}
