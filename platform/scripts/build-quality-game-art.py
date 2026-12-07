"""Embed optimized copies so downloaded classroom games keep their illustrations offline."""
from pathlib import Path
from PIL import Image
from io import BytesIO
import base64
import json

root = Path(__file__).resolve().parents[1]
art = root / 'dist/assets/lesson-quality'
values = {}
for key, filename, width in [('background', 'forest-meadow.webp', 1280), ('sprites', 'forest-sprites.webp', 768), ('props', 'forest-props.webp', 768)]:
    image = Image.open(art / filename)
    image.thumbnail((width, width), Image.Resampling.LANCZOS)
    data = BytesIO()
    image.save(data, format='WEBP', quality=80, method=6)
    values[key] = 'data:image/webp;base64,' + base64.b64encode(data.getvalue()).decode()
source = 'export const gameArtwork=' + json.dumps(values, separators=(',', ':')) + ';\n'
source += 'export const compactGameProgram=html=>Object.entries(gameArtwork).reduce((text,[key,value])=>text.replaceAll(value,"camp-asset:"+key),html);\n'
source += 'export const hydrateGameProgram=html=>Object.entries(gameArtwork).reduce((text,[key,value])=>text.replaceAll("camp-asset:"+key,value),html);\n'
(root / 'dist/quality-game-art.js').write_text(source, encoding='utf-8')
print('Embedded game art:', {key: len(value) for key, value in values.items()})
