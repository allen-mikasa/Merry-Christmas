"""将工作室的音轨、照片、样式与脚本组合成可以离线打开的单文件网页。"""
from pathlib import Path
import base64, re, argparse

ROOT=Path(__file__).resolve().parent

def read(name):
    return (ROOT / name).read_text(encoding='utf-8')

def assemble():
    app=read('index.template')
    app=app.replace('{{style}}',read('app.css'))
    scripts=sorted((ROOT/'js').glob('*.js'))
    if len(scripts)!=17:
        raise ValueError('场景模块数量不对，请检查 js 目录及模块编号。')
    app=app.replace('{{code}}',''.join(p.read_text(encoding='utf8') for p in scripts))
    def media(match):
        path=ROOT / 'assets' / match.group(1)
        return base64.b64encode(path.read_bytes()).decode('ascii')
    return re.sub(r'\{\{assets/([a-zA-Z0-9_.-]+)\}\}',media,app).replace('\n','\r\n').encode()

def bundle():
    # Browser file:// mode needs same-origin textures. Populate data URIs with
    # classic local scripts, before the module decodes any images or audio.
    chunks = [[]]
    def move(asset):
        name, attrs, uri = asset.groups()
        chunks[-1].append(f'document.getElementById("{name}").src="{uri}";')
        if sum(map(len,chunks[-1])) >= 6200000:
            chunks.append([])
        return f'id="{name}"{attrs}'
    page = assemble().decode("utf8")
    page = re.sub(r'id="([\w-]+)"([^<>]*?) src="(data:[^"]+)"', move, page)
    files = {f'packed/data{i}.js': ('\n'.join(chunk)+'\n').encode("utf8")
             for i,chunk in enumerate(chunks) if chunk}
    scripts = ''.join(f'<script src="{name}"></script>\n' for name in files)
    page = page.replace('<script type="module">',scripts+'<script type="module">')
    if scripts not in page:
        raise ValueError('Missing module script')
    files['index.html'] = page.encode("utf8")
    return files

if __name__ == '__main__':
    parser=argparse.ArgumentParser(description='组装圣诞相册工作室')
    parser.add_argument('--check',action='store_true',help='校验已生成的网页与素材包')
    parser.add_argument('--single',action='store_true',help='生成无需 packed 目录的独立网页')
    cli=parser.parse_args()
    files={'standalone.html':assemble()} if cli.single else bundle()
    for name,data in files.items():
        path=ROOT/name
        if cli.check:
            if path.read_bytes()!=data:
                raise SystemExit('文件与源码不符 '+name)
        else:
            path.parent.mkdir(exist_ok=True)
            path.write_bytes(data)
        print(name,len(data))
