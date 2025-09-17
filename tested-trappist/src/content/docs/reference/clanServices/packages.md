---
title: packages
description: Define package sets from nixpkgs and install them on one or more machines
---

*Define package sets from nixpkgs and install them on one or more machines*


---

## Roles
The packages module has the following roles:

- default
## Options for the `default` role
#### packages






The packages to install on the machine


**Type**: `list of string`


**Default**:

```nix
[ ]
```
        

```nix title="example"
[
  "cowsay"
]
```


📃 Declared in: [clanServices/packages/default.nix](https://git.clan.lol/clan/clan-core/src/branch/main//clanServices/packages/default.nix)


