import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';

/**
 * Knowledge centre (src/knowledge): two small generated modules so the router and the hub search never load full item data.
 * - `virtual:knowledge-index`: type, key and VI/EN slugs of every template, law and tool (routes.ts needs them on every page);
 * - `virtual:knowledge-search`: title, summary and group per locale (hub search, related-item links, cross-type cards).
 * Full item data is imported by the page modules (src/pages/Knowledge*.tsx) with import.meta.glob.
 */
const types = { template: 'templates', law: 'laws', tool: 'tools' } as const;
export function knowledgeIndex(root: string): Plugin {
  const dir = path.resolve(root, 'src/knowledge');
  const ids = ['virtual:knowledge-index', 'virtual:knowledge-search'];
  return {
    name: 'hronline-knowledge-index',
    resolveId: s => (ids.includes(s) ? '\0' + s : undefined),
    load(s) {
      const id = s.startsWith('\0') ? s.slice(1) : '';
      if (!ids.includes(id)) return;
      const all = Object.entries(types).flatMap(([type, sub]) => {
        const d = path.join(dir, sub);
        return fs.readdirSync(d).filter(f => f.endsWith('.json')).sort().map(f => {
          const file = path.join(d, f);
          this.addWatchFile(file);
          const j = JSON.parse(fs.readFileSync(file, 'utf8'));
          return { ...j, lawType: j.type, type };
        });
      }).sort((a, b) => (a.order ?? 999) - (b.order ?? 999) || a.key.localeCompare(b.key));
      if (id === 'virtual:knowledge-index') {
        return `export default ${JSON.stringify(all.map(a => ({ type: a.type, key: a.key, vi: a.vi.slug, en: a.en.slug })))};`;
      }
      const out = Object.fromEntries((['vi', 'en'] as const).map(l => [l,
        all.map(a => ({ type: a.type, key: a.key, title: a[l].title, summary: a[l].summary, group: a.group, popular: !!a.popular, number: a.number }))]));
      return `export default ${JSON.stringify(out)};`;
    },
  };
}
