"""Copies the web app into the Android project, with its fonts, so it works offline."""
import glob, os, re, shutil
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
out = os.path.join(root, 'android/app/src/main/assets/www')
shutil.rmtree(out, ignore_errors=True)
os.makedirs(out)
for f in ['app.js', 'data.js', 'icon-192.png'] + [os.path.basename(x) for x in glob.glob(root + '/*.webp')]:
    shutil.copy(os.path.join(root, f), out)
for f in glob.glob(root + '/android/fonts/*'):
    shutil.copy(f, out)
s = open(root + '/index.html', encoding='utf-8').read()
fonts = ''.join("@font-face{font-family:Barlow;font-weight:%s;src:url(barlow-%s.woff2) format('woff2')}" % (w, w) for w in (400, 500, 600, 700, 800))
s, n = re.subn(r'<link rel="stylesheet" href="https://fonts\.googleapis\.com[^>]*>', '<style>' + fonts + '</style>', s)
assert n == 1, 'font link not found'
s = re.sub(r'<link rel="(preconnect|manifest|apple-touch-icon)"[^>]*>\n?', '', s)
s, n = re.subn(r'<script>window\.PHEPO_APP=true;.*?</script>', '<script>window.PHEPO_APP=true</script>', s)
assert n == 1, 'app script not found'
open(out + '/index.html', 'w', encoding='utf-8').write(s)
print(len(os.listdir(out)), 'files ready')
