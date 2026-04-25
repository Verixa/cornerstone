const fs = require('fs');
const path = require('path');

const SITE_DIR = '_site';
const TEMPLATE = path.join('templates', 'index.html');
const LANG_DIR = 'lang';
const STATIC_DIRS = ['css', 'js', 'assets'];
const STATIC_FILES = ['CNAME'];

const languages = [
  { code: 'en', outDir: '' },
  { code: 'fr', outDir: 'fr' }
];

// Clean and create output directory
if (fs.existsSync(SITE_DIR)) {
  fs.rmSync(SITE_DIR, { recursive: true });
}
fs.mkdirSync(SITE_DIR, { recursive: true });

// Read template
const template = fs.readFileSync(TEMPLATE, 'utf8');

// Build each language version
for (const lang of languages) {
  const langFile = path.join(LANG_DIR, `${lang.code}.json`);
  const translations = JSON.parse(fs.readFileSync(langFile, 'utf8'));

  // Replace {{key}} placeholders with translated values
  const html = template.replace(/\{\{(\w+)\}\}/g, (match, key) => {
    if (translations[key] !== undefined) {
      return translations[key];
    }
    console.warn(`Warning: missing translation key "${key}" for language "${lang.code}"`);
    return match;
  });

  const outDir = path.join(SITE_DIR, lang.outDir);
  fs.mkdirSync(outDir, { recursive: true });

  const outFile = path.join(outDir, 'index.html');
  fs.writeFileSync(outFile, html);
  console.log(`Built: ${outFile}`);
}

// Copy static assets
for (const dir of STATIC_DIRS) {
  if (fs.existsSync(dir)) {
    fs.cpSync(dir, path.join(SITE_DIR, dir), { recursive: true });
    console.log(`Copied: ${dir}/`);
  }
}

for (const file of STATIC_FILES) {
  if (fs.existsSync(file)) {
    fs.copyFileSync(file, path.join(SITE_DIR, file));
    console.log(`Copied: ${file}`);
  }
}

console.log('Build complete!');
