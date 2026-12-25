from pathlib import Path
import base64
import re

ROOT = Path(__file__).resolve().parent

def read(name):
    return (ROOT / name).read_text(encoding='utf-8-sig')

def bundle(extension=''):
    def styles(match):
        path = match[1]
        def font(item):
            data = (ROOT / Path(path).parent / item[1]).read_bytes()
            return 'url(data:font/woff2;base64,' + base64.b64encode(data).decode() + ') format("woff2")'
        css = re.sub(r'url\((fonts/[^)]+\.woff2)\) format\("woff2"\)[^;]*', font, read(path))
        return '<style>' + css + '</style>'

    def script(match):
        source = extension if match[1] == 'extension.js' and extension else read(match[1])
        return '<script>' + source.replace('</script', r'<\/script') + '</script>'

    html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', styles, read('index.html'))
    html = re.sub(r'<script src="([^"]+)"></script>', script, html)
    for license_file in ('LICENSE', 'LICENSE-CONTENT', 'package/LICENSE', 'package/LICENSE.md'):
        html += '\n<!--\n' + read(license_file).replace('--', '—') + '\n-->'
    if 'url(fonts/' in html:
        raise ValueError('Unresolved fonts')
    return html

if __name__ == '__main__':
    output = ROOT / 'out' / 'index.html'
    output.parent.mkdir(exist_ok=True)
    output.write_text(bundle(), encoding='utf8')
    print(output)
