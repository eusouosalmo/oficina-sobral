// O src/app.js usa o DOM e não roda no Node, mas dá para conferir duas coisas sem navegador.
// Se um destes testes falhar, a página quebraria inteira para quem abrisse o site.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { readFile, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const urlDoApp = new URL('../src/app.js', import.meta.url);

test('src/app.js não tem erro de sintaxe (por exemplo, o import entrou e a linha provisória ficou)', () => {
  const resultado = spawnSync(process.execPath, ['--check', fileURLToPath(urlDoApp)], { encoding: 'utf8' });
  assert.equal(resultado.status, 0, resultado.stderr);
});

test('todo arquivo que o src/app.js importa existe', async () => {
  const codigo = await readFile(urlDoApp, 'utf8');
  const importados = [...codigo.matchAll(/^import .* from '(\.\/[^']+)';/gm)].map((m) => m[1]);
  assert.ok(importados.length > 0);
  for (const caminho of importados) {
    await assert.doesNotReject(access(new URL(caminho, urlDoApp)), `src/app.js importa ${caminho}, mas o arquivo não existe`);
  }
});
