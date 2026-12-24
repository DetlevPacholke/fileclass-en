# FileClass

FileClass takes stock of existing files, sorts them into confidentiality levels by fixed rules and shows which files have overly broad Windows permissions.
It runs on your own computer or server and is used in the browser.

This is the English edition. The German edition is a separate project with the same features.

![Inventory with classification, permissions and risk](docs/images/inventory.jpg)

*All files in the picture are made up.*

## What it does

- **Scan:** local folders, network shares and synchronized cloud folders
- **Classify:** Public, Internal, Confidential, Strictly confidential. It uses sensitivity labels from Office files first, then terms in file and folder names. You can edit the terms. English and German terms are included.
- **Check permissions:** finds access for "Everyone", "Authenticated users", "Users" and similar groups and raises the risk score
- **Keep track:** history of all changes; manual classifications survive new scans
- **Report:** HTML, PDF and CSV with the filters you set
- **Protect:** sign-in with the roles reader, reviewer and administrator, and a log of administrative steps

FileClass does **not evaluate file contents**. A salary list with an inconspicuous name stays "Not classified". The sister project FileClassAI adds an AI assessment for this.

## Getting started

You need [Node.js](https://nodejs.org) version 22.13 or later.

On Windows, double-click `start.bat`. Otherwise:

```powershell
npm ci --ignore-scripts
npm run build
npm start
```

Then open <http://127.0.0.1:8792> and create the first administrator with the setup code shown in the console.

To try it out, this command creates a set of made-up files:

```powershell
npm run sample -- C:\SampleFiles
```

After an update, run the first two commands again.

## Good to know

- The service only sees what the Windows account it runs under can see. Permissions can only be evaluated on Windows.
- Sensitivity labels are read from DOCX, XLSX, XLSM and PPTX. Encrypted files provide no metadata.
- The risk score is a sorting aid, not a risk analysis.
- The classification exists only in FileClass. The files themselves are never changed.
- The service can only be reached from the computer it runs on. For network access, put a reverse proxy with HTTPS in front of it, see [docs/TECHNICAL.md](docs/TECHNICAL.md).

[docs/PRIVACY.md](docs/PRIVACY.md) describes which data is stored where.

## License

Apache License 2.0, Copyright 2026 Detlev Pacholke. See [LICENSE](LICENSE) and [NOTICE](NOTICE).
This project was created with the help of AI tools.
