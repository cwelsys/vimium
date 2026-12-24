import fs from "node:fs";
import JSON5 from "json5";
const read = (name) => fs.readFileSync(new URL(name, import.meta.url), "utf8");
const file = process.argv[2];
const fork = JSON.parse(read("fork.json"));
const updates = JSON.parse(read("../updates.json")).addons[fork.id].updates[0];
const manifest = JSON5.parse(fs.readFileSync(file, "utf8"));
const svg = "icons/icon.svg";
manifest.permissions = manifest.permissions.filter((permission) => permission !== "favicon");
delete manifest.background.service_worker;
manifest.icons = Object.fromEntries([16, 32, 48, 64, 96, 128].map((size) => [size, svg]));
manifest.action.default_icon = "icons/action_disabled.svg";
manifest.name = fork.name;
manifest.version = updates.version;
Object.assign(manifest.browser_specific_settings.gecko, {
  id: fork.id,
  update_url: fork.update_url,
});
fs.writeFileSync(file, JSON.stringify(manifest, null, 2) + "\n");
