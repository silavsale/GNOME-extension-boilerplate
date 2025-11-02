# GNOME extension,  supported in GNOME 49

# Simple Top Icon — GNOME 49 Extension

A tiny example GNOME Shell extension that adds a smiley icon to the top bar.

---

## Prerequisites

* **GNOME Shell**: 49.x
  Check: `gnome-shell --version`

> Tip: On Wayland, reloading the shell requires a logout/login.

---

## Project Structure

```
simple-icon@sergiy/
├─ extension.js
└─ metadata.json
```


## Install (Developer Workflow)

Use your **local user** extensions directory:

```
~/.local/share/gnome-shell/extensions/
```

🐧. **Create the target folder** (must match `uuid`):

```bash
mkdir -p ~/.local/share/gnome-shell/extensions/simple-icon@sergiy
```

🐧🐧. **Copy files** or just clone this repo:

```bash
cp /path/to/project/{extension.js,metadata.json} \
  ~/.local/share/gnome-shell/extensions/simple-icon@sergiy/
```

🐧🐧🐧. **Reload GNOME Shell** (so it rescans extensions):

    Log out - Log in to Linux.

🐧🐧🐧🐧. **Enable the extension**:



```bash
gnome-extensions enable simple-icon@sergiy
```

🐧🐧🐧🐧🐧. **Verify**:

```bash
gnome-extensions info simple-icon@sergiy
```

You should see it listed and a smiley icon on the top bar.

---

## Packaging (Zip) & Reinstalling

You can also pack and install via the CLI from the project folder:

```bash
# From the project directory containing metadata.json
gnome-extensions pack . --force

# Install the built zip to your user
gnome-extensions install simple-icon@sergiy.shell-extension.zip --force

# Reload shell (Wayland: log out/in; Xorg: Alt+F2 → r)
# Then enable (if not already):
gnome-extensions enable simple-icon@sergiy
```

> After installation, GNOME places the files under:
> `~/.local/share/gnome-shell/extensions/simple-icon@sergiy/`

---

## Developing & Iterating

When you change code:

1. Save the files in the extension folder.
2. **Reload the shell** (Wayland: log out/in; Xorg: `Alt`+`F2` → `r`).
3. If needed, toggle the extension off/on:

   ```bash
   gnome-extensions disable simple-icon@sergiy
   gnome-extensions enable  simple-icon@sergiy
   ```

### Logging & Debugging

Check GNOME Shell logs for errors:

```bash
journalctl /usr/bin/gnome-shell -b --no-pager | grep -i simple
```

Or follow live while enabling/disabling:

```bash
journalctl /usr/bin/gnome-shell -f | grep -i simple
```

Common issues:

* **“Extension does not exist”**: folder name must match `uuid`, and you must reload the shell.
* **Syntax/Import errors**: see journal logs; fix and reload.
* **Wrong Shell version**: ensure your `shell-version` includes your version (e.g., `"49"`).

---

## Uninstall / Clean Up

```bash
gnome-extensions disable simple-icon@sergiy
rm -rf ~/.local/share/gnome-shell/extensions/simple-icon@sergiy
```

If you previously installed a zip, also remove any old zips in your project folder to avoid confusion.

---

## Distributing Your Extension

1. Keep a clean project directory with only the needed files.
2. Run `gnome-extensions pack` to produce a `.shell-extension.zip` bundle.
3. Share the zip, or publish to extensions.gnome.org (follow their packaging & review guidelines).

---

## FAQ

**Q: Where should the extension live?**
A: `~/.local/share/gnome-shell/extensions/<uuid>/` for per-user installs.

**Q: Can I reload the shell on Wayland without logging out?**
A: No; use `gnome-session-quit --logout --no-prompt`.

**Q: Can I use a custom icon?**
A: Yes—replace `icon_name` with a custom `Gio.Icon` or `St.Icon` from a file and add it to the indicator.

---

Happy hacking! 🐧🐧🐧🐧🐧🐧🐧🐧🐧🐧🐧🐧🐧🐧🐧🐧🐧🐧🐧🐧🐧🐧🐧🐧🐧🐧🐧🐧🐧🐧🐧🐧🐧🐧🐧🐧🐧🐧🐧
