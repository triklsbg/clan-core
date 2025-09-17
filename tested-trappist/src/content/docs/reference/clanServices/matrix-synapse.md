---
title: matrix-synapse
description: A federated messaging server with end-to-end encryption.
---

*A federated messaging server with end-to-end encryption.*


---

## Roles
The matrix-synapse module has the following roles:

- default
## Options for the `default` role
#### acmeEmail






Email address for account creation and correspondence from the CA.
It is recommended to use the same email for all certs to avoid account
creation limits.



**Type**: `string`


📃 Declared in: [clanServices/matrix-synapse/default.nix](https://git.clan.lol/clan/clan-core/src/branch/main//clanServices/matrix-synapse/default.nix)



#### app_domain






The matrix server hostname also serves the element client


**Type**: `string`



```nix title="example"
"matrix.example.com"
```


📃 Declared in: [clanServices/matrix-synapse/default.nix](https://git.clan.lol/clan/clan-core/src/branch/main//clanServices/matrix-synapse/default.nix)



#### server_tld






The address that is suffixed after your username i.e @alice:example.com


**Type**: `string`



```nix title="example"
"example.com"
```


📃 Declared in: [clanServices/matrix-synapse/default.nix](https://git.clan.lol/clan/clan-core/src/branch/main//clanServices/matrix-synapse/default.nix)



#### services.matrix-synapse.package






Package to use for matrix-synapse


**Type**: `unspecified value`


📃 Declared in: [clanServices/matrix-synapse/default.nix](https://git.clan.lol/clan/clan-core/src/branch/main//clanServices/matrix-synapse/default.nix)



#### users






A list of users. Not that only new users will be created and existing ones are not modified.


**Type**: `attribute set of (submodule)`


**Default**:

```nix
{ }
```
        

```nix title="example"
{
  alice = {
    admin = true;
  };
}
```


📃 Declared in: [clanServices/matrix-synapse/default.nix](https://git.clan.lol/clan/clan-core/src/branch/main//clanServices/matrix-synapse/default.nix)



#### users.<name\>.admin






Whether the user should be an admin


**Type**: `boolean`


**Default**:

```nix
false
```
        
📃 Declared in: [clanServices/matrix-synapse/default.nix](https://git.clan.lol/clan/clan-core/src/branch/main//clanServices/matrix-synapse/default.nix)



#### users.<name\>.name






The name of the user


**Type**: `string`


**Default**:

```nix
"‹name›"
```
        
📃 Declared in: [clanServices/matrix-synapse/default.nix](https://git.clan.lol/clan/clan-core/src/branch/main//clanServices/matrix-synapse/default.nix)


