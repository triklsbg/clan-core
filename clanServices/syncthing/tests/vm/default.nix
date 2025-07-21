{
  name = "syncthing";

  clan = {
    # test.useContainers = false;
    directory = ./.;
    inventory = {

      machines.introducer = { };
      machines.peer1 = { };
      machines.peer2 = { };

      instances."test" = {
        module.name = "@clan/syncthing";
        module.input = "self";

        roles.introducer.machines.introducer = {
          # autoAcceptDevices = true;
          # autoShares = [ ];
        };
        roles.peer.machines.peer1 = { };
        roles.peer.machines.peer2 = { };
      };
    };
  };

  testScript = ''
    start_all()

    introducer.wait_for_unit("syncthing.service")
    peer1.wait_for_unit("syncthing.service")
    peer2.wait_for_unit("syncthing.service")

    # Check that syncthing web interface is accessible
    introducer.wait_for_open_port(8384)
    peer1.wait_for_open_port(8384)
    peer2.wait_for_open_port(8384)

    # Basic connectivity test
    introducer.succeed("curl -s http://127.0.0.1:8384")
    peer1.succeed("curl -s http://127.0.0.1:8384")
    peer2.succeed("curl -s http://127.0.0.1:8384")

    import time
    time.sleep(500000000)
  '';
}
