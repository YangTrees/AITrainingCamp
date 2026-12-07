"""Build classroom camera-motion references from generated storyboard artwork."""
from pathlib import Path
from PIL import Image
import subprocess

root = Path(__file__).resolve().parents[1]
art = root / 'dist/assets/lesson-quality'
out = root / 'dist/assets/demo-media'
ffmpeg = 'C:/ffmpeg/bin/ffmpeg.exe'
out.mkdir(parents=True, exist_ok=True)
for i, seconds in enumerate([4, 4, 8, 4], 1):
    src = art / f'river-shot-{i}.webp'
    Image.open(src).convert('RGB').save(out / f'river-art-{i}.jpg', quality=94)
    filters = f"scale=1600:-2,crop=1600:900,zoompan=z='min(zoom+0.00025,1.05)':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d={seconds*24}:s=1280x720:fps=24"
    subprocess.run([ffmpeg, '-y', '-loglevel', 'error', '-i', str(src), '-vf', filters,
                    '-t', str(seconds), '-an', '-c:v', 'libvpx-vp9', '-crf', '33', '-b:v', '0',
                    '-deadline', 'realtime', '-cpu-used', '6', '-row-mt', '1', '-pix_fmt', 'yuv420p',
                    str(out / f'river-art-{i}.webm')], check=True)
    print(f'river-art-{i}: {seconds}s', flush=True)
listing = out / 'river-art-concat.txt'
listing.write_text(''.join(f"file 'river-art-{i}.webm'\n" for i in range(1, 5)), encoding='utf-8')
subprocess.run([ffmpeg, '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', str(listing),
                '-c', 'copy', str(out / 'river-art-film.webm')], check=True)
Image.open(art / 'river-shot-4.webp').convert('RGB').save(out / 'river-art-film.jpg', quality=94)
listing.unlink()
print('river-art-film: 20s / 1280×720', flush=True)
