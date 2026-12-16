#!/usr/bin/env python3
"""Inject the official privacy-first beacon only into deployed public HTML, only for the custom domain.
No data collection from this build script; no credentials or tokens required for local development.
"""
import hashlib, json, os, pathlib, re, sys
CUSTOM='https://lifestartjapan.com/'
START='<!-- lsj-cloudflare-analytics -->'
END='<!-- /lsj-cloudflare-analytics -->'
MARKER=re.compile(re.escape(START)+r'.*?'+re.escape(END), re.S)
TOKEN=re.compile(r'[a-fA-F0-9]{32}\Z')

def configure(root,base,token):
    root=pathlib.Path(root)
    enabled=bool(token and base==CUSTOM)
    if enabled and not TOKEN.fullmatch(token):
        raise ValueError('CF_WEB_ANALYTICS_TOKEN must be the 32-hex-character site token, not an API token or the full snippet')
    # Only page-load metrics. Hash-route tracking is intentionally disabled; no custom event payloads.
    snippet=START+'<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon=\''+json.dumps({'token':token,'spa':False},separators=(',',':'))+'\'></script>'+END if enabled else ''
    pages=[root/'index.html']+sorted((root/'languages').glob('*.html'))+sorted((root/'about').glob('*.html'))+sorted((root/'discover').rglob('*.html'))
    for f in pages:
        source=f.read_text(encoding='utf-8'); clean=MARKER.sub('',source)
        if 'static.cloudflareinsights.com/beacon.min.js' in clean:
            raise ValueError('Unexpected duplicate beacon in '+str(f.relative_to(root)))
        if clean.count('</body>')!=1:raise ValueError('Missing or ambiguous body in '+str(f.relative_to(root)))
        new=clean.replace('</body>',snippet+'</body>')
        if new!=source:f.write_text(new,encoding='utf-8')
    # Same source commit may be redeployed after enabling/disabling a token.
    # Change the atomic shell identifier so an installed PWA can refresh its HTML.
    worker=root/'sw.js'
    if worker.is_file():
        original=worker.read_text(encoding='utf-8')
        suffix='-wa-'+hashlib.sha256(token.encode()).hexdigest()[:12] if enabled else ''
        updated,n=re.subn(r"const BUILD='([a-f0-9]{16})(?:-wa-[a-f0-9]{12})?';",lambda m:"const BUILD='"+m[1]+suffix+"';",original)
        if n!=1:raise ValueError('Missing worker build identifier')
        if updated!=original:worker.write_text(updated,encoding='utf-8')
    print('Cloudflare Web Analytics: '+(f'enabled on {len(pages)} public HTML documents (document loads only).' if enabled else 'disabled; no beacon injected.'))
    return len(pages) if enabled else 0

if __name__=='__main__':
    configure(sys.argv[1],os.environ['SITE_URL'],os.environ.get('CF_WEB_ANALYTICS_TOKEN','').strip())
