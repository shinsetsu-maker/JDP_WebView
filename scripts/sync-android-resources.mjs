import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const source = new URL("../src-tauri/icons/android/", import.meta.url);
const destination = new URL("../src-tauri/gen/android/app/src/main/res/", import.meta.url);
const configPath = new URL("../src-tauri/tauri.conf.json", import.meta.url);
const { productName } = JSON.parse(readFileSync(configPath, "utf8"));
const appLabel = (productName || "Suprlogs").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

cpSync(source, destination, { recursive: true });

const stringsPath = new URL("values/strings.xml", destination);
const strings = readFileSync(stringsPath, "utf8");
const replaceLabels = (xml, label) =>
  xml.replace(
    /(<string name="(?:app_name|main_activity_title)">)[^<]*(<\/string>)/g,
    (_match, openingTag, closingTag) => `${openingTag}"${label}"${closingTag}`,
  );

const defaultStrings = replaceLabels(strings, appLabel);
if (defaultStrings !== strings) {
  writeFileSync(stringsPath, defaultStrings);
}

const zhDir = new URL("values-zh/", destination);
mkdirSync(zhDir, { recursive: true });
const zhStringsPath = new URL("strings.xml", zhDir);
writeFileSync(zhStringsPath, replaceLabels(strings, appLabel));

// JDP WebView fix: ProcessLifecycleInitializer meta-data hilang di manifest
// hasil generate membuat crash saat startup (InitializationProvider).
// Suntikkan idempoten tiap build, berdampingan EmojiCompatInitializer.
const manifestPath = new URL("../src-tauri/gen/android/app/src/main/AndroidManifest.xml", import.meta.url);
try {
  let manifest = readFileSync(manifestPath, "utf8");
  if (!manifest.includes("androidx.lifecycle.ProcessLifecycleInitializer")) {
    const meta = '<meta-data android:name="androidx.lifecycle.ProcessLifecycleInitializer" android:value="androidx.startup" />';
    if (/EmojiCompatInitializer[^>]*\/>/.test(manifest)) {
      manifest = manifest.replace(/(<meta-data[^>]*EmojiCompatInitializer[^>]*\/>)/, `$1\n            ${meta}`);
    } else if (manifest.includes("androidx.startup.InitializationProvider")) {
      manifest = manifest.replace(/(<provider[^>]*androidx\.startup\.InitializationProvider[^>]*>)/, `$1\n            ${meta}`);
    }
    writeFileSync(manifestPath, manifest);
  }
} catch { /* manifest belum ter-generate (android init belum jalan) */ }
