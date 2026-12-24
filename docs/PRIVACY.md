# Privacy

## What is stored

Name, path, size, timestamps, owner, author, sensitivity label, broad permissions, classification, a checksum if requested, plus history, administration log and user accounts with a hashed password (scrypt).
File names, authors and owners can be personal data. Protect the data folder like the most confidential files recorded in it. It is not additionally encrypted.

File contents are not stored. For Office files, FileClass only reads properties and labels during a scan. If the checksum is switched on, the file is read to calculate it.

## What leaves the computer

By default, nothing. There are no usage statistics and no update checks.
Only if Azure AI Search is set up and an administrator starts the synchronization do name, path, file type, classification, author, risk score and modification time go to that service.

## Reports

Reports contain full paths and names. Please check them before passing them on.

## Retention

Nothing is deleted automatically. The history shows 90 days but is stored for longer. Remove the data folder to delete everything.
