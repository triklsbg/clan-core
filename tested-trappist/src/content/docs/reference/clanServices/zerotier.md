---
title: zerotier
description: Configuration of the secure and efficient Zerotier VPN
---

*Configuration of the secure and efficient Zerotier VPN*
## Usage

```
inventory.instances = {
  zerotier = {
    module = {
      name = "zerotier";
      input = "clan-core";
    };
    roles.peer.tags.all = { };
    roles.controller.machines.jon = { };
    roles.moon.machines.sara.settings.stableEndpoints = [ "77.52.165.46" ];
  };
```

The input should be named according to your flake input.
All machines will be peers and connected to the zerotier network.
Jon is the controller machine, which will will accept other machines into the network.
Sara is a moon and sets the `stableEndpoint` setting with a publicly reachable IP, the moon is optional.

## Overview

This guide explains how to set up and manage a [ZeroTier VPN](https://zerotier.com) for a clan network. Each VPN requires a single controller and can support multiple peers and optional moons for better connectivity.

## Roles

### 1. Controller

The [Controller](https://docs.zerotier.com/controller/) manages network membership and is responsible for admitting new peers.
When a new node is added to the clan, the controller must be updated to ensure it has the latest member list.

- **Key Points:**
  - Must be online to admit new machines to the VPN.
  - Existing nodes can continue to communicate even when the controller is offline.

### 2. Moons

[Moons](https://docs.zerotier.com/roots) act as relay nodes,
providing direct connectivity to peers via their public IP addresses.
They enable devices that are not publicly reachable to join the VPN by routing through these nodes.

- **Configuration Notes:**
  - Each moon must define its public IP address.
  - Ensures connectivity for devices behind NAT or restrictive firewalls.

### 3. Peers

Peers are standard nodes in the VPN.
They connect to other peers, moons, and the controller as needed.

- **Purpose:**
  - General role for all machines that are neither controllers nor moons.
  - Ideal for most clan members devices.


---

## Roles
The zerotier module has the following roles:

- controller
- moon
- peer
## Options for the `controller` role
#### allowedIps






Extra machines by their zerotier ip that the zerotier controller
should accept. These could be external machines.



**Type**: `list of string`


**Default**:

```nix
[ ]
```
        

```nix title="example"
''
  [ "fd5d:bbe3:cbc5:fe6b:f699:935d:bbe3:cbc5" ]
''
```


📃 Declared in: [clanServices/zerotier/default.nix](https://git.clan.lol/clan/clan-core/src/branch/main//clanServices/zerotier/default.nix)


## Options for the `moon` role
#### stableEndpoints






Make this machine a moon.
Other machines can join this moon by adding this moon in their config.
It will be reachable under the given stable endpoints.



**Type**: `list of string`



```nix title="example"
''
  [ "1.2.3.4" "10.0.0.3/9993" "2001:abcd:abcd::3/9993" ]
''
```


📃 Declared in: [clanServices/zerotier/default.nix](https://git.clan.lol/clan/clan-core/src/branch/main//clanServices/zerotier/default.nix)


This role has no configuration