"""Génère public/media/ et src/data/media.json depuis media-src/ (pip install pillow, ffmpeg dans le PATH).

Traite uniquement les fichiers cités dans src/. Relancer après tout ajout d'image ou de vidéo.
Une vidéo déjà convertie est gardée : supprimer son .mp4 dans public/media/ pour la refaire.
"""
import json, re, subprocess, sys, unicodedata
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / 'media-src', ROOT / 'public' / 'media'
WIDTHS = (700, 1600)
COVERS = set(re.findall(r"cover: '([^']+)'", (ROOT / 'src/data/projects.js').read_text(encoding='utf8')))
# Instant (s) de l'image d'attente de chaque vidéo
POSTERS = {'cinefavvideo.mp4': 3, 'pub_equlibio.mp4': 34, 'pub_lastdrop.mp4': 2, 'pub_lastdrop2.mp4': 2, 'pub_night.mp4': 20, 'video_police.mp4': 2}
WITH_SOUND = {'pub_lastdrop.mp4', 'pub_lastdrop2.mp4'}  # les autres pistes sont vides


def slug(name):
    ascii_name = unicodedata.normalize('NFKD', name).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', '-', ascii_name).strip('-')


def image(name):
    source = SRC / 'images' / name
    if source.suffix == '.svg':
        (OUT / source.name).write_bytes(source.read_bytes())
        return {'w': 72, 'h': 66, 'src': f'/media/{source.name}'}
    im = Image.open(source)
    im = im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'P') else 'RGB')
    widths = [72] if name.startswith('icons/') else sorted({min(w, im.width) for w in WIDTHS})
    files = []
    for w in widths:
        h = round(im.height * w / im.width)
        path = OUT / f'{slug(name)}-{w}.webp'
        im.resize((w, h), Image.LANCZOS).save(path, quality=80, method=6)
        files.append((w, h, f'/media/{path.name}'))
    w, h, src = files[-1]
    entry = {'w': w, 'h': h, 'src': src}
    if len(files) > 1:
        entry |= {'thumb': files[0][2], 'srcSet': ', '.join(f'{f[2]} {f[0]}w' for f in files)}
    if name in COVERS:
        flat = Image.new('RGB', im.size, '#07090d')
        flat.paste(im, mask=im if im.mode == 'RGBA' else None)
        ImageOps.fit(flat, (1200, 630), Image.LANCZOS).save(OUT / f'og-{slug(name)}.jpg', quality=82)
        entry['og'] = f'/media/og-{slug(name)}.jpg'  # aperçu de partage du projet
    return entry


def video(name):
    source = SRC / 'videos' / name
    out = OUT / f'{slug(source.stem)}.mp4'
    scale = "scale='if(gt(iw,ih),min(1280,iw),min(720,iw))':-2"
    audio = ['-c:a', 'aac', '-b:a', '96k'] if name in WITH_SOUND else ['-an']
    run = lambda *a: subprocess.run(['ffmpeg', '-v', 'error', '-y', *a], check=True)
    if not out.exists():
        run('-i', source, '-map', '0:v:0', '-map', '0:a:0?', '-vf', scale, '-c:v', 'libx264', '-crf', '28', '-preset', 'slow',
            '-pix_fmt', 'yuv420p', *audio, '-map_metadata', '-1', '-movflags', '+faststart', out)
    png = out.with_suffix('.png')
    run('-ss', str(POSTERS.get(name, 1)), '-i', out, '-frames:v', '1', png)
    with Image.open(png) as im:
        size = im.size
        im.save(out.with_suffix('.webp'), quality=78, method=6)
    png.unlink()
    return {'w': size[0], 'h': size[1], 'src': f'/media/{out.name}', 'poster': f'/media/{out.stem}.webp'}


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    code = '\n'.join(p.read_text(encoding='utf8') for p in sorted((ROOT / 'src').rglob('*.js*')) if p.suffix in ('.js', '.jsx'))
    code = re.sub(r'//.*', '', code)
    names = sorted(set(re.findall(r"['\"]([^'\"/]+\.(?:png|jpe?g|webp|mp4)|icons/[^'\"]+)['\"]", code)))
    missing = [n for n in names if not (SRC / ('videos' if n.endswith('.mp4') else 'images') / n).exists()]
    if missing:
        sys.exit(f'Introuvables dans media-src/ : {missing}')
    with ThreadPoolExecutor(4) as pool:
        manifest = dict(zip(names, pool.map(lambda n: video(n) if n.endswith('.mp4') else image(n), names)))
    (ROOT / 'src/data/media.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n', encoding='utf8')
    print(len(manifest), 'médias')


main()
