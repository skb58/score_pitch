import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const wwwDir = path.join(root, 'www');
const webOnly = process.argv.includes('--web-only');

fs.mkdirSync(wwwDir, { recursive: true });
const assets = ['index.html', 'manifest.json', 'sw.js', 'icon-192.png', 'icon-512.png'];
for (const file of assets) {
  const src = path.join(root, file);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, path.join(wwwDir, file));
  }
}
console.log('Copied web assets into www/');

if (webOnly) process.exit(0);

// Patch AndroidManifest.xml with microphone permissions
const manifestPath = path.join(root, 'android', 'app', 'src', 'main', 'AndroidManifest.xml');
if (fs.existsSync(manifestPath)) {
  let xml = fs.readFileSync(manifestPath, 'utf-8');
  const perms = [
    'android.permission.RECORD_AUDIO',
    'android.permission.MODIFY_AUDIO_SETTINGS'
  ];
  for (const perm of perms) {
    if (!xml.includes(perm)) {
      xml = xml.replace(
        '<application',
        `    <uses-permission android:name="${perm}" />\n\n    <application`
      );
    }
  }
  fs.writeFileSync(manifestPath, xml, 'utf-8');
  console.log('Patched AndroidManifest.xml with audio permissions');
}
