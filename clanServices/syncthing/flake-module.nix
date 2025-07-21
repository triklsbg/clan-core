{
  self,
  lib,
  ...
}:
let
  module = lib.modules.importApply ./default.nix {
    inherit (self) packages;
  };
in
{
  clan.modules.syncthing = module;

  perSystem =
    { ... }:
    {
      clan.nixosTests.syncthing = {
        imports = [ ./tests/vm/default.nix ];

        clan.modules."@clan/syncthing" = module;
      };
    };
}
