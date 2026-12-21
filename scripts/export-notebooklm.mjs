import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'notebooklm-export');

const IGNORE_DIRS = new Set([
  'node_modules',
  '.git',
  'dist',
  'coverage',
  'playwright-report',
  'test-results',
  'notebooklm-export'
]);

const TEXT_EXTS = new Set([
  '.ts', '.tsx', '.js', '.mjs', '.cjs', '.json', '.md', '.yml', '.yaml',
  '.css', '.html', '.svg', '.xml', '.gradle', '.kt', '.java', '.properties', '.sh'
]);

function walk(dir, relBase = '') {
  const results = [];
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (IGNORE_DIRS.has(entry.name) || entry.name === '.DS_Store') continue;
    const full = path.join(dir, entry.name);
    const rel = relBase ? `${relBase}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      results.push(...walk(full, rel));
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (
        TEXT_EXTS.has(ext) &&
        entry.name !== 'package-lock.json' &&
        entry.name !== 'DEPLOY_GUIDE.md'
      ) {
        results.push(rel);
      }
    }
  }
  return results.sort();
}

function langFor(file) {
  const ext = path.extname(file).toLowerCase();
  const map = {
    '.ts': 'ts', '.tsx': 'tsx', '.js': 'js', '.mjs': 'js', '.cjs': 'js',
    '.json': 'json', '.md': 'md', '.yml': 'yaml', '.yaml': 'yaml',
    '.css': 'css', '.html': 'html', '.svg': 'xml', '.xml': 'xml',
    '.gradle': 'groovy', '.kt': 'kotlin', '.java': 'java', '.sh': 'bash'
  };
  return map[ext] ?? 'text';
}

function writeBundle(filename, title, files) {
  const unique = [...new Set(files)].filter((f) => fs.existsSync(path.join(ROOT, f))).sort();
  const parts = [
    `# Eparnio — ${title}\n`,
    `> Export généré automatiquement pour NotebookLM — **${unique.length} fichiers**.\n`,
    `## Table des matières\n`,
    ...unique.map((f) => `- \`${f}\``),
    ''
  ];

  for (const file of unique) {
    const content = fs.readFileSync(path.join(ROOT, file), 'utf8');
    const fence = file.endsWith('.md') ? '````' : '```';
    parts.push(`---\n\n## \`${file}\`\n\n${fence}${langFor(file)}\n${content}\n${fence}\n`);
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUT_DIR, filename), parts.join('\n'), 'utf8');
  console.log(`Generated ${filename} (${unique.length} files)`);
}

const allFiles = walk(ROOT);

const groups = [
  ['01-documentation-et-config.md', 'Documentation & Configuration Racine', (f) =>
    !f.includes('/') || f.startsWith('.agents/') || f.startsWith('.github/') || f.startsWith('docs/')
  ],
  ['02-backend-core-et-models.md', 'Backend Core & Models', (f) =>
    f.startsWith('backend/') && !f.startsWith('backend/src/routes/') && !f.startsWith('backend/src/controllers/') && !f.startsWith('backend/src/services/') && !f.startsWith('backend/src/__tests__/')
  ],
  ['03-backend-routes-et-controllers.md', 'Backend Routes & Controllers', (f) =>
    f.startsWith('backend/src/routes/') || f.startsWith('backend/src/controllers/')
  ],
  ['04-backend-services.md', 'Backend Services', (f) =>
    f.startsWith('backend/src/services/')
  ],
  ['05-backend-tests.md', 'Backend Tests', (f) =>
    f.startsWith('backend/src/__tests__/')
  ],
  ['06-frontend-core-et-config.md', 'Frontend Core & Config', (f) =>
    f.startsWith('frontend/') &&
    !f.startsWith('frontend/android/') &&
    !f.startsWith('frontend/src/services/') &&
    !f.startsWith('frontend/src/hooks/') &&
    !f.startsWith('frontend/src/utils/') &&
    !f.startsWith('frontend/src/components/') &&
    !f.startsWith('frontend/src/features/') &&
    !f.startsWith('frontend/src/__tests__/')
  ],
  ['07-frontend-services-hooks-utils.md', 'Frontend Services, Hooks & Utils', (f) =>
    f.startsWith('frontend/src/services/') || f.startsWith('frontend/src/hooks/') || f.startsWith('frontend/src/utils/')
  ],
  ['08-frontend-components.md', 'Frontend Components', (f) =>
    f.startsWith('frontend/src/components/')
  ],
  ['09-frontend-features-budget-et-envelopes.md', 'Frontend Features (Budget & Envelopes)', (f) =>
    f.startsWith('frontend/src/features/budget/') || f.startsWith('frontend/src/features/envelopes/')
  ],
  ['10-frontend-features-autres.md', 'Frontend Features (Autres)', (f) =>
    f.startsWith('frontend/src/features/') && !f.startsWith('frontend/src/features/budget/') && !f.startsWith('frontend/src/features/envelopes/')
  ],
  ['11-frontend-tests-et-e2e.md', 'Frontend Tests & E2E', (f) =>
    f.startsWith('frontend/src/__tests__/') || f.startsWith('e2e/')
  ],
  ['12-android-capacitor-et-widgets.md', 'Android, Capacitor & Widgets', (f) =>
    f.startsWith('frontend/android/')
  ]
];

for (const [filename, title, predicate] of groups) {
  writeBundle(filename, title, allFiles.filter(predicate));
}
