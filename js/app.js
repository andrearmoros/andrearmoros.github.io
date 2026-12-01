/* Funcionamiento de la web: idioma, CV, navegación entre Inicio y Materialidad, y cálculo.
   Usa los datos de contenido.js y normativa.js. */
{
const $=id=>document.getElementById(id);
const clone=o=>JSON.parse(JSON.stringify(o));
let S,L='es';
try{S=JSON.parse(localStorage.getItem('ntir-v2'));L=localStorage.getItem('site-lang')||'es'}catch(e){S=null}
if(!S||!S.v||!T.some(t=>t.k===S.t))S=clone(EX);
if(L!=='es'&&L!=='en')L='es';

const grp=(n,sep)=>String(Math.round(Math.abs(n))).replace(/\B(?=(\d{3})+(?!\d))/g,sep);
const fmt=n=>(n<0?'−':'')+grp(n,L==='es'?'.':',');
const eur=n=>L==='es'?fmt(n)+' €':(n<0?'−':'')+'€'+grp(n,',');
const pc=x=>{const s=String(+(+x).toFixed(2));return L==='es'?s.replace('.',',')+' %':s+'%'};
const parse=s=>{s=String(s).replace(/\s|€/g,'').replace('−','-');s=L==='es'?s.replace(/\./g,'').replace(',','.'):s.replace(/,/g,'');const n=parseFloat(s);return isFinite(n)?n:0};
const ty=()=>T.find(t=>t.k===S.t);

function build(){
 document.documentElement.lang=L;
 document.querySelectorAll('[data-i]').forEach(el=>{const v=D[L][el.dataset.i];if(v!==undefined)el.innerHTML=v});
 document.querySelectorAll('.lg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===L));
 // Botón de CV: cada idioma descarga su versión (docs/CV-es.pdf y docs/CV-en.pdf)
 $('cvbtn').href=`docs/CV-${L}.pdf`;$('cvbtn').setAttribute('download',L==='es'?'CV_Andrea_de_los_Reyes_Moros.pdf':'CV_Andrea_de_los_Reyes_Moros_EN.pdf');
 $('chips').innerHTML=CHIPS[L].map(c=>`<li>${c}</li>`).join('');
 $('next').innerHTML=NEXT[L].map(c=>`<li>${c}</li>`).join('');
 // Lista del desplegable Herramientas del menú de arriba
 $('nlist').innerHTML=`<li><a href="#materialidad">${D[L]['tools.mh']}</a></li>`+NEXT[L].map(c=>`<li><span class="off" aria-disabled="true">${c}<em>${D[L]['tools.nh']}</em></span></li>`).join('');
 const c=CV[L];
 $('cv').innerHTML=`<div><div class="blk"><h3 class="s">${c.exp}</h3>${c.jobs.map(j=>`<div class="job"><h3>${j.t}</h3><span class="dt">${j.d}</span><span class="co">${j.c}</span><ul>${j.b.map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('')}</div>
 <div class="blk"><h3 class="s">${c.edu}</h3>${c.eduL.map(j=>`<div class="job"><h3>${j.t}</h3><span class="dt">${j.d}</span><span class="co">${j.c}</span></div>`).join('')}</div></div>
 <div><div class="blk"><h3 class="s">${c.sk}</h3>${c.skL.map(s=>`<p class="sk"><b>${s[0]}</b>${s[1]}</p>`).join('')}</div>
 <div class="blk"><h3 class="s">${c.add}</h3>${c.addL.map(s=>`<p class="sk">${s}</p>`).join('')}</div>
 <div class="blk"><h3 class="s">${c.lang}</h3><div class="lgs">${c.langL.map(s=>`<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join('')}</div></div>
 <div class="blk"><h3 class="s">${c.vol}</h3><div class="lgs">${c.volL.map(s=>`<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join("")}</div></div></div>`;
 $('etype').innerHTML=T.map(t=>`<option value="${t.k}">${t[L]}</option>`).join('');
 $('amts').innerHTML=AM.map(a=>`<div class="amt" id="a-${a.k}"><label for="v-${a.k}">${a[L]}</label><input type="text" class="num" inputmode="decimal" id="v-${a.k}"></div>`).join('');
 AM.forEach(a=>{const el=$('v-'+a.k);el.addEventListener('input',()=>{S.v[a.k]=parse(el.value);render()});el.addEventListener('blur',()=>{el.value=fmt(S.v[a.k]||0)})});
 $('facs').innerHTML=F.map(f=>`<div class="lab">${f[L]}</div><div class="seg" data-k="${f.k}">${f.o[L].map(o=>`<button type="button" data-v="${o[0]}">${o[1]}${o[2]?`<span>${o[2]}</span>`:''}</button>`).join('')}</div>${f.k==='rc'?'<div class="rim" id="rim"></div>':''}`).join('');
 $('ici').innerHTML=[5,4,3,2,1].map(n=>`<option value="${n}">${pc(n)} (${n===5?(L==='es'?'general':'general rule'):(L==='es'?'riesgos excepcionales':'exceptional risks')})</option>`).join('');
 $('scale').innerHTML=[4,5,6,7,8,9,10,11,12].map(s=>`<div data-s="${s}"><b>${s}</b>${pc(pctOf(s))}</div>`).join('');
 $('t1').tBodies[0].innerHTML=T.map(t=>`<tr data-t="${t.k}"><td data-l="${D[L]['m.th1']}">${t[L]}</td><td data-l="${D[L]['m.th2']}">${t.r.map(r=>R[r][L]).join(L==='es'?'<br>o ':'<br>or ')}</td><td class="n" data-l="${D[L]['m.th3']}">${t.r.map(r=>pc(R[r].p[0])).join('<br>')}</td><td class="n" data-l="${D[L]['m.th4']}">${t.r.map(r=>pc(R[r].p[1])).join('<br>')}</td></tr>`).join('');
 fill();render();
}

function fill(){
 $('ename').value=S.name;$('fy').value=S.fy;$('etype').value=S.t;$('prev').checked=S.prev;$('ici').value=S.ici;$('rnd').checked=S.rnd;
 AM.forEach(a=>$('v-'+a.k).value=fmt(S.v[a.k]||0));
}

function calc(){
 const t=ty();if(!t.r.includes(S.ref))S.ref=t.r[0];
 const v=S.v,c=[v.act>20e6,v.ing>40e6,v.emp>250],n=c.filter(Boolean).length;
 const now=(t.k==='fon'&&!(v.emp>0))?(c[0]||c[1]):n>=2;
 const big=now&&S.prev;
 const pct=R[S.ref].p[big?1:0],base=v[S.ref]||0;
 const rim=RIM[S.ri+S.rc];
 const score=+S.kn+PT[rim]+(+S.pe)+(+S.ex);
 const cp=pctOf(score);
 let g=Math.max(0,base*pct/100);
 if(S.rnd)g=g>=10000?Math.floor(g/1000)*1000:Math.floor(g/100)*100;
 let e=g*cp/100,i=g*S.ici/100;
 if(S.rnd){e=Math.floor(e/100)*100;i=Math.floor(i/10)*10}
 return{t,c,now,big,pct,base,rim,score,cp,g,e,i};
}

function render(){
 const r=calc(),t=r.t,es=L==='es',rn=R[S.ref][L];
 $('refw').style.display=t.r.length>1?'grid':'none';
 $('refs').innerHTML=t.r.map(k=>`<button type="button" data-r="${k}" aria-pressed="${k===S.ref}">${R[k][L]}</button>`).join('');
 const cl=es?[['Activo','> 20 M€'],['Ingresos','> 40 M€'],['Plantilla','> 250']]:[['Assets','> €20m'],['Income','> €40m'],['Headcount','> 250']];
 $('crit').innerHTML=cl.map((x,k)=>`<div class="${r.c[k]?'y':''}"><b>${r.c[k]?(es?'Cumple':'Met'):(es?'No cumple':'Not met')}</b>${x[0]} ${x[1]}</div>`).join('');
 $('size').textContent=r.big?(es?'Entidad grande a efectos del cuadro 1.':'Large entity for the purposes of table 1.'):(r.now?(es?'Cumple los criterios este ejercicio, pero no en dos consecutivos: se trata como mediana o pequeña.':'Meets the criteria this year but not for two consecutive years: treated as medium or small.'):(es?'Entidad mediana o pequeña a efectos del cuadro 1.':'Medium or small entity for the purposes of table 1.'));
 AM.forEach(a=>$('a-'+a.k).classList.toggle('used',a.k===S.ref));
 document.querySelectorAll('#facs .seg').forEach(sg=>sg.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===S[sg.dataset.k])));
 const pts=PT[r.rim];
 $('rim').textContent=es?`Riesgo de incorrección material resultante: ${LV.es[r.rim]} (${pts} ${pts===1?'punto':'puntos'})`:`Resulting risk of material misstatement: ${LV.en[r.rim]} (${pts} ${pts===1?'point':'points'})`;
 document.querySelectorAll('#scale div').forEach(d=>{const s=+d.dataset.s;d.className=s===r.score?'on':(pctOf(s)===r.cp?'bd':'')});
 $('rg').textContent=eur(r.g);
 $('rgs').textContent=es?`${pc(r.pct)} de ${rn.toLowerCase()} (${eur(r.base)}) · entidad ${r.big?'grande':'mediana o pequeña'}`:`${pc(r.pct)} of ${rn.toLowerCase()} (${eur(r.base)}) · ${r.big?'large':'medium or small'} entity`;
 $('v1').textContent=eur(r.g);$('v2').textContent=eur(r.e);$('v3').textContent=eur(r.i);
 $('l2').textContent=es?`${pc(r.cp)} · ${r.score} puntos`:`${pc(r.cp)} · ${r.score} points`;
 $('l3').textContent=es?`${pc(S.ici)} de la CIREF`:`${pc(S.ici)} of CIREF`;
 $('b1').style.width=r.g>0?'100%':'0';$('b2').style.width=r.g>0?r.cp+'%':'0';$('b3').style.width=r.g>0?Math.max(S.ici,1)+'%':'0';
 $('sg').textContent=eur(r.g);$('se').textContent=eur(r.e);$('st').textContent=eur(r.i);
 document.querySelectorAll('#t1 tbody tr').forEach(tr=>tr.classList.toggle('on',tr.dataset.t===S.t));
 const w=[];
 if(r.base<=0)w.push(es?`La magnitud de referencia (${rn.toLowerCase()}) es cero o negativa. Revisa el importe o valora una referencia alternativa (apartado 19).`:`The benchmark (${rn.toLowerCase()}) is zero or negative. Check the amount or consider an alternative benchmark (paragraph 19).`);
 if(t.r.length>1)w.push(es?'Este tipo de entidad admite dos referencias: elige la más representativa y estable y justifica la elección en papeles de trabajo.':'This entity type allows two benchmarks: choose the more representative and stable one and justify the choice in the working papers.');
 if(S.ici<5)w.push(es?'Has rebajado el porcentaje de incorrecciones claramente insignificantes: documenta el riesgo excepcional que lo justifica (apartado 35).':'You have lowered the clearly trivial percentage: document the exceptional risk that justifies it (paragraph 35).');
 $('warn').innerHTML=w.map(x=>`<div>${x}</div>`).join('');$('warn').classList.toggle('on',w.length>0);
 const ent=(S.name||(es?'la entidad':'the entity')).trim(),fy=(S.fy||'').trim(),tn=t[L];
 $('ctext').textContent=r.base<=0?(es?'Introduce un importe positivo en la magnitud de referencia para generar la conclusión.':'Enter a positive benchmark amount to generate the conclusion.'):es
  ?`De conformidad con la Norma Técnica de la IGAE sobre la importancia relativa, la CIREF de ${ent}${fy?' para el ejercicio '+fy:''} se fija en ${eur(r.g)}, resultado de aplicar el ${pc(r.pct)} sobre ${rn.toLowerCase()} (${eur(r.base)}), al tratarse de ${t.a?t.a+' ':''}${tn.charAt(0).toLowerCase()+tn.slice(1)} de tamaño ${r.big?'grande':'mediano o pequeño'}. Atendiendo a una puntuación de ${r.score} puntos en los factores de riesgo, la CIRET se establece en el ${pc(r.cp)} de la CIREF (${eur(r.e)}) y el umbral de partidas irrelevantes en el ${pc(S.ici)} de la CIREF (${eur(r.i)}).`
  :`In accordance with the IGAE Technical Standard on materiality, overall materiality (CIREF) for ${ent}${fy?' for the '+fy+' financial year':''} is set at ${eur(r.g)}, applying ${pc(r.pct)} to ${rn.toLowerCase()} (${eur(r.base)}), as the entity is classified as “${tn}” and is ${r.big?'large':'medium-sized or small'}. Based on a risk factor score of ${r.score} points, performance materiality (CIRET) is set at ${pc(r.cp)} of CIREF (${eur(r.e)}) and the clearly trivial threshold at ${pc(S.ici)} of CIREF (${eur(r.i)}).`;
 try{localStorage.setItem('ntir-v2',JSON.stringify(S))}catch(e){}
}

function route(){
 const m=location.hash==='#materialidad';
 $('v-home').hidden=m;$('v-mat').hidden=!m;$('stk').hidden=!m;$('fmat').hidden=!m;
 $(m?'nh':'nm').removeAttribute('aria-current');$(m?'nm':'nh').setAttribute('aria-current','page');
 window.scrollTo(0,0);
}

async function copyTxt(txt,out){try{await navigator.clipboard.writeText(txt);out.textContent=D[L].copied}catch(e){out.textContent=D[L].nocopy}setTimeout(()=>out.textContent='',2500)}

// Foto: si no existe img/foto.jpg, se quedan las iniciales
const ph=$('foto');ph.addEventListener('error',()=>ph.remove());if(ph.complete&&!ph.naturalWidth)ph.remove();

$('year').textContent=new Date().getFullYear();
document.querySelectorAll('.lg button').forEach(b=>b.addEventListener('click',()=>{L=b.dataset.l;try{localStorage.setItem('site-lang',L)}catch(e){}build()}));
$('ename').addEventListener('input',e=>{S.name=e.target.value;render()});
$('fy').addEventListener('input',e=>{S.fy=e.target.value;render()});
$('etype').addEventListener('change',e=>{S.t=e.target.value;S.ref=ty().r[0];render()});
$('refs').addEventListener('click',e=>{const b=e.target.closest('button');if(b){S.ref=b.dataset.r;render()}});
$('prev').addEventListener('change',e=>{S.prev=e.target.checked;render()});
$('facs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;S[b.closest('.seg').dataset.k]=b.dataset.v;render()});
$('ici').addEventListener('change',e=>{S.ici=+e.target.value;render()});
$('rnd').addEventListener('change',e=>{S.rnd=e.target.checked;render()});
$('reset').addEventListener('click',()=>{S=clone(EX);fill();render()});
$('frm').addEventListener('submit',e=>e.preventDefault());
$('copy').addEventListener('click',()=>copyTxt($('ctext').textContent,$('cok')));
// Desplegable de Herramientas del menú de arriba
const dds=[...document.querySelectorAll('details.dd')];
dds.forEach(d=>{
 d.querySelector('.ddm').addEventListener('click',e=>{if(e.target.closest('a'))d.open=false});
 d.addEventListener('toggle',()=>{if(d.open)dds.forEach(o=>{if(o!==d)o.open=false})});
});
document.addEventListener('click',e=>dds.forEach(d=>{if(!d.contains(e.target))d.open=false}));
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;dds.forEach(d=>{if(d.open){d.open=false;d.querySelector('summary').focus()}})});
$('cmail').addEventListener('click',()=>copyTxt(EMAIL,$('mok')));
window.addEventListener('hashchange',route);

build();route();
}
