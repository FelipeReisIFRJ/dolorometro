{
const DATA = /*DATA*/;
const UI = /*UI*/;
const LANGS = Object.keys(UI);
const CORD = {"CONHECIMENTO":"#2f8f3a","ATITUDES":"#9b2f63","CINESIOFOBIA":"#e07a10","CATASTROFISMO":"#d33a3a","ACEITAÇÃO":"#13897b","ANSIEDADE":"#2c6aa3"};
const CARDS = Object.fromEntries(DATA.map(c=>[c.id,c]));
const COR = i=>`hsl(${120-i*12} 72% ${i>6?46:40}%)`;
const $ = id=>document.getElementById(id);
const esc = s=>String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[m]);
let S, L = "pt";

/* ---------- idioma ---------- */
const t = (k,v={})=>String(UI[L][k] ?? UI.pt[k] ?? k).replace(/\{(\w+)\}/g,(_,x)=>v[x]??"");
const dom = k=>UI[L].dom[k];
const txt = c=>(c.t[L]||c.t.pt)[0];
const expl = c=>(c.t[L]||c.t.pt)[1];
function lerLingua(){
  try{const q=localStorage.getItem("dolo-lang");if(q&&UI[q])return q;}catch(e){}
  const nav=(navigator.language||"pt").slice(0,2).toLowerCase();
  return UI[nav]?nav:"pt";
}
function setLang(l){
  L = l; document.documentElement.lang = l==="pt"?"pt-BR":l;
  try{localStorage.setItem("dolo-lang",l);}catch(e){}
  if(S) S.lang = l;
  document.querySelectorAll("[data-i]").forEach(e=>e.textContent=t(e.dataset.i));
  document.querySelectorAll("[data-ip]").forEach(e=>e.placeholder=t(e.dataset.ip));
  $("lic-a").href = t("lic_url");
  document.querySelectorAll("#langs button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l===l));
  desenharDoms();
  if(temVoz) speechSynthesis.cancel();
  if(S) render();
}
$("langs").innerHTML = LANGS.map(l=>`<button type="button" data-l="${l}" lang="${l}" title="${esc(UI[l].nomeLingua)}" aria-label="${esc(UI[l].nomeLingua)}">${l.toUpperCase()}</button>`).join("");
$("langs").addEventListener("click",e=>{const b=e.target.closest("button");if(b)setLang(b.dataset.l);});

function novoEstado(){return {tela:"setup",cfg:null,deck:[],pos:0,nivel:8,hist:[],rev:false,lang:L};}

/* ---------- setup ---------- */
function desenharDoms(){
  const marc = new Set(domsSel());
  const primeira = !$("doms").children.length;
  $("doms").innerHTML = Object.keys(CORD).map(k=>{
    const n = DATA.filter(c=>c.dominio===k).length;
    return `<label class="opt"><input type="checkbox" value="${k}" id="d-${k.slice(0,3)}" ${primeira||marc.has(k)?"checked":""}><span class="dot" style="background:${CORD[k]}"></span><span>${esc(dom(k))}<small>${esc(t("n_cartas",{n}))}</small></span></label>`;
  }).join("");
  contar();
}
function domsSel(){return [...document.querySelectorAll("#doms input:checked")].map(i=>i.value);}
function contar(){
  const n = DATA.filter(c=>domsSel().includes(c.dominio)).length;
  $("ncartas").textContent = n ? t("n_partida",{n}) : t("nenhum");
  $("go").disabled = !n;
}
$("doms").addEventListener("change",contar);
$("todos").onclick = ()=>{document.querySelectorAll("#doms input").forEach(i=>i.checked=true);contar();};
$("inicio").oninput = e=>$("inicio-v").textContent=e.target.value;
document.querySelectorAll("[name=modo]").forEach(r=>r.onchange=()=>$("grupo-box").classList.toggle("hide",$("m-solo").checked));

$("go").onclick = ()=>{
  const cfg = {
    modo: $("m-solo").checked?"sozinho":"mediado",
    pers: $("p-oscar").checked?"oscar":"alice",
    doms: domsSel(),
    inicio: +$("inicio").value,
    jog: $("m-solo").checked?[]:$("jogadores").value.split(",").map(s=>s.trim()).filter(Boolean),
    voz: $("voz").checked
  };
  const deck = DATA.filter(c=>cfg.doms.includes(c.dominio)).map(c=>c.id);
  for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]];}
  S = {tela:"intro",cfg,deck,pos:0,nivel:cfg.inicio,hist:[],rev:false,lang:L};
  render();
  if(cfg.voz) falar($("intro-p").textContent);
};

/* ---------- voz ---------- */
const temVoz = "speechSynthesis" in window;
function falar(texto){
  if(!temVoz) return;
  try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(texto);u.lang=UI[L].voz;u.rate=.92;
    const pre=UI[L].voz.slice(0,2).toLowerCase();
    const vs=speechSynthesis.getVoices();
    const v=vs.find(v=>v.lang&&v.lang.toLowerCase().replace("_","-")===UI[L].voz.toLowerCase())||vs.find(v=>v.lang&&v.lang.toLowerCase().startsWith(pre));
    if(v)u.voice=v;speechSynthesis.speak(u);}catch(e){}
}
if(!temVoz){$("voz").closest("label").classList.add("hide");$("ouvir").classList.add("hide");$("intro-ouvir").classList.add("hide");}

/* ---------- rosto e escala ---------- */
function rosto(svg,n){
  const c = COR(n), k = (5-n)/5, my = 70, ctl = my + k*20;
  const sob = n>=7 ? `<path d="M30 34 L42 39 M70 34 L58 39" stroke="#1b1d21" stroke-width="5" stroke-linecap="round"/>` : "";
  svg.innerHTML = `<circle cx="50" cy="50" r="46" fill="${c}"/>${sob}<circle cx="36" cy="45" r="6" fill="#1b1d21"/><circle cx="64" cy="45" r="6" fill="#1b1d21"/><path d="M30 ${my} Q50 ${ctl} 70 ${my}" fill="none" stroke="#1b1d21" stroke-width="6" stroke-linecap="round"/>`;
}
$("scale").innerHTML = Array.from({length:11},(_,i)=>`<div class="cell" style="background:${COR(i)}">${i}</div>`).join("");

const nome = ()=>t(S.cfg.pers);
const fem = ()=>S.cfg.pers==="alice";
const jogadorDa = i=>S.cfg.jog.length?S.cfg.jog[i%S.cfg.jog.length]:"";

/* ---------- jogo ---------- */
function responder(v){
  if(S.rev) return;
  const c = CARDS[S.deck[S.pos]], ok = v===c.resposta;
  const bruto = ok?-c.valor:c.valor, antes = S.nivel;
  S.nivel = Math.max(0,Math.min(10,S.nivel+bruto));
  S.hist.push({id:c.id,resp:v,ok,bruto,antes,j:jogadorDa(S.pos)});
  S.rev = true; render();
}
$("bV").onclick = ()=>responder(true);
$("bF").onclick = ()=>responder(false);
$("prox").onclick = avancar;
$("pular").onclick = ()=>{S.hist.push({id:S.deck[S.pos],pulou:true,antes:S.nivel,j:jogadorDa(S.pos)});avancar();};
function avancar(){S.pos++;S.rev=false;if(S.pos>=S.deck.length)S.tela="fim";render();lerCarta();}
$("desfazer").onclick = ()=>{
  const h = S.hist.pop(); if(!h) return;
  S.nivel = h.antes;
  if(!S.rev) S.pos--;
  S.rev = false; render();
};
$("intro-go").onclick = ()=>{S.tela="jogo";render();lerCarta();};
$("intro-ouvir").onclick = ()=>falar($("intro-p").textContent);
$("ouvir").onclick = ()=>falar($("c-txt").textContent);
$("sair").onclick = ()=>{S.tela="fim";S.rev=false;render();};
$("novo").onclick = ()=>{S=novoEstado();render();};
function lerCarta(){if(S.tela==="jogo"&&S.cfg.voz)falar(txt(CARDS[S.deck[S.pos]]));}

/* ---------- resumo ---------- */
function resumo(){
  const resp = S.hist.filter(h=>!h.pulou);
  const porDom = S.cfg.doms.map(k=>{const r=resp.filter(h=>CARDS[h.id].dominio===k);return {k,ac:r.filter(h=>h.ok).length,n:r.length};});
  const porJog = S.cfg.jog.map(j=>{const r=resp.filter(h=>h.j===j);return {k:j,ac:r.filter(h=>h.ok).length,n:r.length};});
  const erros = resp.filter(h=>!h.ok);
  const mov = resp.reduce((s,h)=>s+h.bruto,0);
  return {resp,porDom,porJog,erros,mov};
}
$("copiar").onclick = async ()=>{
  const r = resumo();
  const linhas = [`DolorÔmetro · ${nome()} · ${t("c_inicio")} ${S.cfg.inicio} → ${t("c_final")} ${S.nivel}`,
    t("c_resp",{r:r.resp.length,n:S.deck.length}), "",
    t("h_acertos")+":", ...r.porDom.map(d=>`- ${dom(d.k)}: ${d.ac}/${d.n}`),
    ...(r.porJog.length?["",t("h_porjog")+":",...r.porJog.map(d=>`- ${d.k}: ${d.ac}/${d.n}`)]:[]),
    "",t("c_err"), ...r.erros.map(h=>{const c=CARDS[h.id];return `- [${dom(c.dominio)}]${h.j?" ("+h.j+")":""} ${txt(c)} → ${t("correta")}: ${t(c.resposta?"V":"F")}`;})];
  try{await navigator.clipboard.writeText(linhas.join("\n"));$("copiado").textContent=t("copiado");}
  catch(e){$("copiado").textContent=t("copy_fail");}
};

/* ---------- render ---------- */
function barra(d,cor){const pc=d.n?Math.round(d.ac/d.n*100):0;
  return `<div class="bar" style="--dc:${cor}"><span>${esc(d.nome)}</span><div class="t"><div class="f" style="width:${pc}%"></div></div><span>${d.ac}/${d.n}</span></div>`;}

function render(){
  for(const x of ["setup","intro","jogo","fim"]) $("tela-"+x).classList.toggle("hide",S.tela!==x);
  $("sair").classList.toggle("hide",S.tela!=="jogo");
  $("copiado").textContent = "";
  if(S.tela==="setup"){contar();return;}
  if(S.tela==="intro"){
    $("intro-t").textContent = t(fem()?"intro_t_f":"intro_t_m",{nome:nome()});
    $("intro-p").textContent = t(fem()?"intro_p_f":"intro_p_m",{nome:nome(),n:S.cfg.inicio});
    return;
  }
  if(S.tela==="jogo"){
    const c = CARDS[S.deck[S.pos]], med = S.cfg.modo==="mediado";
    $("m-nome").textContent = nome();
    rosto($("face"),S.nivel);
    document.querySelectorAll("#scale .cell").forEach((e,i)=>e.classList.toggle("on",i===S.nivel));
    $("lvl").textContent = S.nivel;
    $("prog").textContent = t("prog",{i:S.pos+1,n:S.deck.length});
    const j = jogadorDa(S.pos); $("vez").textContent = j?t("vez",{j}):"";
    $("card").style.setProperty("--dc",CORD[c.dominio]);
    $("c-val").textContent = c.valor; $("c-dom").textContent = dom(c.dominio); $("c-txt").textContent = txt(c);
    $("ans").classList.toggle("hide",S.rev);
    $("ans-q").textContent = t(med?"q_med":"q_solo");
    $("fb").classList.toggle("hide",!S.rev);
    $("prox").classList.toggle("hide",!S.rev);
    $("pular").classList.toggle("hide",S.rev||!med);
    $("desfazer").classList.toggle("hide",!med||!S.hist.length);
    $("prox").textContent = t(S.pos+1>=S.deck.length?"ver_res":"prox");
    if(S.rev){
      const h = S.hist[S.hist.length-1];
      $("fb").className = "fb "+(h.ok?"ok":"bad");
      $("fb-t").textContent = t(h.ok?"ok":"bad",{n:c.valor,u:t(c.valor>1?"u2":"u1")});
      $("fb-r").textContent = t("fb_r",{x:t(c.resposta?"fb_V":"fb_F")});
      $("fb-lab").textContent = t(med?"lab_med":"lab_solo");
      $("fb-x").textContent = expl(c);
    }
    return;
  }
  if(S.tela==="fim"){
    const r = resumo(), venceu = S.nivel<S.cfg.inicio;
    rosto($("f-face"),S.nivel);
    $("f-t").textContent = venceu?t("f_win",{nome:nome()}):(r.resp.length?t("f_lose",{nome:nome()}):t("f_end"));
    const extra = r.mov < -S.cfg.inicio ? " "+t("f_extra",{m:-r.mov}) : "";
    $("f-p").textContent = t("f_p",{a:S.cfg.inicio,b:S.nivel,r:r.resp.length,n:S.deck.length})+extra;
    $("f-bars").innerHTML = r.porDom.map(d=>barra({...d,nome:dom(d.k)},CORD[d.k])).join("");
    $("f-jog-box").classList.toggle("hide",!r.porJog.length);
    $("f-jog").innerHTML = r.porJog.map(d=>barra({...d,nome:d.k},"var(--sup)")).join("");
    $("f-err-t").textContent = r.erros.length?t(S.cfg.modo==="mediado"?"err_med":"err_solo"):t("err_none");
    $("f-err").innerHTML = r.erros.map(h=>{const c=CARDS[h.id];
      return `<li style="--dc:${CORD[c.dominio]}"><small>${esc(dom(c.dominio))}${h.j?" · "+esc(h.j):""} · ${esc(t("correta"))}: ${esc(t(c.resposta?"V":"F"))}</small>${esc(txt(c))}<br><small style="font-weight:600">${esc(expl(c))}</small></li>`;}).join("");
  }
}

window.claude?.hot?.snapshot?.(()=>S);
const start = d=>{
  S = (d&&d.tela)?d:null;
  setLang(S?.lang && UI[S.lang] ? S.lang : lerLingua());
  if(!S){S=novoEstado();}
  render();
};
window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data??{});
}
