# 크리스마스 이미지 재생성: python3 _src/tools/build_xmas.py  (1216wheel 폴더에서)
# 휠판·타이틀은 studio.html#board / title.html 을 직접 렌더, 버튼·배경은 _src/base_* 위에 xmas.html 레이어 합성
import subprocess, os
from PIL import Image
CH = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
SRC = os.path.abspath('_src'); L = os.path.join(SRC, 'layers'); os.makedirs(L, exist_ok=True)
def shot(page, w, h, out):
    subprocess.run([CH, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files',
        '--default-background-color=00000000', '--virtual-time-budget=4000', f'--window-size={w},{h}',
        f'--screenshot={out}', 'file://' + page], check=True, capture_output=True)
    return Image.open(out).convert('RGBA')
shot(SRC + '/studio.html#board', 554, 554, 'images/wheel_board.png')
shot(SRC + '/title.html', 595, 143, 'images/title.png')
btn = shot(SRC + '/tools/xmas.html#btn', 246, 246, L + '/btn.png')
for i in range(1, 6):
    b = Image.open(f'{SRC}/base_wheel_btn{i}.png').convert('RGBA'); b.alpha_composite(btn); b.save(f'images/wheel_btn{i}.png')
snow = shot(SRC + '/tools/xmas.html#snow', 1920, 1080, L + '/snow.png')
bg = Image.open(SRC + '/base_bg.jpg').convert('RGBA'); bg.alpha_composite(snow)
bg.convert('RGB').save('images/bg.jpg', quality=88)
print('done')
