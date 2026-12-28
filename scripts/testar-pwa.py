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
  page.wait_for_function("navigator.serviceWorker.controller !== null",timeout=30000)
  assert page.evaluate("async()=> (await caches.keys()).includes('outro-app-v7')")
  ctx.set_offline(True)
  for course in ['','eletrica','latim','mecanica','marcenaria','metrologia','desenho','financas','matematica','portugues','ciencias','historia','geografia']:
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
  # Segundo perfil fictício pela interface: confirma isolamento do progresso.
  old_profile=page.evaluate("()=>Object.values(JSON.parse(localStorage.getItem('matematica.perfis')))[0]")
  page.goto(url+'/academia/matematica/?faixa=16-18',wait_until='domcontentloaded')
  page.locator('[data-a="perfis"]').click()
  page.locator('[data-a="novoPerfil"]').click()
  page.locator('#pinIn').fill('1234')
  page.locator('#fPin button:not([type=button])').click()
  assert page.locator('#pCurso').input_value()=='matematica-16-18'
  assert not page.locator('#pCurso option[value="matematica-16-18"]').is_disabled()
  page.locator('#pNome').fill('Aluno EM fictício')
  page.locator('#fP button:not([type=button])').click()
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
  # Com dois alunos, a tela de entrada pede seleção após recarga.
  if page.locator('[data-l="s1.2"]').count()==0:
   page.get_by_role('button',name='Aluno EM fictício',exact=False).click()
  assert page.locator('[data-l="s1.2"]').is_enabled()
  old_after=page.evaluate("(id)=>JSON.parse(localStorage.getItem('matematica.perfis'))[id]",old_profile['id'])
  assert old_after['licoes']==old_profile['licoes'] and old_after['xp']==old_profile['xp']
  print(width,'Matemática 16–18: faixa, 4 unidades, 16 lições, quiz 10/10; dois perfis com progresso isolado offline',flush=True)
  page.goto(url+'/academia/latim/',wait_until='domcontentloaded')
  page.locator('#nNome').fill('Latim fictício')
  page.locator('#fNovo button[type=submit]').click()
  assert page.locator('.unit:not(.soon)').count()==22
  assert page.locator('[data-l]').count()==110
  # Não altera dados reais: abre o modo instrutor num aluno fictício.
  page.locator('[data-v="pai"]').click()
  page.locator('[data-a="abrirPai"]').click()
  page.locator('#pinIn').fill('2468')
  page.locator('#fPin button:not([type=button])').click()
  page.locator('#cLib').check()
  page.locator('[data-a="fecharPai"]').click()
  assert page.locator('[data-l="22.5"]').is_enabled()
  page.locator('[data-l="11.1"]').click()
  page.locator('[data-a="quiz"]').click()
  for ans in ["palavra","templo","céu","regnum, -i (n.)","donum, -i (n.)"]:
   page.get_by_role('button',name=ans,exact=True).click()
   page.locator('[data-a="verificar"]').click()
   assert page.get_by_text('Isso aí!',exact=True).is_visible()
   page.locator('[data-a="seguir"]').click()
  assert page.get_by_text('Lição completa!',exact=True).is_visible()
  page.locator('[data-a="fim"]').click()
  page.locator('[data-l="11.3"]').click()
  page.locator('[data-a="quiz"]').click()
  for ans in ["templa","regnum","verborum","dona bona","para sempre"]:
   page.locator('#txtResp').fill(ans)
   page.locator('[data-a="verificar"]').click()
   assert page.get_by_text('Isso aí!',exact=True).is_visible()
   page.locator('[data-a="seguir"]').click()
  assert page.get_by_text('Lição completa!',exact=True).is_visible()
  page.locator('[data-a="fim"]').click()
  page.reload(wait_until='domcontentloaded')
  lp=page.evaluate("()=>Object.values(JSON.parse(localStorage.getItem('latim.perfis')))[0]")
  assert lp['licoes']['11.1']['aprovado'] and lp['licoes']['11.3']['aprovado']
  assert page.locator('[data-l="22.5"]').is_enabled()
  print(width,'Latim: 22 unidades, 110 lições, 5/5 vocabulário e 5/5 escrita, progresso offline',flush=True)
  # A home realmente encaminha a idade de 16 anos ao módulo de leitura.
  page.goto(url+'/academia/',wait_until='domcontentloaded')
  page.locator('#homeIdadeChips').get_by_role('button',name='16',exact=True).click()
  page.locator('[data-curso="latim"]').click()
  page.locator('#latimHub .menu-item.principal').click()
  page.wait_for_url('**/latim/?faixa=15-18')
  page.evaluate("()=>localStorage.setItem('classica_curso_latim',JSON.stringify({alunos:{'Latim avancado ficticio':{licoes:{L01:{aprovado:true}}}}}))")
  page.locator('[data-a="perfis"]').click()
  page.locator('[data-a="novoPerfil"]').click()
  page.locator('#pinIn').fill('2468')
  page.locator('#fPin button:not([type=button])').click()
  assert page.locator('#pCurso').input_value()=='latim-2'
  page.locator('#pNome').fill('Latim avancado ficticio')
  page.locator('#fP button:not([type=button])').click()
  assert page.locator('.unit:not(.soon)').count()==6
  assert page.locator('[data-l]').count()==30
  advanced=page.evaluate("()=>Object.values(JSON.parse(localStorage.getItem('latim.perfis'))).find(p=>p.curso==='latim-2')")
  assert advanced['licoes']=={} and 'importado' not in advanced
  assert not page.locator('[data-l="r1.2"]').is_enabled()
  page.locator('[data-l="r1.1"]').click()
  page.locator('[data-a="quiz"]').click()
  for ans in ['erat','apud','ablativo','erat','neutro']:
   if page.locator('#txtResp').count():page.locator('#txtResp').fill(ans)
   else:page.get_by_role('button',name=ans,exact=True).click()
   page.locator('[data-a="verificar"]').click()
   assert page.get_by_text('Isso aí!',exact=True).is_visible()
   page.locator('[data-a="seguir"]').click()
  assert page.get_by_text('Lição completa!',exact=True).is_visible()
  page.locator('[data-a="fim"]').click()
  page.reload(wait_until='domcontentloaded')
  if page.locator('[data-l="r1.2"]').count()==0:
   page.get_by_role('button',name='Latim avancado ficticio',exact=False).click()
  assert page.locator('[data-l="r1.2"]').is_enabled()
  updated=page.evaluate("(id)=>JSON.parse(localStorage.getItem('latim.perfis'))[id]",advanced['id'])
  assert updated['licoes']['r1.1']['aprovado']
  base_after=page.evaluate("(id)=>JSON.parse(localStorage.getItem('latim.perfis'))[id]",lp['id'])
  assert base_after['licoes']==lp['licoes'] and base_after['xp']==lp['xp']
  print(width,'Latim 15–18: home por idade, faixa própria, 30 lições, quiz 5/5 e progresso separado offline',flush=True)
  # Português: todas as faixas partem da home offline, depois duas provas reais.
  page.goto(url+'/academia/',wait_until='domcontentloaded')
  page.evaluate("()=>localStorage.setItem('classica_hist',JSON.stringify([{data:'27/12/2026',mat:'Português',acertos:7,total:10,nota:'7,0',vEstadoAtual:1}]))")
  history=page.evaluate("()=>localStorage.getItem('classica_hist')")
  for age,faixa in [(7,'6-8'),(11,'9-12'),(17,'16-18'),(14,'13-15')]:
   page.goto(url+'/academia/',wait_until='domcontentloaded')
   if page.locator('#homeIdadeChips button.trocar').count():page.locator('#homeIdadeChips button.trocar').click()
   page.locator('#homeIdadeChips').get_by_role('button',name=str(age),exact=True).click()
   page.locator('[data-curso="portugues"]').click()
   page.wait_for_url('**/portugues/?faixa='+faixa)
   assert page.locator('#nCurso').input_value()=='portugues-'+faixa
  page.locator('#nNome').fill('Português fictício')
  page.locator('#fNovo button[type=submit]').click()
  assert page.locator('.unit:not(.soon)').count()==1
  assert page.locator('[data-l]').count()==4
  page.locator('[data-l="pa1.1"]').click()
  page.locator('[data-a="quiz"]').click()
  for ans in ['sem sujeito','simples','verbo-nominal','atenta','inexistente','indeterminado','verbal','Verdadeiro','composto','predicativo do objeto']:
   page.get_by_role('button',name=ans,exact=True).click()
   page.locator('[data-a="verificar"]').click()
   assert page.get_by_text('Isso aí!',exact=True).is_visible()
   page.locator('[data-a="seguir"]').click()
  assert page.get_by_text('Lição completa!',exact=True).is_visible()
  page.locator('[data-a="fim"]').click()
  page.reload(wait_until='domcontentloaded')
  assert page.locator('[data-l="pa1.2"]').is_enabled()
  port=page.evaluate("()=>Object.values(JSON.parse(localStorage.getItem('portugues.perfis')))[0]")
  page.goto(url+'/academia/portugues/?faixa=16-18',wait_until='domcontentloaded')
  page.locator('[data-a="perfis"]').click()
  page.locator('[data-a="novoPerfil"]').click()
  page.locator('#pinIn').fill('2468')
  page.locator('#fPin button:not([type=button])').click()
  assert page.locator('#pCurso').input_value()=='portugues-16-18'
  page.locator('#pNome').fill('Português EM fictício')
  page.locator('#fP button:not([type=button])').click()
  page.locator('[data-l="ps1.1"]').click()
  page.locator('[data-a="quiz"]').click()
  for ans in ['Havia indícios.','Existiam razões.','objeto indireto','pronome relativo','Assisti ao debate.','agente da passiva','expressão concessiva','Verdadeiro','Alguns alunos faltaram.','Foram aceitas as propostas.']:
   page.get_by_role('button',name=ans,exact=True).click()
   page.locator('[data-a="verificar"]').click()
   assert page.get_by_text('Isso aí!',exact=True).is_visible()
   page.locator('[data-a="seguir"]').click()
  assert page.get_by_text('Lição completa!',exact=True).is_visible()
  page.locator('[data-a="fim"]').click()
  page.reload(wait_until='domcontentloaded')
  if page.locator('[data-l="ps1.2"]').count()==0:page.get_by_role('button',name='Português EM fictício',exact=False).click()
  assert page.locator('[data-l="ps1.2"]').is_enabled()
  port_after=page.evaluate("(id)=>JSON.parse(localStorage.getItem('portugues.perfis'))[id]",port['id'])
  assert port_after['licoes']==port['licoes'] and port_after['xp']==port['xp']
  assert page.evaluate("()=>localStorage.getItem('classica_hist')")==history
  print(width,'Português: quatro idades, duas provas 10/10, histórico novo e antigo separado offline',flush=True)
  # Metrologia: regressão de faixa anterior, depois home 16–18 e exercícios numéricos.
  page.goto(url+'/academia/metrologia/?faixa=9-12',wait_until='domcontentloaded')
  assert page.locator('#nCurso').input_value()=='metrologia-9-12'
  page.locator('#nNome').fill('Metro base fictício')
  page.locator('#fNovo button[type=submit]').click()
  page.locator('[data-l="j1.1"]').click()
  page.locator('[data-a="quiz"]').click()
  for ans in ['Comparar com um padrão','Cada pessoa tem um palmo de tamanho diferente','O metro','Falso','3 kg','Segundo','Verdadeiro','Milímetros','m','O palmo não é um padrão confiável']:
   page.get_by_role('button',name=ans,exact=True).click()
   page.locator('[data-a="verificar"]').click()
   assert page.get_by_text('Isso aí!',exact=True).is_visible()
   page.locator('[data-a="seguir"]').click()
  assert page.get_by_text('Lição completa!',exact=True).is_visible()
  page.locator('[data-a="fim"]').click()
  metro_old=page.evaluate("()=>Object.values(JSON.parse(localStorage.getItem('metrologia.perfis')))[0]")
  page.goto(url+'/academia/',wait_until='domcontentloaded')
  page.locator('#homeIdadeChips button.trocar').click()
  page.locator('#homeIdadeChips').get_by_role('button',name='17',exact=True).click()
  page.locator('[data-curso="metrologia"]').click()
  page.wait_for_url('**/metrologia/?faixa=16-18')
  page.locator('[data-a="perfis"]').click()
  page.locator('[data-a="novoPerfil"]').click()
  page.locator('#pinIn').fill('2468')
  page.locator('#fPin button:not([type=button])').click()
  assert page.locator('#pCurso').input_value()=='metrologia-16-18'
  assert not page.locator('#pCurso option[value="metrologia-16-18"]').is_disabled()
  page.locator('#pNome').fill('Metro EM fictício')
  page.locator('#fP button:not([type=button])').click()
  assert page.locator('.unit:not(.soon)').count()==4
  assert page.locator('[data-l]').count()==16
  assert not page.locator('[data-l="s1.2"]').is_enabled()
  page.locator('[data-l="s1.1"]').click()
  page.locator('[data-a="quiz"]').click()
  for ans in ['planeza','circularidade','0,05','0.05','empenada','Falso','80','método de medição adequado','Verdadeiro','fora do limite']:
   if page.locator('#numIn').count():page.locator('#numIn').fill(ans)
   else:page.get_by_role('button',name=ans,exact=True).click()
   page.locator('[data-a="verificar"]').click()
   assert page.get_by_text('Isso aí!',exact=True).is_visible()
   page.locator('[data-a="seguir"]').click()
  assert page.get_by_text('Lição completa!',exact=True).is_visible()
  page.locator('[data-a="fim"]').click()
  page.reload(wait_until='domcontentloaded')
  if page.locator('[data-l="s1.2"]').count()==0:page.get_by_role('button',name='Metro EM fictício',exact=False).click()
  assert page.locator('[data-l="s1.2"]').is_enabled()
  page.locator('[data-v="pai"]').click()
  page.locator('[data-a="abrirPai"]').click()
  page.locator('#pinIn').fill('2468')
  page.locator('#fPin button:not([type=button])').click()
  assert page.get_by_role('link',name='VIM 2012 — Inmetro',exact=True).get_attribute('href').endswith('vim_2012.pdf')
  page.locator('#cLib').check()
  page.locator('[data-a="fecharPai"]').click()
  page.locator('[data-l="s3.3"]').click()
  page.locator('[data-a="quiz"]').click()
  for ans in ['0,05','0,06','0,02','conceitos diferentes','aceitar no modelo','inconclusivo','20,05','Falso','inteiramente fora','Verdadeiro']:
   if page.locator('#numIn').count():page.locator('#numIn').fill(ans)
   else:page.get_by_role('button',name=ans,exact=True).click()
   page.locator('[data-a="verificar"]').click()
   assert page.get_by_text('Isso aí!',exact=True).is_visible()
   page.locator('[data-a="seguir"]').click()
  assert page.get_by_text('Lição completa!',exact=True).is_visible()
  page.locator('[data-a="fim"]').click()
  metro_new=page.evaluate("()=>Object.values(JSON.parse(localStorage.getItem('metrologia.perfis'))).find(p=>p.curso==='metrologia-16-18')")
  metro_after=page.evaluate("(id)=>JSON.parse(localStorage.getItem('metrologia.perfis'))[id]",metro_old['id'])
  assert metro_new['licoes']['s1.1']['aprovado'] and metro_new['licoes']['s3.3']['aprovado']
  assert metro_after['licoes']==metro_old['licoes'] and metro_after['xp']==metro_old['xp']
  print(width,'Metrologia: base 9–12 e nova faixa 16–18, três provas 10/10, progresso separado offline',flush=True)
  # Desenho: faixa antiga, nova faixa pela home, figuras SVG e cálculos.
  page.goto(url+'/academia/desenho/?faixa=9-12',wait_until='domcontentloaded')
  assert page.locator('#nCurso').input_value()=='desenho-9-12'
  page.locator('#nNome').fill('Desenho base fictício')
  page.locator('#fNovo button[type=submit]').click()
  page.locator('[data-l="j1.1"]').click()
  page.locator('[data-a="quiz"]').click()
  for ans in ['Passar a forma e as medidas exatas de uma peça','ABNT','Verdadeiro','Segue regras e tem medidas','Marceneiro, mecânico, eletricista e engenheiro','Verdadeiro','Um tipo de desenho técnico','De cima, como se cortada na altura das janelas','Verdadeiro','Para qualquer pessoa ler o desenho do mesmo jeito']:
   page.get_by_role('button',name=ans,exact=True).click()
   page.locator('[data-a="verificar"]').click()
   assert page.get_by_text('Isso aí!',exact=True).is_visible()
   page.locator('[data-a="seguir"]').click()
  assert page.get_by_text('Lição completa!',exact=True).is_visible()
  page.locator('[data-a="fim"]').click()
  draw_old=page.evaluate("()=>Object.values(JSON.parse(localStorage.getItem('desenho.perfis')))[0]")
  page.goto(url+'/academia/',wait_until='domcontentloaded')
  page.locator('#homeIdadeChips button.trocar').click()
  page.locator('#homeIdadeChips').get_by_role('button',name='18',exact=True).click()
  page.locator('[data-curso="desenho"]').click()
  page.wait_for_url('**/desenho/?faixa=16-18')
  page.locator('[data-a="perfis"]').click()
  page.locator('[data-a="novoPerfil"]').click()
  page.locator('#pinIn').fill('2468')
  page.locator('#fPin button:not([type=button])').click()
  assert page.locator('#pCurso').input_value()=='desenho-16-18'
  assert not page.locator('#pCurso option[value="desenho-16-18"]').is_disabled()
  page.locator('#pNome').fill('Desenho EM fictício')
  page.locator('#fP button:not([type=button])').click()
  assert page.locator('.unit:not(.soon)').count()==4
  assert page.locator('[data-l]').count()==16
  assert not page.locator('[data-l="s1.2"]').is_enabled()
  page.locator('[data-l="s1.1"]').click()
  fig=page.locator('svg[role="img"][aria-label^="Primeiro diedro didático"]')
  assert fig.is_visible() and fig.bounding_box()['width']<=width
  assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 2")
  page.locator('[data-a="quiz"]').click()
  for ans in ['conjunto','detalhe','abaixo da frontal','à esquerda da frontal','30','12,5','método de projeção','Verdadeiro','frontal','Falso']:
   if page.locator('#numIn').count():page.locator('#numIn').fill(ans)
   else:page.get_by_role('button',name=ans,exact=True).click()
   page.locator('[data-a="verificar"]').click()
   assert page.get_by_text('Isso aí!',exact=True).is_visible()
   page.locator('[data-a="seguir"]').click()
  assert page.get_by_text('Lição completa!',exact=True).is_visible()
  page.locator('[data-a="fim"]').click()
  page.reload(wait_until='domcontentloaded')
  if page.locator('[data-l="s1.2"]').count()==0:page.get_by_role('button',name='Desenho EM fictício',exact=False).click()
  assert page.locator('[data-l="s1.2"]').is_enabled()
  page.locator('[data-v="pai"]').click()
  page.locator('[data-a="abrirPai"]').click()
  page.locator('#pinIn').fill('2468')
  page.locator('#fPin button:not([type=button])').click()
  assert page.get_by_role('link',name='FreeCAD — documentação oficial',exact=True).get_attribute('href')=='https://www.freecad.org/docs/'
  page.locator('#cLib').check()
  page.locator('[data-a="fecharPai"]').click()
  page.locator('[data-l="s2.1"]').click()
  assert page.locator('svg[role="img"][aria-label^="Faixa fictícia"]').is_visible()
  page.locator('[data-a="quiz"]').click()
  for ans in ['20,20','19,90','0,30','49,85','0.30','20 mm','Falso','20,21 mm','0,06','cota e escala']:
   if page.locator('#numIn').count():page.locator('#numIn').fill(ans)
   else:page.get_by_role('button',name=ans,exact=True).click()
   page.locator('[data-a="verificar"]').click()
   assert page.get_by_text('Isso aí!',exact=True).is_visible()
   page.locator('[data-a="seguir"]').click()
  assert page.get_by_text('Lição completa!',exact=True).is_visible()
  page.locator('[data-a="fim"]').click()
  for lesson,label in [('s3.3','Mapa conceitual'),('s4.1','Esboço bidimensional')]:
   page.locator('[data-l="'+lesson+'"]').click()
   f=page.locator('svg[role="img"][aria-label^="'+label+'"]')
   assert f.is_visible() and f.bounding_box()['width']<=width
   page.locator('[data-a="sair"]').click()
  draw_new=page.evaluate("()=>Object.values(JSON.parse(localStorage.getItem('desenho.perfis'))).find(p=>p.curso==='desenho-16-18')")
  draw_after=page.evaluate("(id)=>JSON.parse(localStorage.getItem('desenho.perfis'))[id]",draw_old['id'])
  assert draw_new['licoes']['s1.1']['aprovado'] and draw_new['licoes']['s2.1']['aprovado']
  assert draw_after['licoes']==draw_old['licoes'] and draw_after['xp']==draw_old['xp']
  print(width,'Desenho técnico: três provas 10/10, quatro figuras acessíveis, fontes, duas faixas/progresso separado offline',flush=True)
  # Ciências: home por idade, duas faixas, ciência/fe e histórico legado.
  page.goto(url+'/academia/',wait_until='domcontentloaded')
  page.evaluate("()=>{const h=JSON.parse(localStorage.getItem('classica_hist')||'[]');h.push({data:'27/12/2026',mat:'Ciências',acertos:8,total:10,nota:'8,0',vEstadoAtual:1});localStorage.setItem('classica_hist',JSON.stringify(h))}")
  science_history=page.evaluate("()=>localStorage.getItem('classica_hist')")
  for age,faixa in [(7,'6-8'),(11,'9-12'),(17,'16-18'),(14,'13-15')]:
   page.goto(url+'/academia/',wait_until='domcontentloaded')
   if page.locator('#homeIdadeChips button.trocar').count():page.locator('#homeIdadeChips button.trocar').click()
   page.locator('#homeIdadeChips').get_by_role('button',name=str(age),exact=True).click()
   page.locator('[data-curso="ciencias"]').click()
   page.wait_for_url('**/ciencias/?faixa='+faixa)
   assert page.locator('#nCurso').input_value()=='ciencias-'+faixa
  page.locator('#nNome').fill('Ciências fictício')
  page.locator('#fNovo button[type=submit]').click()
  assert page.locator('.unit:not(.soon)').count()==1
  assert page.locator('[data-l]').count()==4
  page.locator('[data-l="ca1.1"]').click()
  page.locator('[data-a="quiz"]').click()
  for ans in ['elemento químico','2','física','rearranjo de átomos','20','25','Verdadeiro','ar atmosférico','não necessariamente','Verdadeiro']:
   if page.locator('#numIn').count():page.locator('#numIn').fill(ans)
   else:page.get_by_role('button',name=ans,exact=True).click()
   page.locator('[data-a="verificar"]').click()
   assert page.get_by_text('Isso aí!',exact=True).is_visible()
   page.locator('[data-a="seguir"]').click()
  assert page.get_by_text('Lição completa!',exact=True).is_visible()
  page.locator('[data-a="fim"]').click()
  page.reload(wait_until='domcontentloaded')
  assert page.locator('[data-l="ca1.2"]').is_enabled()
  sci_old=page.evaluate("()=>Object.values(JSON.parse(localStorage.getItem('ciencias.perfis')))[0]")
  page.goto(url+'/academia/ciencias/?faixa=16-18',wait_until='domcontentloaded')
  page.locator('[data-a="perfis"]').click()
  page.locator('[data-a="novoPerfil"]').click()
  page.locator('#pinIn').fill('2468')
  page.locator('#fPin button:not([type=button])').click()
  assert page.locator('#pCurso').input_value()=='ciencias-16-18'
  page.locator('#pNome').fill('Ciências EM fictício')
  page.locator('#fP button:not([type=button])').click()
  page.locator('[data-l="cs1.1"]').click()
  page.locator('[data-a="quiz"]').click()
  for ans in ['proposição testável','reprodutibilidade','avaliar o efeito estudado','Falso','10','4','registrar e revisar','explicação baseada em evidências','não','Verdadeiro']:
   if page.locator('#numIn').count():page.locator('#numIn').fill(ans)
   else:page.get_by_role('button',name=ans,exact=True).click()
   page.locator('[data-a="verificar"]').click()
   assert page.get_by_text('Isso aí!',exact=True).is_visible()
   page.locator('[data-a="seguir"]').click()
  assert page.get_by_text('Lição completa!',exact=True).is_visible()
  page.locator('[data-a="fim"]').click()
  page.reload(wait_until='domcontentloaded')
  if page.locator('[data-l="cs1.2"]').count()==0:page.get_by_role('button',name='Ciências EM fictício',exact=False).click()
  assert page.locator('[data-l="cs1.2"]').is_enabled()
  page.locator('[data-v="pai"]').click()
  page.locator('[data-a="abrirPai"]').click()
  page.locator('#pinIn').fill('2468')
  page.locator('#fPin button:not([type=button])').click()
  assert page.get_by_role('link',name='Catecismo §159 — fé e ciência',exact=True).get_attribute('href').startswith('https://www.vatican.va/')
  page.locator('#cLib').check()
  page.locator('[data-a="fecharPai"]').click()
  page.locator('[data-l="cs1.4"]').click()
  page.locator('[data-a="quiz"]').click()
  for ans in ['Como varia a temperatura medida?','Por que existe algo?','Revelação e razão','investigação rigorosa e honesta','Falso','enriquecer nosso conhecimento','evidências e método','Falso','conhecimento e prudência','declarar o domínio e os limites']:
   page.get_by_role('button',name=ans,exact=True).click()
   page.locator('[data-a="verificar"]').click()
   assert page.get_by_text('Isso aí!',exact=True).is_visible()
   page.locator('[data-a="seguir"]').click()
  assert page.get_by_text('Lição completa!',exact=True).is_visible()
  page.locator('[data-a="fim"]').click()
  sci_new=page.evaluate("()=>Object.values(JSON.parse(localStorage.getItem('ciencias.perfis'))).find(p=>p.curso==='ciencias-16-18')")
  sci_after=page.evaluate("(id)=>JSON.parse(localStorage.getItem('ciencias.perfis'))[id]",sci_old['id'])
  assert sci_new['licoes']['cs1.1']['aprovado'] and sci_new['licoes']['cs1.4']['aprovado']
  assert sci_after['licoes']==sci_old['licoes'] and sci_after['xp']==sci_old['xp']
  assert page.evaluate("()=>localStorage.getItem('classica_hist')")==science_history
  print(width,'Ciências: quatro idades, três provas 10/10, fontes, fé e ciência, histórico separado offline',flush=True)
  # História: todas idades, duas faixas, crítica/cronologia e fé.
  page.goto(url+'/academia/',wait_until='domcontentloaded')
  page.evaluate("()=>{const h=JSON.parse(localStorage.getItem('classica_hist')||'[]');h.push({data:'27/12/2026',mat:'História',acertos:6,total:10,nota:'6,0',vEstadoAtual:1});localStorage.setItem('classica_hist',JSON.stringify(h))}")
  hist_legacy=page.evaluate("()=>localStorage.getItem('classica_hist')")
  for age,faixa in [(7,'6-8'),(11,'9-12'),(17,'16-18'),(14,'13-15')]:
   page.goto(url+'/academia/',wait_until='domcontentloaded')
   if page.locator('#homeIdadeChips button.trocar').count():page.locator('#homeIdadeChips button.trocar').click()
   page.locator('#homeIdadeChips').get_by_role('button',name=str(age),exact=True).click()
   page.locator('[data-curso="historia"]').click()
   page.wait_for_url('**/historia/?faixa='+faixa)
   assert page.locator('#nCurso').input_value()=='historia-'+faixa
  page.locator('#nNome').fill('História fictício')
  page.locator('#fNovo button[type=submit]').click()
  assert page.locator('.unit:not(.soon)').count()==1
  assert page.locator('[data-l]').count()==4
  page.locator('[data-l="ha1.1"]').click()
  page.locator('[data-a="quiz"]').click()
  for ans in ['sim, diversos povos indígenas','a de Pedro Álvares Cabral','Pero Vaz de Caminha','portuguesa do escrivão','tradições orais e relatos indígenas','Verdadeiro','diversidade de línguas e culturas','ocupação e materiais','identificar autor e finalidade','Verdadeiro']:
   page.get_by_role('button',name=ans,exact=True).click()
   page.locator('[data-a="verificar"]').click()
   assert page.get_by_text('Isso aí!',exact=True).is_visible()
   page.locator('[data-a="seguir"]').click()
  assert page.get_by_text('Lição completa!',exact=True).is_visible()
  page.locator('[data-a="fim"]').click()
  page.reload(wait_until='domcontentloaded')
  assert page.locator('[data-l="ha1.2"]').is_enabled()
  h_old=page.evaluate("()=>Object.values(JSON.parse(localStorage.getItem('historia.perfis')))[0]")
  page.goto(url+'/academia/historia/?faixa=16-18',wait_until='domcontentloaded')
  page.locator('[data-a="perfis"]').click()
  page.locator('[data-a="novoPerfil"]').click()
  page.locator('#pinIn').fill('2468')
  page.locator('#fPin button:not([type=button])').click()
  assert page.locator('#pCurso').input_value()=='historia-16-18'
  page.locator('#pNome').fill('História EM fictício')
  page.locator('#fP button:not([type=button])').click()
  page.locator('[data-l="hs1.1"]').click()
  page.locator('[data-a="quiz"]').click()
  for ans in ['manuscrito da lei de 1888','artigo historiográfico posterior','autor, data e finalidade','Falso','o ato legal documentado','declarar limite','comparar fontes independentes','fonte contextualizada','Verdadeiro','evidências e argumentação']:
   page.get_by_role('button',name=ans,exact=True).click()
   page.locator('[data-a="verificar"]').click()
   assert page.get_by_text('Isso aí!',exact=True).is_visible()
   page.locator('[data-a="seguir"]').click()
  assert page.get_by_text('Lição completa!',exact=True).is_visible()
  page.locator('[data-a="fim"]').click()
  page.reload(wait_until='domcontentloaded')
  if page.locator('[data-l="hs1.2"]').count()==0:page.get_by_role('button',name='História EM fictício',exact=False).click()
  assert page.locator('[data-l="hs1.2"]').is_enabled()
  page.locator('[data-l="hs1.2"]').click()
  page.locator('[data-a="quiz"]').click()
  for ans in ['1824','Constituição de 1891','católica','separação Estado-Igreja','liberdade de consciência e crença','67','97','Falso','acervo oficial do Senado','distinguir doutrina e norma estatal']:
   if page.locator('#numIn').count():page.locator('#numIn').fill(ans)
   else:page.get_by_role('button',name=ans,exact=True).click()
   page.locator('[data-a="verificar"]').click()
   assert page.get_by_text('Isso aí!',exact=True).is_visible()
   page.locator('[data-a="seguir"]').click()
  assert page.get_by_text('Lição completa!',exact=True).is_visible()
  page.locator('[data-a="fim"]').click()
  page.locator('[data-v="pai"]').click()
  page.locator('[data-a="abrirPai"]').click()
  page.locator('#pinIn').fill('2468')
  page.locator('#fPin button:not([type=button])').click()
  assert page.get_by_role('link',name='Vaticano — Niceia 325 e Constantinopla 381',exact=True).get_attribute('href').startswith('https://www.vatican.va/')
  assert page.get_by_role('link',name='Planalto — Lei Áurea de 1888',exact=True).get_attribute('href').endswith('lim3353.htm')
  page.locator('#cLib').check()
  page.locator('[data-a="fecharPai"]').click()
  page.locator('[data-l="hs1.4"]').click()
  page.locator('[data-a="quiz"]').click()
  for ans in ['Niceia ocorreu em 325.','Jesus é verdadeiro Deus e verdadeiro homem.','interpretação eclesial contemporânea','Library of Congress','381','Verdadeiro','contexto e finalidade','investigar a divergência','fato e juízo ético','Verdadeiro']:
   page.get_by_role('button',name=ans,exact=True).click()
   page.locator('[data-a="verificar"]').click()
   assert page.get_by_text('Isso aí!',exact=True).is_visible()
   page.locator('[data-a="seguir"]').click()
  assert page.get_by_text('Lição completa!',exact=True).is_visible()
  page.locator('[data-a="fim"]').click()
  h_new=page.evaluate("()=>Object.values(JSON.parse(localStorage.getItem('historia.perfis'))).find(p=>p.curso==='historia-16-18')")
  h_after=page.evaluate("(id)=>JSON.parse(localStorage.getItem('historia.perfis'))[id]",h_old['id'])
  assert h_new['licoes']['hs1.1']['aprovado'] and h_new['licoes']['hs1.2']['aprovado'] and h_new['licoes']['hs1.4']['aprovado']
  assert h_after['licoes']==h_old['licoes'] and h_after['xp']==h_old['xp']
  assert page.evaluate("()=>localStorage.getItem('classica_hist')")==hist_legacy
  print(width,'História: quatro idades, quatro provas 10/10, fontes, cronologia e fé, legado e perfis separados offline',flush=True)
  # Geografia: quatro idades, duas faixas, cartografia e indicadores.
  page.goto(url+'/academia/',wait_until='domcontentloaded')
  page.evaluate("()=>{const h=JSON.parse(localStorage.getItem('classica_hist')||'[]');h.push({data:'27/12/2026',mat:'Geografia',acertos:6,total:10,nota:'6,0',vEstadoAtual:1});localStorage.setItem('classica_hist',JSON.stringify(h))}")
  geo_legacy=page.evaluate("()=>localStorage.getItem('classica_hist')")
  for age,faixa in [(7,'6-8'),(11,'9-12'),(17,'16-18'),(14,'13-15')]:
   page.goto(url+'/academia/',wait_until='domcontentloaded')
   if page.locator('#homeIdadeChips button.trocar').count():page.locator('#homeIdadeChips button.trocar').click()
   page.locator('#homeIdadeChips').get_by_role('button',name=str(age),exact=True).click()
   page.locator('[data-curso="geografia"]').click()
   page.wait_for_url('**/geografia/?faixa='+faixa)
   assert page.locator('#nCurso').input_value()=='geografia-'+faixa
  page.locator('#nNome').fill('Geografia fictício')
  page.locator('#fNovo button[type=submit]').click()
  assert page.locator('.unit:not(.soon)').count()==1
  assert page.locator('[data-l]').count()==4
  page.locator('[data-l="ga1.1"]').click()
  page.locator('[data-a="quiz"]').click()
  for ans in ['Linha do Equador', 'Greenwich', 'sul', 'oeste de Greenwich', '0°', '90°', 'Verdadeiro', '10', 'coordenadas geográficas', 'Falso']:
   if page.locator('#numIn').count():page.locator('#numIn').fill(ans)
   else:page.get_by_role('button',name=ans,exact=True).click()
   page.locator('[data-a="verificar"]').click()
   assert page.get_by_text('Isso aí!',exact=True).is_visible()
   page.locator('[data-a="seguir"]').click()
  assert page.get_by_text('Lição completa!',exact=True).is_visible()
  page.locator('[data-a="fim"]').click()
  page.reload(wait_until='domcontentloaded')
  assert page.locator('[data-l="ga1.2"]').is_enabled()
  g_old=page.evaluate("()=>Object.values(JSON.parse(localStorage.getItem('geografia.perfis')))[0]")
  page.goto(url+'/academia/geografia/?faixa=16-18',wait_until='domcontentloaded')
  page.locator('[data-a="perfis"]').click()
  page.locator('[data-a="novoPerfil"]').click()
  page.locator('#pinIn').fill('2468')
  page.locator('#fPin button:not([type=button])').click()
  assert page.locator('#pCurso').input_value()=='geografia-16-18'
  page.locator('#pNome').fill('Geografia EM fictício')
  page.locator('#fP button:not([type=button])').click()
  page.locator('[data-l="gs1.1"]').click()
  page.locator('[data-a="quiz"]').click()
  for ans in ['2,5', '20', '3', 'equivalente', 'ângulos locais', 'Falso', 'legenda e fonte', '1:10.000', 'hab/km²', 'Verdadeiro']:
   if page.locator('#numIn').count():page.locator('#numIn').fill(ans)
   else:page.get_by_role('button',name=ans,exact=True).click()
   page.locator('[data-a="verificar"]').click()
   assert page.get_by_text('Isso aí!',exact=True).is_visible()
   page.locator('[data-a="seguir"]').click()
  assert page.get_by_text('Lição completa!',exact=True).is_visible()
  page.locator('[data-a="fim"]').click()
  page.reload(wait_until='domcontentloaded')
  if page.locator('[data-l="gs1.2"]').count()==0:page.get_by_role('button',name='Geografia EM fictício',exact=False).click()
  assert page.locator('[data-l="gs1.2"]').is_enabled()
  page.locator('[data-l="gs1.2"]').click()
  diagram=page.locator('svg[role="img"][aria-label^="Mapa temático fictício"]')
  assert diagram.is_visible() and diagram.bounding_box()['width']<=width
  page.locator('[data-a="quiz"]').click()
  for ans in ['150', '80', '15', 'fontes metodologicamente distintas', 'ausente, não zero', 'Verdadeiro', '14000', 'ano e método', '10', 'Falso']:
   if page.locator('#numIn').count():page.locator('#numIn').fill(ans)
   else:page.get_by_role('button',name=ans,exact=True).click()
   page.locator('[data-a="verificar"]').click()
   assert page.get_by_text('Isso aí!',exact=True).is_visible()
   page.locator('[data-a="seguir"]').click()
  assert page.get_by_text('Lição completa!',exact=True).is_visible()
  page.locator('[data-a="fim"]').click()
  page.locator('[data-v="pai"]').click()
  page.locator('[data-a="abrirPai"]').click()
  page.locator('#pinIn').fill('2468')
  page.locator('#fPin button:not([type=button])').click()
  assert page.get_by_role('link',name='IBGE — Noções Básicas de Cartografia',exact=True).get_attribute('href').startswith('https://biblioteca.ibge.gov.br/')
  assert page.get_by_role('link',name='ANA — regiões hidrográficas do Brasil',exact=True).get_attribute('href').startswith('https://www.gov.br/ana/')
  page.locator('#cLib').check()
  page.locator('[data-a="fecharPai"]').click()
  g_new=page.evaluate("()=>Object.values(JSON.parse(localStorage.getItem('geografia.perfis'))).find(p=>p.curso==='geografia-16-18')")
  g_after=page.evaluate("(id)=>JSON.parse(localStorage.getItem('geografia.perfis'))[id]",g_old['id'])
  assert g_new['licoes']['gs1.1']['aprovado'] and g_new['licoes']['gs1.2']['aprovado']
  assert g_after['licoes']==g_old['licoes'] and g_after['xp']==g_old['xp']
  assert page.evaluate("()=>localStorage.getItem('classica_hist')")==geo_legacy
  print(width,'Geografia: quatro idades, três provas 10/10, fontes, cartografia e indicadores, legado e perfis separados offline',flush=True)
  ctx.close()
 browser.close()
