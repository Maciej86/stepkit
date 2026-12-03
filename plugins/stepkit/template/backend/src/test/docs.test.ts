// Test zasad: dokumenty dla następnych modułów zgadzają się z kodem (docs/COMPONENTS.md, docs/API.md, docs/ROLES.md).
// Plik stepkit: nie zmieniaj go. Czerwony test = dopisz brakujący wiersz albo usuń nieaktualny.
// Dokumenty uzupełnia zamknięcie modułu, więc gdy jakiś moduł jest `w toku` albo `wstrzymany`, test czeka.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative, resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import type { Router } from 'express';

vi.mock('../db/pool', () => ({ pool: { query: vi.fn(), getConnection: vi.fn() } }));
process.env.JWT_SECRET ??= 'test-secret-test-secret-test-secret';

const { ROLES, ROLE_HOME } = await import('@app/shared');
const { createApp } = await import('../app');
const { mountedRouters } = await import('../middleware/mountModule');

const project = resolve(__dirname, '../../..');
const read = (path: string) => (existsSync(join(project, path)) ? readFileSync(join(project, path), 'utf8') : '');

/** Moduły w STATUS.md, przy których dokumenty jeszcze nie muszą zgadzać się z kodem. */
export const modulesInProgress = (status: string): string[] =>
  status
    .split('\n')
    .map((l) => l.split('|').map((c) => c.trim()))
    .filter((c) => c.length > 5 && /^\d+$/.test(c[1]!) && ['w toku', 'wstrzymany'].includes(c[4]!))
    .map((c) => c[3]!);

/** Ścieżki `common/…` wpisane w COMPONENTS.md. */
export const documentedComponents = (doc: string): string[] =>
  [...doc.matchAll(/`(common\/[^`\s]+\.tsx?)`/g)].map((m) => m[1]!);

interface Layer {
  route?: { path: string; methods: Record<string, boolean> };
  handle?: { stack?: unknown };
}

/** Trasy routera modułu jako „GET /api/<moduł>/:id”. Router w routerze jest błędem: test nie zna jego adresu. */
export const routerRoutes = (key: string, router: Router): string[] =>
  (router as unknown as { stack: Layer[] }).stack.flatMap((layer) => {
    if (!layer.route) {
      return layer.handle?.stack ? [`ROUTER W ROUTERZE w /api/${key}: podepnij trasy wprost w routerze modułu`] : [];
    }
    const path = `/api/${key}${layer.route.path === '/' ? '' : layer.route.path}`;
    return Object.keys(layer.route.methods)
      .filter((m) => m !== '_all')
      .map((m) => `${m.toUpperCase()} ${path}`);
  });

/** Wiersze tabel API.md jako „GET /api/…”, z informacją, czy są w sekcji „Publiczne”. */
export const documentedRoutes = (doc: string): { route: string; isPublic: boolean }[] => {
  let section = '';
  return doc.split('\n').flatMap((line) => {
    if (line.startsWith('## ')) section = line.slice(3).trim();
    const cells = line.split('|').map((c) => c.trim());
    const path = cells[2]?.match(/^`(\/api[^`]*)`$/)?.[1];
    if (!/^(GET|POST|PUT|PATCH|DELETE)$/.test(cells[1] ?? '') || !path) return [];
    return [{ route: `${cells[1]} ${path}`, isPublic: section === 'Publiczne' }];
  });
};

/** Sekcje ROLES.md: klucz roli z nagłówka `## Nazwa (`klucz`)` i ekran startowy. */
export const documentedRoles = (doc: string): { role: string; home: string | null }[] =>
  doc
    .split(/^## /m)
    .slice(1)
    .flatMap((section) => {
      const role = section.split('\n')[0]!.match(/\(`([^`]+)`\)\s*$/)?.[1];
      if (!role) return [];
      return [{ role, home: section.match(/\*\*Ekran startowy:\*\* `([^`]+)`/)?.[1] ?? null }];
    });

describe('document checks catch differences', () => {
  it('reads modules in progress from STATUS.md', () => {
    const status = '| # | Moduł | Folder | Status |\n|---|---|---|---|\n| 1 | Wygląd | appearance | zrobiony | — |\n| 2 | Klienci | clients | w toku | plan |\n| 3 | Faktury | invoices | wstrzymany | spec |';
    expect(modulesInProgress(status)).toEqual(['clients', 'invoices']);
  });

  it('reads components, routes and roles from the documents', () => {
    expect(documentedComponents('| `SideDrawer` | `common/SideDrawer.tsx` | szuflada |')).toEqual(['common/SideDrawer.tsx']);
    const api = '## Publiczne\n| POST | `/api/auth/login` | … |\n## Zamówienia\n| GET | `/api/orders/:id` | admin |';
    expect(documentedRoutes(api)).toEqual([
      { route: 'POST /api/auth/login', isPublic: true },
      { route: 'GET /api/orders/:id', isPublic: false },
    ]);
    const roles = '# Role\n## Kierownik (`manager`)\n**Ekran startowy:** `/admin` · **Menu:** Pulpit\n';
    expect(documentedRoles(roles)).toEqual([{ role: 'manager', home: '/admin' }]);
  });
});

const inProgress = modulesInProgress(read('docs/STATUS.md'));

describe.skipIf(inProgress.length > 0)('documents match the code', () => {
  it('COMPONENTS.md lists every file from frontend/src/common/ and nothing else', () => {
    const dir = join(project, 'frontend/src/common');
    const files = (d: string): string[] =>
      readdirSync(d).flatMap((n) => {
        const p = join(d, n);
        if (statSync(p).isDirectory()) return n === '__tests__' ? [] : files(p);
        return /\.tsx?$/.test(n) ? [relative(join(project, 'frontend/src'), p).replace(/\\/g, '/')] : [];
      });
    const inCode = existsSync(dir) ? files(dir).sort() : [];
    const inDoc = [...new Set(documentedComponents(read('docs/COMPONENTS.md')))].sort();
    expect(inCode.filter((f) => !inDoc.includes(f)), 'brak wiersza w docs/COMPONENTS.md').toEqual([]);
    expect(inDoc.filter((f) => !inCode.includes(f)), 'wiersz bez pliku w docs/COMPONENTS.md').toEqual([]);
  });

  it('API.md lists every route of every mounted module and no route that is gone', () => {
    createApp();
    const inCode = [...mountedRouters.entries()].flatMap(([key, router]) => routerRoutes(key, router));
    const documented = documentedRoutes(read('docs/API.md'));
    const inDoc = documented.map((d) => d.route);
    const keys = [...mountedRouters.keys()];
    const underModule = documented.filter(
      (d) => !d.isPublic && keys.some((k) => d.route.split(' ')[1] === `/api/${k}` || d.route.split(' ')[1]!.startsWith(`/api/${k}/`)),
    );
    expect(inCode.filter((r) => !inDoc.includes(r)), 'brak wiersza w docs/API.md').toEqual([]);
    expect(underModule.map((d) => d.route).filter((r) => !inCode.includes(r)), 'wiersz bez trasy w docs/API.md').toEqual([]);
  });

  it('ROLES.md has one section per role with the start screen from ROLE_HOME', () => {
    const documented = documentedRoles(read('docs/ROLES.md'));
    expect(documented.map((d) => d.role).sort(), 'sekcje w docs/ROLES.md = role z ROLES').toEqual([...ROLES].sort());
    for (const role of ROLES) {
      expect(documented.find((d) => d.role === role)?.home, `ekran startowy roli ${role}`).toBe(ROLE_HOME[role]);
    }
  });
});
