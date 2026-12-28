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
  ctx=browser.new_context(viewport={'width':width,'height':820},is_mobile=True,has_touch=True,reduced_motion='reduce')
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
  page.goto(url+'/academia/matematica/?faixa=13-15',wait_until='domcontentloaded')
  assert page.locator('#nCurso').input_value()=='matematica-13-15'
  assert not page.locator('#nCurso option[value="matematica-13-15"]').is_disabled()
  page.locator('#nNome').fill('Aluno fictício')
  page.locator('#fNovo button[type=submit]').click()
  assert page.locator('.unit:not(.soon)').count()==4
  assert page.locator('[data-l]').count()==16
  page.locator('[data-l="a1.1"]').click()
  page.locator('[data-a="quiz"]').click()
  for ans in ["9","17","-8","6","−12","9","Verdadeiro","Falso","-0,75","-3"]:
   if page.locator('#numIn').count():page.locator('#numIn').fill(ans)
   else:page.get_by_role('button',name=ans,exact=True).click()
   page.locator('[data-a="verificar"]').click()
   assert page.get_by_text('Isso aí!',exact=True).is_visible()
   page.locator('[data-a="seguir"]').click()
  assert page.get_by_text('Lição completa!',exact=True).is_visible()
  page.locator('[data-a="fim"]').click()
  page.reload(wait_until='domcontentloaded')
  assert page.locator('[data-l="a1.2"]').is_enabled()
  print(width,'Matemática 13–15: faixa, 4 unidades, 16 lições, quiz 10/10, histórico preservado offline',flush=True)
  ctx.close()
  # Novo perfil descartável independente: o teste 13–15 anterior não perde os dados.
  ctx=browser.new_context(viewport={'width':width,'height':820},is_mobile=True,has_touch=True,reduced_motion='reduce')
  page=ctx.new_page()
  page.goto(url+'/academia/',wait_until='domcontentloaded')
  page.evaluate("async()=>{await navigator.serviceWorker.ready; if(!navigator.serviceWorker.controller) await new Promise(r=>navigator.serviceWorker.addEventListener('controllerchange',r,{once:true}))}")
  ctx.set_offline(True)
  page.goto(url+'/academia/matematica/?faixa=16-18',wait_until='domcontentloaded')
  assert page.locator('#nCurso').input_value()=='matematica-16-18'
  assert not page.locator('#nCurso option[value="matematica-16-18"]').is_disabled()
  page.locator('#nNome').fill('Aluno EM fictício')
  page.locator('#fNovo button[type=submit]').click()
  assert page.locator('.unit:not(.soon)').count()==4
  assert page.locator('[data-l]').count()==16
  page.locator('[data-l="s1.1"]').click()
  page.locator('[data-a="quiz"]').click()
  for ans in ["10","7","3","3","10","13","3","2","Falso","3"]:
   if page.locator('#numIn').count():page.locator('#numIn').fill(ans)
   else:page.get_by_role('button',name=ans,exact=True).click()
   page.locator('[data-a="verificar"]').click()
   assert page.get_by_text('Isso aí!',exact=True).is_visible()
   page.locator('[data-a="seguir"]').click()
  assert page.get_by_text('Lição completa!',exact=True).is_visible()
  page.locator('[data-a="fim"]').click()
  page.reload(wait_until='domcontentloaded')
  assert page.locator('[data-l="s1.2"]').is_enabled()
  print(width,'Matemática 16–18: faixa, 4 unidades, 16 lições, quiz 10/10 e progresso offline',flush=True)
  ctx.close()
 browser.close()
