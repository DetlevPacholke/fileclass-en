# Technical notes

## Structure

One Node.js process (Express) serves the user interface and the API and only listens on 127.0.0.1. Data is stored in SQLite through the module built into Node.js.

| File | Purpose |
|---|---|
| `server/index.mjs` | Start, environment variables |
| `server/app.mjs` | API, roles, protection against other websites |
| `server/auth.mjs` | Users, passwords, sessions |
| `server/scan.mjs` | Directory walk, Office metadata, comparison with the inventory |
| `server/classify.mjs` | Classification and risk score |
| `server/windows.mjs` | Windows permissions and sign-in to shares |
| `server/reports.mjs` | HTML, PDF, CSV |
| `web/src` | User interface (React) |

## Classification

1. Sensitivity label of the Office file, first through your own assignment, then by the label name
2. Terms in the file name
3. Terms in the nearest folder below the scanned source

Whole words are compared, including German inflection. "Internet" is therefore not "internal". "Not public" results in "Internal"; other negations such as "not confidential" result in no classification. Manual classifications always take precedence.

## Risk score

| Level | Base value |
|---|---|
| Strictly confidential | 75 |
| Confidential | 55 |
| Not classified | 35 |
| Internal | 25 |
| Public | 5 |

Broad permissions raise the value: write access for large groups such as "Everyone" by 30, for "Users" by 15, read access by 20 or 5. A score of 70 or more counts as high risk.
The permissions entered on the file are evaluated, not network share permissions and not nested groups.

## Security

- Passwords with scrypt, session as an HttpOnly cookie with SameSite=Strict, ends after 10 hours
- Five-minute lockout after five failed attempts per name. Anyone who knows the name can also trigger this lockout on purpose.
- Address, origin and CSRF value are checked on requests, strict Content Security Policy
- Links are not followed while scanning, Office parts are only read up to fixed sizes
- Passwords for shares are passed to Windows through standard input and are not stored

Administrators can scan every folder the service account can read. `FILECLASS_ROOTS` restricts this. The service should run under an account with read-only access.

## Network access

The service itself only speaks HTTP on its own computer. For other computers, put a reverse proxy with HTTPS in front of it and set `FILECLASS_PUBLIC_URL` to its address. The proxy must pass on the original Host value. A subpath is possible if the proxy removes it before forwarding.

## Data folder

The default is `%LOCALAPPDATA%\fileclass-en` on Windows, otherwise `~/.local/share/fileclass-en`. To back up, stop the service and copy the folder. To delete everything, stop the service and remove the folder.
The English and German editions use separate folders and ports. Their databases are not interchangeable.

If all administrator passwords are lost, they cannot be recovered through the user interface.

## Environment variables

All values are listed with explanations in [.env.example](../.env.example).

## Tests

`npm test` checks rules, sign-in, roles, scans, real Windows permissions and reports. The tests create their own folders in the temp directory and remove them afterwards. Signing in to real network shares and Azure AI Search are not tested automatically.
