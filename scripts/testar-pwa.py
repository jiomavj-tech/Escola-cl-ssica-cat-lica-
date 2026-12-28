from playwright.sync_api import sync_playwright
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from pathlib import Path
import threading, os,sys
root=Path(__file__).resolve().parent.parent
class Handler(SimpleHTTPRequestHandler):
 def translate_path(self,path):
  from urllib.parse import urlparse
  p=urlparse(path).path
  if p.startswith('/academia/'):return str(root / p[10:])
  return '/tmp/academia-blank.html'
 def log_message(self,*args): pass
Path('/tmp/academia-blank.html').write_text('<title>Outro app</title>')
server=ThreadingHTTPServer(('127.0.0.1',0),Handler); threading.Thread(target=server.serve_forever,daemon=True).start(); url=f'http://127.0.0.1:{server.server_port}'
with sync_playwright() as p:
 browser=p.chromium.launch(args=['--no-sandbox'])
 for width in (360,400):
  ctx=browser.new_context(viewport={'width':width,'height':820},is_mobile=True,has_touch=True)
  page=ctx.new_page();page.goto(url+'/outro')
  page.evaluate("async()=>{await (await caches.open('outro-app-v7')).put('/outro',new Response('intacto'));localStorage.setItem('classica_test_fixture','intacto')}")
  page.goto(url+'/academia/',wait_until='domcontentloaded')
  page.evaluate("async()=>{await navigator.serviceWorker.ready; if(!navigator.serviceWorker.controller) await new Promise(r=>navigator.serviceWorker.addEventListener('controllerchange',r,{once:true}))}")
  assert page.evaluate("async()=> (await caches.keys()).includes('outro-app-v7')")
  ctx.set_offline(True)
  for course in ['','eletrica','latim','mecanica','marcenaria','metrologia','desenho','financas','matematica']:
   path='/academia/'+(course+'/' if course else '')
   page.goto(url+path,wait_until='domcontentloaded')
   print(width,course or 'home',page.title(), flush=True)
   assert 'Academia Clássica Católica' in page.title()
   if course:assert 'Curso de' in page.title() or 'Faísca' in page.title()
   else:assert 'Academia Clássica Católica' in page.title()
   assert page.evaluate("localStorage.getItem('classica_test_fixture')")=='intacto'
   assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 2")
  assert page.evaluate("async()=>await (await (await caches.open('outro-app-v7')).match('/outro')).text()")=='intacto'
  ctx.close()
 browser.close()
