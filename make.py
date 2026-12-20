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

if __name__ == '__main__':
    parser=argparse.ArgumentParser(description='组装圣诞相册工作室')
    parser.add_argument('--check',action='store_true',help='核对仓库中的 index.html，不写入文件')
    cli=parser.parse_args()
    title='index.html'
    target=ROOT/title
    data=assemble()
    if cli.check:
        if data!=target.read_bytes():
            raise SystemExit('工程和成品存在差异。')
        print('工程与成品完全一致。')
    else:
        target.parent.mkdir(exist_ok=True)
        target.write_bytes(data)
        print(target)

