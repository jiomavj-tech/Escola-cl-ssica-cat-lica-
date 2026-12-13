#!/usr/bin/env python3
"""Adapta o app Faísca (artifact do Claude) para o site.

Rode sobre o index.html copiado do artifact e depois gere o latim:
    python3 scripts/adaptar-eletrica.py eletrica/index.html && node scripts/gerar-latim.mjs

Troca a voz, o aviso de salvamento e os links privados; põe a cópia de
segurança, o botão "← Início" e o voltar do Android. Só funciona sobre o
arquivo original do artifact (não rode duas vezes no mesmo arquivo)."""
import sys,re
f=sys.argv[1]; s=open(f,encoding="utf-8").read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
s=re.sub(r'<meta name="claude:search"[^>]*>\n','',s,count=1)
rep('<title>Faísca: curso de elétrica</title>','<title>Faísca: curso de elétrica · Academia Clássica Católica</title>\n<meta name="theme-color" content="#ff7a00">\n<link rel="icon" href="../icon-192.png">')
# voz: Claude quando houver, senão a voz do aparelho
old=s[s.index('async function falar(txt,btn){'):]
old=old[:old.index('\n')]
rep(old,'''function vozAparelho(){const vs=window.speechSynthesis?.getVoices?.()||[];return vs.find(v=>/^pt[-_]BR/i.test(v.lang))||vs.find(v=>/^pt/i.test(v.lang))||null}
window.speechSynthesis?.getVoices?.();
async function falar(txt,btn){
  if(window.claude?.use){try{tts=tts||await claude.use("tts");if(tts){await tts.speak(txt,{language:"pt-BR"});return}}catch(e){if(e?.code==="not_granted"){btn.hidden=true;return}}}
  const ss=window.speechSynthesis;if(!ss||!window.SpeechSynthesisUtterance){btn.hidden=true;return}
  ss.cancel();const u=new SpeechSynthesisUtterance(txt);u.lang="pt-BR";const v=vozAparelho();if(v)u.voice=v;u.rate=.95;ss.speak(u)}''')
# aviso de salvamento + volta para a Academia
old=s[s.index('function syncMsg(){'):]
old=old[:old.index('\n')]
rep(old,'''function syncMsg(){const el=document.getElementById("sync");if(!el)return;const t=store.modo==="conta"?"Progresso salvo na sua conta: abre igual no celular e no tablet.":store.modo==="cheio"?"O armazenamento encheu. O progresso fica só neste aparelho.":"O progresso fica salvo só neste aparelho. Na Área do pai, use \\u201cSalvar cópia\\u201d de vez em quando para não perder.";el.innerHTML=esc(t)+'<br><a href="../" style="color:inherit;font-weight:700">\\u2190 Academia Clássica Católica</a>'}''')
# cópia de segurança no lugar dos links para documentos privados
a=s.index('<div class="card"><h3>Documentos do curso</h3>'); b=s.index('</div>',s.index('</ul>',a))+6
s=s[:a]+'''<div class="card"><h3>Cópia de segurança</h3><p class="note">O progresso de todos os alunos fica guardado só neste aparelho. Se o navegador for limpo ou o celular for trocado, ele se perde. Salve uma cópia de vez em quando (por exemplo, uma vez por semana) e guarde o arquivo no Drive ou no WhatsApp. Para levar para outro aparelho, abra o curso lá e use Restaurar.</p>
  <div class="row"><button class="btn y" data-a="backup">Salvar cópia</button><button class="btn ghost" data-a="restaurar">Restaurar cópia</button></div><input type="file" id="fRestaura" accept=".json,application/json" hidden></div>'''+s[b:]
rep('''    case "fechaDlg":fechaDlg();break;''','''    case "fechaDlg":fechaDlg();break;
    case "backup":salvarCopia();break;
    case "restaurar":document.getElementById("fRestaura")?.click();break;''')
rep('''document.addEventListener("change",e=>{const p=P_();if(!p)return;''','''function salvarCopia(){const dados={app:"faisca",versao:1,salvo:new Date().toISOString(),ativo,perfis};
  const blob=new Blob([JSON.stringify(dados)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);
  a.download="faisca-copia-"+hoje()+".json";document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);toast("Cópia salva em Downloads")}
function restaurarCopia(arq){const r=new FileReader();r.onload=()=>{let d=null;try{d=JSON.parse(r.result)}catch(e){}
  if(!d||d.app!=="faisca"||!d.perfis||typeof d.perfis!=="object"){toast("Este arquivo não é uma cópia do Faísca");return}
  const ps=Object.values(d.perfis).filter(x=>x&&x.id&&x.nome);if(!ps.length){toast("A cópia não tem alunos");return}
  confirma(`Restaurar a cópia de ${new Date(d.salvo||Date.now()).toLocaleDateString("pt-BR")} com ${ps.length} aluno${ps.length>1?"s":""} (${ps.map(x=>x.nome).join(", ")})? Os alunos com o mesmo cadastro ficam com o progresso da cópia.`,()=>{
    ps.forEach(x=>{x.atualizado=Date.now();perfis[x.id]=x;salvar(x)});if(!perfis[ativo])ativo=ps[0].id;LS.set("faisca.ativo",ativo);render();toast("Cópia restaurada")})};r.readAsText(arq)}
document.addEventListener("change",e=>{if(e.target.id==="fRestaura"){const f=e.target.files?.[0];e.target.value="";if(f)restaurarCopia(f);return}});
document.addEventListener("change",e=>{const p=P_();if(!p)return;''')
rep('.bar{display:flex;align-items:center;gap:10px;justify-content:space-between}',
    '.bar{display:flex;align-items:center;gap:10px;justify-content:space-between}\n.voltar{display:inline-flex;align-items:center;gap:4px;min-height:44px;padding:0 14px 0 10px;border-radius:999px;background:rgba(255,255,255,.18);color:#fff;font-weight:800;text-decoration:none;flex:none}.voltar:hover{background:rgba(255,255,255,.28)}')
VOLTA='<a href="../" class="voltar" aria-label="Voltar ao início da Academia">← Início</a>'
rep('<header class="top"><div class="bar">\n  <button class="who"', '<header class="top"><div class="bar">\n  '+VOLTA+'<button class="who" style="margin-right:auto"')
n=s.count('<div class="top" style="padding-bottom:'); assert n==2
s=re.sub(r'(<div class="top" style="padding-bottom:\d+px">)', r'\1<div style="margin-bottom:10px">'+VOLTA+'</div>', s)
rep('/* ================= INÍCIO ================= */','''/* ================= VOLTAR DO CELULAR =================
   O botão voltar do Android fecha a janela, a lição ou a aba aberta;
   na trilha, volta para o menu da Academia. */
try{history.replaceState({fx:0},"");history.pushState({fx:1},"")}catch(e){}
addEventListener("popstate",()=>{let fez=true;
  if(document.getElementById("dlg"))fechaDlg();
  else if(player){player=null;drawPlayer();render()}
  else if(view!=="trilha"||paiAberto){paiAberto=false;view="trilha";render();window.scrollTo(0,0)}
  else fez=false;
  if(fez)history.pushState({fx:1},"");else history.back()});
/* ================= INÍCIO ================= */''')
open(f,"w",encoding="utf-8").write(s)
print("ok")
