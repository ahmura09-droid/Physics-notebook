# Regenerates sw.js (offline file list + cache version). Run from the site folder after any change: python3 make-sw.py
import os,hashlib
skip={'sw.js','README.md','make-sw.py','proxy/worker.js'}
files=sorted(os.path.relpath(os.path.join(r,f),'.') for r,_,fs in os.walk('.') for f in fs)
files=[f for f in files if f not in skip and not f.endswith('LICENSE.txt') and not any(p.startswith('.') for p in f.split(os.sep))]  # no .git/.nojekyll
h=hashlib.sha1(b''.join(open(f,'rb').read() for f in files)).hexdigest()[:10]
s=open('sw.js').read()
a=s.index('const CACHE');b=s.index('];')+2
s=s[:a]+"const CACHE = 'pn-%s';\nconst FILES = [\n  './',\n  %s\n];"%(h,',\n  '.join("'./%s'"%f for f in files))+s[b:]
open('sw.js','w').write(s); print(len(files),h)
