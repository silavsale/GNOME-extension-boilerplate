/* extension.js */
import St from 'gi://St';
import Gio from 'gi://Gio';
import * as Main from 'resource:///org/gnome/shell/ui/main.js';
import * as PanelMenu from 'resource:///org/gnome/shell/ui/panelMenu.js';
import * as PopupMenu from 'resource:///org/gnome/shell/ui/popupMenu.js';
import { Extension } from 'resource:///org/gnome/shell/extensions/extension.js';

export default class SimpleIconExtension extends Extension {
  enable() {
    // A PanelMenu button lives in the top bar
    this._indicator = new PanelMenu.Button(0.0, 'SimpleTopIcon');

    // Use a built-in symbolic icon to keep it simple
    const icon = new St.Icon({
      icon_name: 'face-smile-symbolic',
      style_class: 'system-status-icon',
    });
    this._indicator.add_child(icon);

    // Optional: a tiny menu item
    const item = new PopupMenu.PopupMenuItem('Hello from Simple Icon');
    item.connect('activate', () => {
      Main.notify('Simple Top Icon', 'You clicked the menu item!');
    });
    this._indicator.menu.addMenuItem(item);

    // Add to the right side of the top bar
    Main.panel.addToStatusArea('simple-top-icon', this._indicator, 1, 'right');
  }

  disable() {
    if (this._indicator) {
      this._indicator.destroy();
      this._indicator = null;
    }
  }
}
