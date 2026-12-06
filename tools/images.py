#!/usr/bin/env python3
# =====================================================================
#  사진 자동 최적화 도구 (WebP 만들기 + 페이지에 연결하기)
# ---------------------------------------------------------------------
#  보통은 직접 실행할 필요가 없어요. GitHub에 사진(JPG/PNG)이나
#  페이지(.html)를 올리면 .github/workflows/site.yml 이 자동으로 실행해요.
#
#  하는 일
#   1) img/ 안의 JPG/PNG마다 같은 이름의 .webp 를 만들어요(품질 82).
#      WebP가 원본보다 크면 만들지 않아요(경량화 기준).
#   2) 페이지의 <img src="img/....jpg"> 를
#      <picture><source srcset="....webp">...</picture> 로 감싸요.
#      → WebP를 아는 브라우저는 WebP, 모르는 브라우저(IE 등)는 JPG를 받아요.
#   3) 원본 JPG/PNG가 지워진 .webp 는 함께 지우고,
#      .webp 가 없는 <picture> 는 다시 평범한 <img> 로 되돌려요.
#
#  직접 실행할 때(파이썬 + Pillow 필요):
#      python3 tools/images.py                       # 빠진 WebP만 새로 만듦
#      python3 tools/images.py img/2_Fabrication/m01.jpg   # 이 사진은 무조건 새로 만듦
# =====================================================================
import glob, os, re, sys
from PIL import Image

SRC_EXT = ('.jpg', '.jpeg', '.png')


def webp_path(path):
    return os.path.splitext(path)[0] + '.webp'


def make_webp(path, force=False):
    """path 사진의 WebP를 만들고, 쓸 WebP 경로(없으면 None)를 돌려준다."""
    out = webp_path(path)
    if os.path.exists(out) and not force:
        return out
    im = Image.open(path)
    has_alpha = im.mode in ('RGBA', 'LA') or 'transparency' in im.info   # 투명 배경 PNG 보존
    im.convert('RGBA' if has_alpha else 'RGB').save(out, 'WEBP', quality=82, method=6)
    if os.path.getsize(out) >= os.path.getsize(path):                    # 더 커지면 버림
        os.remove(out)
        return None
    return out


def main(forced):
    forced = {os.path.normpath(f) for f in forced if f.lower().endswith(SRC_EXT)}

    # 1) WebP 만들기 / 2) 원본 없는 WebP 지우기
    made = before = after = 0
    for p in sorted(glob.glob('img/**/*', recursive=True)):
        low = p.lower()
        if low.endswith(SRC_EXT):
            w = make_webp(p, force=os.path.normpath(p) in forced)
            before += os.path.getsize(p)
            after += os.path.getsize(w) if w else os.path.getsize(p)
            made += bool(w)
        elif low.endswith('.webp'):
            base = os.path.splitext(p)[0]
            if not any(os.path.exists(base + e) for e in SRC_EXT + ('.JPG', '.PNG')):
                os.remove(p)

    # 3) 페이지의 <img> 감싸기: 기존 <picture> 포장을 모두 벗긴 뒤 다시 한 번만 감싼다
    #    (여러 번 실행해도 결과가 같고, WebP가 사라진 사진은 자동으로 평범한 <img>가 된다)
    strip_re = re.compile(r'<picture><source srcset="[^"]+" type="image/webp">|</picture>', re.I)
    wrap_re = re.compile(r'<img ([^>]*?)src="(img/[^"]+\.(?:jpe?g|png))"([^>]*)>', re.I)
    for page in sorted(glob.glob('*.htm') + glob.glob('*.html')):
        t = open(page, encoding='utf-8').read()

        def wrap(m):
            w = webp_path(m.group(2))
            if not os.path.exists(w):
                return m.group(0)
            return f'<picture><source srcset="{w}" type="image/webp">{m.group(0)}</picture>'
        n = wrap_re.sub(wrap, strip_re.sub('', t))
        if n != t:
            open(page, 'w', encoding='utf-8').write(n)
    print(f'webp: {made}  photos {before/1e6:.1f}MB -> {after/1e6:.1f}MB for modern browsers')


if __name__ == '__main__':
    main(sys.argv[1:])
