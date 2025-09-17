---
title: syncthing
description: Syncthing is a continuous file synchronization program with automatic peer discovery
---

*Syncthing is a continuous file synchronization program with automatic peer discovery*
## Usage

```nix
{
      instances.syncthing = {
        roles.peer.tags.all = { };
        roles.peer.settings.folders = {
          documents = {
            path = "~/syncthing/documents";
          };
        };
      };
}
```

Now the folder `~/syncthing/documents` will be shared with all your machines.


## Documentation 
Extensive documentation is available on the [Syncthing](https://docs.syncthing.net/) website.


---

## Roles
The syncthing module has the following roles:

- peer
## Options for the `peer` role
#### extraDevices






External syncthing devices not managed by clan (e.g., mobile phones)


**Type**: `attribute set of (submodule)`


**Default**:

```nix
{ }
```
        

```nix title="example"
{
  phone = {
    id = "P56IOI7-MZJNU2Y-IQGDREY-DM2MGTI-MGL3BXN-PQ6W5BM-TBBZ4TJ-XZWICQ2";
    name = "My Phone";
    addresses = [ "dynamic" ];
  };
}

```


📃 Declared in: [clanServices/syncthing/default.nix](https://git.clan.lol/clan/clan-core/src/branch/main//clanServices/syncthing/default.nix)



#### extraDevices.<name\>.addresses






List of addresses for the device


**Type**: `list of string`


**Default**:

```nix
[
  "dynamic"
]
```
        

```nix title="example"
[
  "dynamic"
  "tcp://192.168.1.100:22000"
]
```


📃 Declared in: [clanServices/syncthing/default.nix](https://git.clan.lol/clan/clan-core/src/branch/main//clanServices/syncthing/default.nix)



#### extraDevices.<name\>.id






Device ID of the external syncthing device


**Type**: `string`



```nix title="example"
"P56IOI7-MZJNU2Y-IQGDREY-DM2MGTI-MGL3BXN-PQ6W5BM-TBBZ4TJ-XZWICQ2"
```


📃 Declared in: [clanServices/syncthing/default.nix](https://git.clan.lol/clan/clan-core/src/branch/main//clanServices/syncthing/default.nix)



#### extraDevices.<name\>.name






Human readable name for the device


**Type**: `string`


**Default**:

```nix
""
```
        
📃 Declared in: [clanServices/syncthing/default.nix](https://git.clan.lol/clan/clan-core/src/branch/main//clanServices/syncthing/default.nix)



#### folders






Folders to synchronize between all peers


**Type**: `attribute set of (submodule)`


**Default**:

```nix
{ }
```
        
📃 Declared in: [clanServices/syncthing/default.nix](https://git.clan.lol/clan/clan-core/src/branch/main//clanServices/syncthing/default.nix)



#### folders.<name\>.devices






List of device names to share this folder with. Empty list means all peers and extraDevices.


**Type**: `list of string`


**Default**:

```nix
[ ]
```
        
📃 Declared in: [clanServices/syncthing/default.nix](https://git.clan.lol/clan/clan-core/src/branch/main//clanServices/syncthing/default.nix)



#### folders.<name\>.ignorePerms






Ignore permission changes


**Type**: `boolean`


**Default**:

```nix
false
```
        
📃 Declared in: [clanServices/syncthing/default.nix](https://git.clan.lol/clan/clan-core/src/branch/main//clanServices/syncthing/default.nix)



#### folders.<name\>.path






Path to the folder to sync


**Type**: `string`


📃 Declared in: [clanServices/syncthing/default.nix](https://git.clan.lol/clan/clan-core/src/branch/main//clanServices/syncthing/default.nix)



#### folders.<name\>.rescanIntervalS






Rescan interval in seconds


**Type**: `signed integer`


**Default**:

```nix
3600
```
        
📃 Declared in: [clanServices/syncthing/default.nix](https://git.clan.lol/clan/clan-core/src/branch/main//clanServices/syncthing/default.nix)



#### folders.<name\>.type






Folder type


**Type**: `one of "sendreceive", "sendonly", "receiveonly"`


**Default**:

```nix
"sendreceive"
```
        
📃 Declared in: [clanServices/syncthing/default.nix](https://git.clan.lol/clan/clan-core/src/branch/main//clanServices/syncthing/default.nix)



#### folders.<name\>.versioning






Versioning configuration


**Type**: `null or (submodule)`


**Default**:

```nix
null
```
        
📃 Declared in: [clanServices/syncthing/default.nix](https://git.clan.lol/clan/clan-core/src/branch/main//clanServices/syncthing/default.nix)



#### folders.<name\>.versioning.params






Versioning parameters


**Type**: `attribute set of string`


**Default**:

```nix
{ }
```
        
📃 Declared in: [clanServices/syncthing/default.nix](https://git.clan.lol/clan/clan-core/src/branch/main//clanServices/syncthing/default.nix)



#### folders.<name\>.versioning.type






Versioning type


**Type**: `one of "external", "simple", "staggered", "trashcan"`


📃 Declared in: [clanServices/syncthing/default.nix](https://git.clan.lol/clan/clan-core/src/branch/main//clanServices/syncthing/default.nix)



#### openDefaultPorts






Whether to open the default syncthing ports in the firewall.



**Type**: `boolean`


**Default**:

```nix
true
```
        
📃 Declared in: [clanServices/syncthing/default.nix](https://git.clan.lol/clan/clan-core/src/branch/main//clanServices/syncthing/default.nix)


