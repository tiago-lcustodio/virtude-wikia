#!/usr/bin/env python3
"""Importa pacotes de pinturas, verificando os arquivos antes de ativá-los."""
import argparse
import hashlib
import json
import re
import subprocess
from pathlib import Path
from zipfile import ZipFile

MARK = '// Only verified, approved files belong here.'
MANIFEST = 'dist/dados/artes-contemporaneas.js'
HTMLS = ('dist/contemporanea.html', 'dist/futebol.html')
REPO_NAME = 'tiago-lcustodio/virtude-wikia'

def sha(data):
    return hashlib.sha256(data).hexdigest()

def git(root, *args, capture=False):
    result = subprocess.run(['git', '-C', str(root), *args], check=True,
                            stdout=subprocess.PIPE if capture else None, text=True)
    return result.stdout if capture else result.returncode

def install(root, archive, replace=False, publish=False):
    root = root.resolve()
    manifest_path = root / MANIFEST
    if not manifest_path.is_file() or any(not (root / p).is_file() for p in HTMLS):
        raise SystemExit('Diretório inválido: informe a raiz do repositório virtude-wikia.')
    if publish:
        if git(root, 'status', '--porcelain', capture=True).strip():
            raise SystemExit('Para publicar automaticamente, a árvore Git precisa estar limpa.')
        if git(root, 'branch', '--show-current', capture=True).strip() != 'main':
            raise SystemExit('Para publicar automaticamente, use a branch main.')
        remote = git(root, 'remote', 'get-url', 'origin', capture=True).strip()
        if not re.search(r'github\.com[:/]' + re.escape(REPO_NAME) + r'(?:\.git)?/?$', remote, re.I):
            raise SystemExit('O remote origin não corresponde ao repositório esperado.')
    src = manifest_path.read_text(encoding='utf-8')
    match = re.search(r'^const manifest=(\{[\s\S]*?\});\s*' + re.escape(MARK), src, re.M)
    if not match:
        raise SystemExit('Manifesto não reconhecido; nenhuma alteração foi realizada.')
    current = json.loads(match.group(1))
    staged = {}
    with ZipFile(archive) as z:
        names = [n for n in z.namelist() if re.fullmatch(r'manifest(?:-[a-z0-9-]+)?\.json', n)]
        if len(names) != 1:
            raise SystemExit('Esperado um manifesto JSON na raiz do ZIP.')
        entries = json.loads(z.read(names[0]))
        if not isinstance(entries, dict) or not entries:
            raise SystemExit('Manifesto vazio ou inválido.')
        expected = {'dist/' + e['path'] for e in entries.values()}
        actual = {n for n in z.namelist() if n.startswith('dist/assets/contemporary/') and n.endswith('.webp')}
        if actual != expected:
            raise SystemExit('Os arquivos WebP não correspondem ao manifesto.')
        for key, e in entries.items():
            if not re.fullmatch(r'(cities|players|stadiums|countries|officials|referees|journalists|matches|supporters|media|crests|kits)/[a-z0-9-]+', key) or e['path'] != 'assets/contemporary/' + key + '.webp':
                raise SystemExit('Caminho inválido: ' + key)
            path = 'dist/' + e['path']
            data = z.read(path)
            if data[:4] != b'RIFF' or data[8:12] != b'WEBP' or sha(data) != e['sha256']:
                raise SystemExit('Arquivo inválido ou corrompido: ' + path)
            if (root / path).exists() and sha((root / path).read_bytes()) != e['sha256'] and not replace:
                raise SystemExit('Arte existente diferente: ' + path + ' (use --substituir para autorizar).')
            if key in current and current[key].get('sha256') != e['sha256'] and not replace:
                raise SystemExit('Registro aprovado já existente: ' + key + ' (use --substituir).')
            staged[path] = data
    merged = {**current, **entries}
    changed = merged != current or any(not (root / p).exists() or (root / p).read_bytes() != data for p,data in staged.items())
    if not changed:
        print('As imagens já estão instaladas; nenhuma alteração necessária.')
        return
    new_src = src[:match.start(1)] + json.dumps(merged, ensure_ascii=False, indent=2) + src[match.end(1):]
    html_updates = {}
    for p in HTMLS:
        html = (root / p).read_text(encoding='utf-8')
        updated, count = re.subn(r'(dados/artes-contemporaneas\.js\?v=)(\d+)', lambda m: m.group(1)+str(int(m.group(2))+1), html)
        if count != 1:
            raise SystemExit('Referência de cache não reconhecida em ' + p)
        html_updates[p] = updated
    for p,data in staged.items():
        dst = root / p
        dst.parent.mkdir(parents=True, exist_ok=True)
        dst.write_bytes(data)
    manifest_path.write_text(new_src, encoding='utf-8')
    for p,html in html_updates.items():
        (root/p).write_text(html, encoding='utf-8')
    print(f'Instalados: {len(entries)} registros de arte. Manifesto e cache atualizados.')
    if publish:
        git(root, 'add', '--', MANIFEST, *HTMLS, *staged.keys())
        git(root, 'commit', '-m', f'Incorpora {len(entries)} pinturas editoriais contemporâneas')
        git(root, 'push', 'origin', 'main')
        print('Publicação no GitHub concluída.')

def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument('pacote', type=Path, help='ZIP de pinturas e manifesto')
    ap.add_argument('--repo', type=Path, default=Path.cwd(), help='Raiz do checkout')
    ap.add_argument('--substituir', action='store_true', help='Autoriza substituir artes existentes')
    ap.add_argument('--publicar', action='store_true', help='Commit e push para origin/main após instalação; requer árvore Git limpa')
    args = ap.parse_args()
    install(args.repo, args.pacote, args.substituir, args.publicar)

if __name__ == '__main__':
    main()
