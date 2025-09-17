---
title: admin
description: Convenient Administration for the Clan App
---

*Convenient Administration for the Clan App*


---

## Roles
The admin module has the following roles:

- default
## Options for the `default` role
#### allowedKeys






The allowed public keys for ssh access to the admin user


**Type**: `attribute set of string`


**Default**:

```nix
{ }
```
        

```nix title="example"
{
  key_1 = "ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQD...";
}
```


📃 Declared in: [clanServices/admin/default.nix](https://git.clan.lol/clan/clan-core/src/branch/main//clanServices/admin/default.nix)



#### certificateSearchDomains






List of domains to include in the certificate.
This option will prepend the machine name in front of each domain before adding it to the certificate.



**Type**: `list of string`


**Default**:

```nix
[ ]
```
        

```nix title="example"
[
  "mydomain.com"
]
```


📃 Declared in: [clanServices/admin/default.nix](https://git.clan.lol/clan/clan-core/src/branch/main//clanServices/admin/default.nix)



#### rsaHostKey.enable






Whether to enable Generate RSA host key.


**Type**: `boolean`


**Default**:

```nix
false
```
        

```nix title="example"
true
```


📃 Declared in: [clanServices/admin/default.nix](https://git.clan.lol/clan/clan-core/src/branch/main//clanServices/admin/default.nix)


