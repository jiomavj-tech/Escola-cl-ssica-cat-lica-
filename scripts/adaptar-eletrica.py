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
rep(old,'''/* Voz: no Claude usa a voz do Claude; no site escolhe a voz mais natural do aparelho
   (Natural, Neural, Premium, Aprimorada, Google...). O pai pode trocar a voz e a velocidade. */
const VOZ_BOA=/natural|neural|online|premium|enhanced|aprimorad|melhorad|siri/i;
function notaVoz(v,lang){const l=(v.lang||"").replace("_","-").toLowerCase(),q=lang.toLowerCase();let n;
  if(l===q)n=100;else if(l.slice(0,2)===q.slice(0,2))n=50;else return -1;
  if(VOZ_BOA.test(v.name))n+=40;if(/google/i.test(v.name))n+=30;
  if(/francisca|thalita|luciana|antonio|felipe|fernanda|alice|camila|vitória|vitoria/i.test(v.name))n+=10;
  if(/eloquence|compact|espeak|maria|daniel/i.test(v.name))n-=10;return n}
function vozesLang(lang){const vs=window.speechSynthesis?.getVoices?.()||[];return vs.map(v=>[notaVoz(v,lang),v]).filter(x=>x[0]>=0).sort((a,b)=>b[0]-a[0]).map(x=>x[1])}
function melhorVoz(lang="pt-BR"){const vs=vozesLang(lang);if(lang==="pt-BR"){const n=LS.get("voz.nome");const e=n&&vs.find(v=>v.name===n);if(e)return e}return vs[0]||null}
function vozAparelho(){return melhorVoz("pt-BR")}
function opcoesVoz(){const vs=vozesLang("pt-BR");if(!vs.length)return '<option value="">Nenhuma voz em português neste aparelho</option>';const at=melhorVoz()?.name;
  return vs.map((v,i)=>`<option value="${esc(v.name)}" ${v.name===at?"selected":""}>${esc(v.name)}${i===0?" (recomendada)":""}</option>`).join("")}
function dicaVoz(){const u=navigator.userAgent;return /iPhone|iPad|Mac/i.test(u)?"No iPhone, a voz fica bem melhor baixando a Luciana Aprimorada: Ajustes > Acessibilidade > Conteúdo Falado > Vozes > Português (Brasil).":/Android/i.test(u)?"No Android, instale ou atualize os Serviços de fala do Google e escolha a voz em Configurações > Acessibilidade > Conversão de texto em voz.":"No computador, o navegador Edge tem vozes naturais (Francisca, Thalita, Antonio)."}
window.speechSynthesis?.getVoices?.();
window.speechSynthesis?.addEventListener?.("voiceschanged",()=>{if(typeof view!=="undefined"&&view==="pai"&&paiAberto&&!document.getElementById("dlg"))render()});
async function falar(txt,btn,lang="pt-BR"){
  if(window.claude?.use&&lang==="pt-BR"){try{tts=tts||await claude.use("tts");if(tts){await tts.speak(txt,{language:lang});return}}catch(e){if(e?.code==="not_granted"){btn.hidden=true;return}}}
  const ss=window.speechSynthesis;if(!ss||!window.SpeechSynthesisUtterance){btn.hidden=true;return}
  ss.cancel();const v=melhorVoz(lang);const u=new SpeechSynthesisUtterance(txt);u.lang=v?.lang||lang;if(v)u.voice=v;u.rate=(+LS.get("voz.vel")||1)*(lang==="pt-BR"?.95:.85);ss.speak(u)}''')
# aviso de salvamento + volta para a Academia
old=s[s.index('function syncMsg(){'):]
old=old[:old.index('\n')]
rep(old,'''function syncMsg(){const el=document.getElementById("sync");if(!el)return;const t=store.modo==="conta"?"Progresso salvo na sua conta: abre igual no celular e no tablet.":store.modo==="cheio"?"O armazenamento encheu. O progresso fica só neste aparelho.":"O progresso fica salvo só neste aparelho. Na Área do pai, use \\u201cSalvar cópia\\u201d de vez em quando para não perder.";el.innerHTML=esc(t)+'<br><a href="../" style="color:inherit;font-weight:700">\\u2190 Academia Clássica Católica</a>'}''')
# cópia de segurança no lugar dos links para documentos privados
a=s.index('<div class="card"><h3>Documentos do curso</h3>'); b=s.index('</div>',s.index('</ul>',a))+6
s=s[:a]+'''<div class="card"><h3>Cópia de segurança</h3><p class="note">O progresso de todos os alunos fica guardado só neste aparelho. Se o navegador for limpo ou o celular for trocado, ele se perde. Salve uma cópia de vez em quando (por exemplo, uma vez por semana) e guarde o arquivo no Drive ou no WhatsApp. Para levar para outro aparelho, abra o curso lá e use Restaurar.</p>
  <div class="row"><button class="btn y" data-a="backup">Salvar cópia</button><button class="btn ghost" data-a="restaurar">Restaurar cópia</button></div><input type="file" id="fRestaura" accept=".json,application/json" hidden></div>
<div class="card"><h3>Voz do app</h3><p class="note">O app escolhe sozinho a voz mais natural deste aparelho. Se quiser, troque aqui e toque em Testar.</p>
  <label for="selVoz"><b>Voz</b></label><select id="selVoz" class="wide" style="margin:6px 0 10px">${opcoesVoz()}</select>
  <label for="selVel"><b>Velocidade</b></label><select id="selVel" class="wide" style="margin:6px 0 12px">${[[.85,"Mais devagar"],[1,"Normal"],[1.15,"Mais rápida"]].map(([v,t])=>`<option value="${v}" ${(+LS.get("voz.vel")||1)===v?"selected":""}>${t}</option>`).join("")}</select>
  <button class="btn ghost" data-a="testarVoz">Testar voz</button><p class="note" style="margin-top:10px">${esc(dicaVoz())}</p></div>'''+s[b:]
rep('''    case "fechaDlg":fechaDlg();break;''','''    case "fechaDlg":fechaDlg();break;
    case "backup":salvarCopia();break;
    case "restaurar":document.getElementById("fRestaura")?.click();break;
    case "testarVoz":falar("Olá! Esta é a voz do curso.",b);break;''')
rep('''document.addEventListener("change",e=>{const p=P_();if(!p)return;''','''function salvarCopia(){const dados={app:"faisca",versao:1,salvo:new Date().toISOString(),ativo,perfis};
  const blob=new Blob([JSON.stringify(dados)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);
  a.download="faisca-copia-"+hoje()+".json";document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);toast("Cópia salva em Downloads")}
function restaurarCopia(arq){const r=new FileReader();r.onload=()=>{let d=null;try{d=JSON.parse(r.result)}catch(e){}
  if(!d||d.app!=="faisca"||!d.perfis||typeof d.perfis!=="object"){toast("Este arquivo não é uma cópia do Faísca");return}
  const ps=Object.values(d.perfis).filter(x=>x&&x.id&&x.nome);if(!ps.length){toast("A cópia não tem alunos");return}
  confirma(`Restaurar a cópia de ${new Date(d.salvo||Date.now()).toLocaleDateString("pt-BR")} com ${ps.length} aluno${ps.length>1?"s":""} (${ps.map(x=>x.nome).join(", ")})? Os alunos com o mesmo cadastro ficam com o progresso da cópia.`,()=>{
    ps.forEach(x=>{x.atualizado=Date.now();perfis[x.id]=x;salvar(x)});if(!perfis[ativo])ativo=ps[0].id;LS.set("faisca.ativo",ativo);render();toast("Cópia restaurada")})};r.readAsText(arq)}
document.addEventListener("change",e=>{if(e.target.id==="fRestaura"){const f=e.target.files?.[0];e.target.value="";if(f)restaurarCopia(f);return}
  if(e.target.id==="selVoz"){LS.set("voz.nome",e.target.value);falar("Esta é a nova voz.",e.target);return}
  if(e.target.id==="selVel"){LS.set("voz.vel",+e.target.value);falar("Esta é a nova velocidade.",e.target);return}});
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
