(()=>{
const ZAP="5518996064640"; /* só números, com 55. Vazio: os botões abrem o Instagram */
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)],PAL=window.PAL;
const PARADO=matchMedia("(prefers-reduced-motion: reduce)").matches;
const zap=(el,m)=>{if(!ZAP)return;el.href=`https://wa.me/${ZAP}?text=${encodeURIComponent(m)}`;el.target="_blank";el.rel="noopener"};
$$("[data-wa]").forEach(a=>zap(a,"Olá! Vi o site da Gradual Pilates e quero marcar uma aula."));
document.documentElement.classList.add("js");

/* A figura da logo anda inteira. O pé da frente pousa em PE[i], no alto de cada letra; em PE[5] é a posição da logo. */
const PE=[126,400,639,900,1140,1382,1610],CHAO=429,lim=(v,a,b)=>Math.max(a,Math.min(b,v));
const mexe=(fig,x,y,r)=>fig.setAttribute("transform",`translate(${(x-1382).toFixed(1)} ${(y-CHAO).toFixed(1)})rotate(${r.toFixed(2)} 1382 300)`);
/* um salto: u de 0 a 1, h = altura */
const voo=(a,b,h,u)=>({x:a+(b-a)*u,y:CHAO-4*h*u*(1-u),r:(u<.5?-1:1)*Math.sin(u*Math.PI*2)**2*7});

/* Abertura: a figura salta de letra em letra, cada salto mais alto, e cada letra acende quando ela pousa */
const logo=$(".topo .logo"),fig=$(".fig",logo),ls=$$(".l",logo),pil=$(".pil",logo),fio=$(".fio",logo),rastro=$(".rastro",logo),txt=$(".topo__t");
const SALTOS=[[-160,PE[0],32],[PE[0],PE[1],40],[PE[1],PE[2],50],[PE[2],PE[3],62],[PE[3],PE[4],75],[PE[4],PE[5],90]],T=[.38,.38,.4,.42,.46,.52],FIM=3.2;
function quadro(t){
  let c=0,p={x:PE[5],y:CHAO,r:0},n=6,u=1;
  for(let i=0;i<6;i++){if(t<c+T[i]){u=lim((t-c)/T[i],0,1);p=voo(...SALTOS[i],u);n=i;break}c+=T[i]}
  mexe(fig,p.x,p.y,p.r);fig.style.opacity=lim(t/.2,0,1);
  let ini=0;ls.forEach((l,i)=>{const q=i<6?(ini+=T[i]):ini+.18,k=lim((t-q)/.3,0,1);l.style.opacity=.1+.9*k;l.setAttribute("transform",`translate(0 ${(k>0&&k<1?Math.sin(k*Math.PI)*12:0).toFixed(1)})`)});
  let d="";for(let i=Math.max(0,n-1);i<=Math.min(n,5);i++){const m=i<n?1:u;for(let k=0;k<=12;k++){const v=voo(...SALTOS[i],m*k/12);d+=(d?"L":"M")+(v.x-176).toFixed(1)+" "+(v.y-19).toFixed(1)}}
  rastro.setAttribute("d",d);rastro.style.opacity=1-lim((t-2.35)/.45,0,1);
  const f=lim((t-2.52)/.6,0,1);fio.style.strokeDasharray=f>=1?"":"1 2";fio.style.strokeDashoffset=f>=1?"":-(1-f);fio.style.opacity=f>0?1:0;
  pil.style.opacity=lim((t-2.5)/.6,0,1);
}
let raf=0;function abre(){cancelAnimationFrame(raf);logo.classList.remove("solto");const t0=performance.now();(function f(n){const t=(n-t0)/1e3;quadro(Math.max(0,t));if(t>2.5)txt.classList.add("v");if(t<FIM)raf=requestAnimationFrame(f);else{quadro(9);logo.classList.add("solto");setTimeout(()=>txt.classList.add("pronto"),900)}})(t0)}
if(PARADO||scrollY>200){quadro(9);txt.classList.add("v","pronto")}else abre();
$("[data-repete]").onclick=()=>PARADO||abre();

/* Sete saltos */
const palco=$(".palco"),pf=$(".fig",palco),pl=$$(".l",palco),arcos=$(".arcos"),pal=$(".pal"),bot=$("[data-salta]"),quero=$("[data-quero]"),toq=$$("[data-l]");
const ALT=[0,70,110,155,205,260,320];let atual=0,alvo=0,voando=false;
const arco=i=>{const a=PE[i-1],b=PE[i],p=document.createElementNS("http://www.w3.org/2000/svg","path");p.setAttribute("d",`M${a} ${CHAO}Q${(a+b)/2} ${CHAO-2*ALT[i]} ${b} ${CHAO}`);p.setAttribute("pathLength","1");p.style.strokeDasharray="1 2";arcos.append(p);return p};
const linhas=PE.map((_,i)=>i?arco(i):null);
const risca=(i,u)=>{const p=linhas[i];p.style.strokeDashoffset=1-u;p.style.opacity=u>0?1:0};
function mostra(i,anima=true){
  pl.forEach((l,k)=>l.classList.toggle("on",k<=i));linhas.forEach((_,k)=>k&&risca(k,k<=i?1:0));
  toq.forEach((b,k)=>b.setAttribute("aria-pressed",k==i));
  $("[data-pal]").textContent=PAL[i][0];$("[data-txt]").textContent=PAL[i][1];
  if(anima){pal.classList.remove("troca");void pal.offsetWidth;pal.classList.add("troca")}
  bot.textContent=i==6?"Voltar ao primeiro":i==5?"Último salto":"Saltar";
  zap(quero,`Olá! Vi o site da Gradual Pilates e quero marcar uma aula. A minha palavra da parede é ${PAL[i][0].toLowerCase()}.`);
}
function salta(){
  if(voando||alvo==atual)return;
  if(PARADO){atual=alvo;mexe(pf,PE[atual],CHAO,0);mostra(atual);return}
  voando=true;const de=atual,ida=alvo>de,para=ida?de+1:alvo,h=ida?ALT[para]:120,dur=ida?520+ALT[para]*1.3:700,t0=performance.now();
  (function f(n){const u=lim((n-t0)/dur,0,1),p=voo(PE[de],PE[para],h,u);mexe(pf,p.x,p.y,ida?p.r:-p.r);if(ida)risca(para,u);
    if(u<1)return requestAnimationFrame(f);
    atual=para;voando=false;mostra(atual);afunda(pl[atual]);salta()})(t0);
}
function afunda(l){const t0=performance.now();(function f(n){const u=(n-t0)/480;if(u>=1){l.removeAttribute("transform");if(!voando)mexe(pf,PE[atual],CHAO,0);return}const y=Math.sin(u*Math.PI*2)*(1-u)*20;l.setAttribute("transform",`translate(0 ${y.toFixed(1)})`);if(!voando)mexe(pf,PE[atual],CHAO+y,0);requestAnimationFrame(f)})(t0)}
mexe(pf,PE[0],CHAO,0);mostra(0,false);
bot.onclick=()=>{alvo=alvo==6?0:alvo+1;salta()};
toq.forEach((b,i)=>{b.onclick=()=>{alvo=i;salta()};b.onpointerenter=()=>pl[i].classList.add("perto");b.onpointerleave=()=>pl[i].classList.remove("perto")});

/* Horários (Wellhub). ?quando=2026-12-28T10:20 simula a hora */
const H={1:[[6,11],[15,20]],2:[[6,11],[15,20]],3:[[6,11],[16,20]],4:[[6,11],[15,20]],5:[[6,12],[16,20]],6:[[8,11]],0:[]},D=["Domingo","Segunda","Terça","Quarta","Quinta","Sexta","Sábado"];
const FER=["01-01","04-21","05-01","09-07","10-12","11-02","11-15","11-20","12-25"];
const q=new URLSearchParams(location.search).get("quando"),fmt=new Intl.DateTimeFormat("en-CA",{timeZone:"America/Sao_Paulo",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"});
const grade=$("[data-grade]");
grade.innerHTML=`<div class="dia regua" aria-hidden="true"><b></b><div class="hs">${Array.from({length:14},(_,k)=>`<span>${k%2?"":k+6+"h"}</span>`).join("")}</div><span></span></div>`+[1,2,3,4,5,6,0].map(d=>`<div class="dia" data-d="${d}"><b>${D[d]}</b><div class="hs" aria-hidden="true">${Array.from({length:14},(_,k)=>{const h=k+6,t=H[d].find(t=>h>=t[0]&&h<t[1]);return t?`<i class="a" data-h="${h}" style="--o:${(.28+.72*(h-t[0])/(t[1]-t[0]-1)).toFixed(2)};--d:${k*45}ms"></i>`:`<i data-h="${h}"></i>`}).join("")}</div><span>${H[d].map(t=>`${t[0]}h às ${t[1]}h`).join(" e ")||"Fechado"}</span></div>`).join("");
function agora(){
  const s=q||fmt.format(new Date()).replace(", ","T"),[dt,hm]=s.split("T"),d=new Date(dt+"T12:00Z").getUTCDay(),[hh,mm]=hm.split(":").map(Number),h=hh+mm/60;
  const a=$("[data-agora]"),b=$("[data-agora2]"),fer=FER.includes(dt.slice(5));
  $$(".hoje,.agora").forEach(e=>e.classList.remove("hoje","agora"));$(`[data-d="${d}"]`).classList.add("hoje");
  if(fer){a.textContent="Hoje é feriado";b.textContent="Confirme o horário pelo WhatsApp";return}
  const t=H[d].find(t=>h>=t[0]&&h<t[1]);
  if(t){a.textContent="Aberto agora";b.textContent=`Até as ${t[1]}h`;$(`[data-d="${d}"] [data-h="${hh}"]`).classList.add("agora");return}
  a.textContent="Fechado agora";let p=H[d].find(t=>t[0]>h);if(p){b.textContent=`Abre hoje às ${p[0]}h`;return}
  for(let k=1;k<8;k++){const e=(d+k)%7,f=new Date(Date.parse(dt+"T12:00Z")+k*864e5).toISOString().slice(5,10);if(H[e].length&&!FER.includes(f)){b.textContent=`Abre ${k==1?"amanhã":D[e].toLowerCase()} às ${H[e][0][0]}h`;break}}
}
agora();setInterval(agora,3e4);$("[data-ano]").textContent=(q||fmt.format(new Date())).slice(0,4);

/* entrada das seções, uma vez */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("v");io.unobserve(e.target)}}),{threshold:.15});$$("[data-v]").forEach(e=>PARADO?e.classList.add("v"):io.observe(e));
window.gradual={quadro,estado:()=>({atual,alvo,voando})};
})();
