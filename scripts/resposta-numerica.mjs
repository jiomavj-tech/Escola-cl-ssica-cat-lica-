/** Avaliação numérica didática: entrada decimal pt-BR, unidade explícita e frações. */
const unidadeNorm = u => String(u??"").normalize("NFKC").replace(/\s+/g,"").replace(/μ/g,"µ").replace(/\^(?=[23])/g,"").toLowerCase();
const aliases = u => {
  const n=unidadeNorm(u);
  if(n==="r$"||n==="reais")return ["r$","real","reais"];
  if(n==="semunidade")return ["semunidade"];
  if(n==="ano"||n==="anos")return ["ano","anos"];
  if(n==="p.p.")return ["p.p.","pp"];
  return [n];
};
// Unidades reconhecidas quando o item legado não fornece metadado. Não inferir conversão.
const unidadesConhecidas=["cm","m","mm","km","µm","nm","kg","g","ml","l","h","min","s","°","°C","°C/h","m²","cm²","mm²","km²","m³","cm³","mm³","m/s","m/s²","km/h","kWh","N","J","t","reais","real","R$","%","caixas","un","ano","anos","p.p.","pp","hab/km²","hab","pessoas","por 100","viagens"];
function tiraUnidade(input,unit){
 const bruto=String(input??"");if(bruto.length>120)return null;
 let t=bruto.trim().normalize("NFKC").replace(/[−–]/g,"-").replace(/μ/g,"µ");
 const permitidas=(unit===undefined?unidadesConhecidas.flatMap(aliases):aliases(unit)).filter(Boolean).sort((a,b)=>b.length-a.length);
 // Reconhece prefixo monetário apenas nos itens cuja unidade o permite.
 if(/^r\$/i.test(t)){if(!permitidas.includes("r$"))return null;t=t.slice(2).trim();if(!t)return null;return t;}
 // Somente remove sufixo conhecido e permitido; nenhuma unidade incorreta é convertida.
 const tn=unidadeNorm(t);
 for(const k of permitidas){
  if(!tn.endsWith(k))continue;
  // Encontra o sufixo por fatia da string original; permite espaços entre número e unidade.
  for(let i=t.length-1;i>=1;i--){
   if(unidadeNorm(t.slice(i))===k&&/[0-9]$/.test(t.slice(0,i).trim()))return t.slice(0,i).trim();
  }
 }
 return t;
}
function valoresDecimal(raw){
 let t=String(raw??"").trim();if(!t)return [];
 // Agrupamento por espaço exige milhares completos, preserva espaço antes de expoente? Não.
 if(/\s/.test(t)){if(!/^[+-]?\d{1,3}(?:[ \u00a0\u202f]\d{3})+(?:[,.]\d+)?(?:e[+-]?\d+)?$/i.test(t))return [];t=t.replace(/\s/g,"");}
 const values=[];
 const add=s=>{if(/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?$/i.test(s)){const n=Number(s);if(Number.isFinite(n)&&!values.includes(n))values.push(n)}};
 if(t.includes(",")){
  if(/^[+-]?\d{1,3}(?:\.\d{3})+,\d+(?:e[+-]?\d+)?$/i.test(t))add(t.replace(/\./g,"").replace(",","."));
  else if(/^[+-]?\d*,\d+(?:e[+-]?\d+)?$/i.test(t))add(t.replace(",","."));
  return values;
 }
 add(t);
 // "1.200" pode ser mil e duzentos; ponto também é aceito como decimal.
 if(/^[+-]?[1-9]\d{0,2}(?:\.\d{3})+$/.test(t))add(t.replace(/\./g,""));
 return values;
}
function fracao(raw){const m=String(raw??"").trim().match(/^([+-]?\d+)\s*\/\s*([+-]?\d+)$/);if(!m)return null;const n=Number(m[1]),d=Number(m[2]);if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||d===0)return null;return {n,d,val:n/d};}
function numIgual(input,q){
 const a=tiraUnidade(input,q[4]);if(!a)return false;
 const expected=String(q[2]);const f=fracao(expected),x=fracao(a);
 if(f){
  if(!x)return false; // quando pede fração, resposta decimal não satisfaz apresentação do resultado.
  if(/simplifi/i.test(q[1]))return x.n===f.n&&x.d===f.d;
  return Math.abs(x.val-f.val)<1e-9;
 }
 // Quando pede resposta decimal, não aceitar fração; em outros casos, valor equivalente é válido.
 const out=valoresDecimal(expected);
 if(x&&!/em decimal|como decimal|forma decimal/i.test(q[1]))return out.some(n=>Math.abs(x.val-n)<1e-9);
 return valoresDecimal(a).some(v=>out.some(n=>Math.abs(v-n)<1e-9));
}
export {numIgual};
