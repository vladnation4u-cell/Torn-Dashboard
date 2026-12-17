# File Saving Rule (Alternating Files)

Two files exist:
- `Index_Torn_Dashboard.txt` — dashboard
- `Index_Torn_Dashboard.backup.txt` — backup

**Every edit saves into ONE file, alternating.** Never write both files in the same edit session.

- Edit 1 → `Index_Torn_Dashboard.backup.txt` (dashboard left intact)
- Edit 2 → `Index_Torn_Dashboard.txt` (backup left alone)
- Edit 3 → `Index_Torn_Dashboard.backup.txt`
- ... and so on, alternating.

Track which file was last edited. If unsure, look at modification times (`ls -lt *.txt`) — the most recently modified file is the one already edited; the OTHER one gets the next edit.

After each edit, verify the edited file:
```bash
sed -n '/^<script>$/,/^<\/script>$/p' <edited-file> | sed '1d;$d' > /tmp/dash_check.js && node --check /tmp/dash_check.js
```
If verification fails, fix it in the same file before finishing the turn.

Rule file location: `v:\Claude\Torn Companion\Torn Companion Dashboard\SAVING_RULE.md`