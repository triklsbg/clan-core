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
  clan.modules.static-hosts = module;

  perSystem =
    { ... }:
    {
      clan.nixosTests.static-hosts = {
        imports = [ ./tests/vm/default.nix ];
        clan.modules.static-hosts = module;
      };
    };
}
