---
title: trusted-nix-caches
description: This module sets the `clan.lol` and `nix-community` cache up as a trusted cache.
---

*This module sets the `clan.lol` and `nix-community` cache up as a trusted cache.*
Sets up nix to trust and use the clan cache

## Usage

```nix
inventory.instances = {
  clan-cache = {
    module = {
      name = "trusted-nix-caches";
      input = "clan-core";
    };
    roles.default.machines.draper = { };
  };
}
```


---

## Roles
The trusted-nix-caches module has the following roles:

- default
This role has no configuration