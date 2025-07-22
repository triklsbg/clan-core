{
  # lib,
  # config,
  # pkgs,
  ...
}:
{
  _class = "clan.service";
  manifest.name = "clan-core/syncthing";
  manifest.description = "A secure, file synchronization app for devices over networks";

  roles.introducer = {
    interface =
      { lib, ... }:
      {
        options = {

          # TODO is this option even needed or used anywhere?
          id = lib.mkOption {
            description = ''
              The ID of the machine.
              It is generated automatically by default.
            '';
            type = lib.types.nullOr lib.types.str;
            example = "BABNJY4-G2ICDLF-QQEG7DD-N3OBNGF-BCCOFK6-MV3K7QJ-2WUZHXS-7DTW4AS";
            # default = config.clan.core.vars.generators.syncthing.files."id".value;
            defaultText = "config.clan.core.vars.generators.syncthing.files.\"id\".value";
          };
          introducer = lib.mkOption {
            description = ''
              The introducer for the machine.
            '';
            type = lib.types.nullOr lib.types.str;
            default = null;
          };
          autoAcceptDevices = lib.mkOption {
            description = ''
              Auto accept incoming device requests.
              Should only be used on the introducer.
            '';
            type = lib.types.bool;
            default = false;
          };
          autoShares = lib.mkOption {
            description = ''
              Auto share the following Folders by their ID's with introduced devices.
              Should only be used on the introducer.
            '';
            type = lib.types.listOf lib.types.str;
            default = [ ];
            example = [
              "folder1"
              "folder2"
            ];
          };
        };
      };

    perInstance =
      {
        # instanceName,
        roles,
        settings,
        ...
      }:
      {
        nixosModule =
          {
            ...
          }:
          {
            _module.args = {
              inherit settings roles;
              introducerID = null;
            };
            imports = [
              ./shared.nix
            ];
          };
      };
  };

  roles.peer = {
    interface =
      { lib, ... }:
      {
        options = {

          # TODO is this option even needed or used anywhere?
          id = lib.mkOption {
            description = ''
              The ID of the machine.
              It is generated automatically by default.
            '';
            type = lib.types.nullOr lib.types.str;
            example = "BABNJY4-G2ICDLF-QQEG7DD-N3OBNGF-BCCOFK6-MV3K7QJ-2WUZHXS-7DTW4AS";
            # default = config.clan.core.vars.generators.syncthing.files."id".value;
            defaultText = "config.clan.core.vars.generators.syncthing.files.\"id\".value";
          };
          introducer = lib.mkOption {
            description = ''
              The introducer for the machine.
            '';
            type = lib.types.nullOr lib.types.str;
            default = null;
          };
          autoAcceptDevices = lib.mkOption {
            description = ''
              Auto accept incoming device requests.
              Should only be used on the introducer.
            '';
            type = lib.types.bool;
            default = false;
          };
          autoShares = lib.mkOption {
            description = ''
              Auto share the following Folders by their ID's with introduced devices.
              Should only be used on the introducer.
            '';
            type = lib.types.listOf lib.types.str;
            default = [ ];
            example = [
              "folder1"
              "folder2"
            ];
          };

        };
      };

    perInstance =
      {
        # instanceName,
        roles,
        settings,
        ...
      }:
      {
        nixosModule =
          {
            lib,
            config,
            ...
          }:
          {
            _module.args =

              let
                introducer = builtins.head (lib.attrNames roles.introducer.machines);

                introducerIDPath =
                  if settings.introducer == null then
                    "${config.clan.core.settings.directory}/vars/per-machine/${introducer}/syncthing/id/value"
                  else
                    "${config.clan.core.settings.directory}/vars/per-machine/${settings.introducer}/syncthing/id/value";

                introducerID = lib.strings.removeSuffix "\n" (
                  if builtins.pathExists introducerIDPath then
                    builtins.readFile introducerIDPath
                  else
                    throw "${introducerIDPath} does not exists. Please run `clan vars generate ${introducer}` to generate the introducer device id"
                );
              in
              {
                inherit settings roles introducerID;
              };

            imports = [
              ./shared.nix
            ];
          };
      };
  };
}
