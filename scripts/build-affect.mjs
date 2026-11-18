import { build } from 'esbuild';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { examples } from './affect-examples.mjs';

const files = readdirSync('affect/source').filter(name => name.endsWith('-clean.tsx')).sort();
const ids = files.map(file => file.replace('-clean.tsx', ''));
if (ids.length !== Object.keys(examples).length || ids.some(id => !(id in examples))) {
  throw new Error('Every imported component must have a catalog example.');
}

const previewManifest = {};
const previews = [];
for (const id of ids) {
  const [primary, description, markup] = examples[id];
  const names = [...new Set(((id === 'popover' ? '<Button />' : '') + markup).match(/<[A-Z]\w*/g)?.map(tag => tag.slice(1)))];
  const extraModules = { Button: 'button', Checkbox: 'checkbox', TextField: 'text-field' };
  const imports = base => {
    const modules = new Map();
    for (const name of names) {
      const module = extraModules[name] ?? id;
      if (!modules.has(module)) modules.set(module, []);
      modules.get(module).push(name);
    }
    return [...modules].map(([module, symbols]) =>
      'import { ' + symbols.join(', ') + ' } from ' + JSON.stringify(base(module)) + ';\n').join('');
  };
  const withStatus = ['context-menu', 'dropdown-menu', 'profile-menu'].includes(id);
  const state = {
    popover: '  const [open, setOpen] = useState(false);\n',
    pagination: '  const [page, setPage] = useState(1);\n'
  }[id] ?? (withStatus ? '  const [status, setStatus] = useState("");\n' : '');
  const hint = id === 'context-menu' ? '<p id="context-menu-hint" style={{ margin: "10px 0 0", fontSize: 12 }}>Klik kanan atau tekan Shift + F10.</p>' : '';
  const feedback = '<p role="status" style={{ minHeight: "1.5em", margin: "8px 0 0", fontSize: 12 }}>{status}</p>';
  const content = id === 'popover'
    ? '<div><Button variant="secondary" aria-expanded={open} onClick={() => setOpen(!open)}>Buka pengaturan</Button>' + markup + '</div>'
    : withStatus ? '<div style={{ textAlign: "' + (id === 'profile-menu' ? 'start' : 'center') + '" }}>' + markup + hint + feedback + '</div>' : markup;
  const jsx = state + '  return ' + content + ';';
  const body = 'export default function Example() {\n' + jsx + '\n}\n';
  const stateImport = state ? 'import { useState } from "react";\n' : '';
  const title = id === 'kbd' ? 'Kbd' : id === 'otp-input' ? 'OTP Input' :
    id.split('-').map(part => part[0].toUpperCase() + part.slice(1)).join(' ');
  previewManifest['affect-' + id] = {
    title,
    description,
    source: '"use client";\n\n' + stateImport + imports(module => '@haluvatech/design-system/affect/' + module) + '\n' + body,
    file: id + '-clean.tsx',
    primary
  };
  previews.push({ id, code: stateImport + imports(module => resolve('affect/source', module + '-clean.tsx')) + body });
}

await build({
  entryPoints: files.map(file => ({ in: 'affect/source/' + file, out: file.replace('-clean.tsx', '') })),
  outdir: 'affect/react',
  format: 'esm',
  jsx: 'automatic',
  target: 'es2020'
});

function typecheck(args) {
  const tsc = spawnSync(resolve('node_modules/.bin/tsc'), ['--ignoreConfig',
    '--jsx', 'react-jsx', '--target', 'ES2022', '--module', 'ESNext', '--moduleResolution', 'Bundler',
    '--skipLibCheck', '--strict', '--typeRoots', 'node_modules/@types', ...args], { stdio: 'inherit' });
  if (tsc.status !== 0) throw new Error('Affect UI TypeScript check failed.');
}
typecheck(['--declaration', '--emitDeclarationOnly', '--outDir', 'affect/react',
  ...files.map(file => 'affect/source/' + file)]);
for (const file of files) {
  const declaration = 'affect/react/' + file.replace('.tsx', '.d.ts');
  const target = declaration.replace('-clean.d.ts', '.d.ts');
  writeFileSync(target, readFileSync(declaration));
  rmSync(declaration);
}

const temporary = mkdtempSync(resolve('.affect-build-'));
try {
  for (const { id, code } of previews) writeFileSync(resolve(temporary, id + '.tsx'), code);
  typecheck(['--noEmit', '--allowImportingTsExtensions', ...previews.map(({ id }) => resolve(temporary, id + '.tsx'))]);
  const entry = resolve(temporary, 'entry.tsx');
  const imports = ids.map((id, index) => 'import Preview' + index + ' from "./' + id + '";').join('\n');
  const map = ids.map((id, index) => JSON.stringify(id) + ': Preview' + index).join(',\n');
  writeFileSync(entry, imports + '\n' + `
import { createRoot } from 'react-dom/client';
const previews = { ${map} };
const params = new URLSearchParams(location.search);
const id = params.get('id');
document.documentElement.classList.toggle('dark', params.get('theme') === 'dark');
document.documentElement.dataset.theme = params.get('theme') === 'dark' ? 'dark' : 'light';
const root = document.getElementById('affect-example');
if (Object.hasOwn(previews, id)) {
  const Preview = previews[id];
  createRoot(root).render(<Preview />);
} else {
  root.textContent = 'Contoh komponen tidak ditemukan.';
}
`);
  await build({
    entryPoints: [entry],
    outfile: 'docs/site/affect-preview.bundle.js',
    bundle: true,
    minify: true,
    jsx: 'automatic',
    define: { 'process.env.NODE_ENV': '"production"' },
    legalComments: 'linked'
  });
  const thumbnailEntry = resolve(temporary, 'thumbnails.tsx');
  writeFileSync(thumbnailEntry, imports + '\n' + `
import { renderToStaticMarkup } from 'react-dom/server';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const template = readFileSync('docs/site/affect-preview.html', 'utf8')
  .replace('<script type="module" src="/affect-preview.bundle.js"></script>',
    '<style>* { animation: none !important; transition: none !important; }</style>');
const previews = { ${map} };
mkdirSync('docs/site/affect-thumbnails', { recursive: true });
for (const [id, Preview] of Object.entries(previews)) {
  const markup = renderToStaticMarkup(<Preview />);
  if (!markup.trim()) throw new Error(id + ' rendered an empty example.');
  writeFileSync('docs/site/affect-thumbnails/' + id + '.html',
    template.replace('id="affect-example"></div>', () => 'id="affect-example" inert>' + markup + '</div>'));
}
console.log(Object.keys(previews).length + ' static thumbnails rendered successfully.');
`);
  const thumbnailBuild = resolve(temporary, 'thumbnails.cjs');
  await build({ entryPoints: [thumbnailEntry], outfile: thumbnailBuild, bundle: true,
    platform: 'node', jsx: 'automatic', packages: 'external' });
  const rendered = spawnSync(process.execPath, [thumbnailBuild], { stdio: 'inherit' });
  if (rendered.status !== 0) throw new Error('Rendering static thumbnails failed.');

  await build({ entryPoints: ['scripts/catalog-motion.mjs'], outfile: 'docs/site/catalog-motion.js',
    bundle: true, minify: true, format: 'esm', legalComments: 'linked' });
  writeFileSync('docs/site/affect-catalog.js', '// Generated by scripts/build-affect.mjs.\nconst affectCatalog = ' +
    JSON.stringify(previewManifest, null, 2) + ';\n');
} finally {
  rmSync(temporary, { recursive: true, force: true });
}
