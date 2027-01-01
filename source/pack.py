# يحزم مجلد build داخل docker-compose.yml (4 configs base64) — نسخة مُعاد إنشاؤها
import yaml, base64, tarfile, io, hashlib, sys, os
src = sys.argv[1] if len(sys.argv) > 1 else 'build'
comp = '/home/claude/sewar-web/docker-compose.yml'
buf = io.BytesIO()
with tarfile.open(fileobj=buf, mode='w:gz') as t:
    for root, _, files in os.walk(src):
        for f in sorted(files):
            p = os.path.join(root, f); t.add(p, arcname=os.path.relpath(p, src))
b64 = base64.b64encode(buf.getvalue()).decode()
n = -(-len(b64) // 4)
d = yaml.safe_load(open(comp))
for i in range(4): d['configs'][f'web_{i+1:02d}']['content'] = b64[i*n:(i+1)*n]
h = hashlib.sha1(b64.encode()).hexdigest()[:12]
for s in ('sewar-unpack', 'sewar-web'):
    d['services'][s]['labels'] = [l if not l.startswith('sewar.build=') else f'sewar.build={h}' for l in d['services'][s]['labels']]
open(comp, 'w').write('# سوار | SEWAR — واجهة ثابتة معزولة. لا تمس أفق ولا n8n.\n' + yaml.safe_dump(d, allow_unicode=True, sort_keys=False, width=10**9))
print('build', h)
