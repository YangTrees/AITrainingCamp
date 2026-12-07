"""Read-only image decoding and audio/video metadata validation; no model calls."""
from pathlib import Path
import json, subprocess
from datetime import datetime, timezone
from PIL import Image

root = Path(__file__).resolve().parents[1]
rows, errors = [], []
for path in sorted((root / 'dist' / 'assets').rglob('*')):
    if not path.is_file():
        continue
    suffix = path.suffix.lower()
    if suffix not in {'.png', '.jpg', '.jpeg', '.webp', '.gif', '.webm', '.mp4', '.mp3', '.wav', '.m4a', '.ogg'}:
        continue
    row = {'path': path.relative_to(root / 'dist').as_posix(), 'bytes': path.stat().st_size}
    try:
        if suffix in {'.png', '.jpg', '.jpeg', '.webp', '.gif'}:
            with Image.open(path) as image:
                row.update(kind='image', width=image.width, height=image.height)
                image.verify()
        else:
            result = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration:stream=codec_type,width,height,duration', '-of', 'json', str(path)], capture_output=True, text=True, check=True)
            info = json.loads(result.stdout)
            duration = float(info.get('format', {}).get('duration', 0))
            if duration <= 0 or not info.get('streams'):
                raise ValueError('missing playable streams or duration')
            row.update(kind='media', duration=duration, streams=info['streams'])
        rows.append(row)
    except Exception as error:
        errors.append({'path': row['path'], 'error': str(error)[:200]})
report = {'checkedAt': datetime.now(timezone.utc).isoformat(), 'images': sum(r['kind'] == 'image' for r in rows), 'media': sum(r['kind'] == 'media' for r in rows), 'errors': errors, 'files': rows, 'limits': ['文件可解码和时长有效，不代表人工逐帧评审或内容一定符合提示词。']}
out = root.parent / 'output' / '项目全量审核' / 'media-audit.json'
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding='utf-8')
print(json.dumps({k: report[k] for k in ['images', 'media', 'errors']}, ensure_ascii=False))
raise SystemExit(bool(errors))
