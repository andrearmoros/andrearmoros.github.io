/* Datos de la Norma Técnica de la IGAE sobre importancia relativa (NTIR, Resolución de 18 de abril de 2023).
   Si cambia la norma, solo hay que tocar este archivo.

   Comprobado el 24/11/2026 frente al PDF oficial de la Resolución de la IGAE (firmada el 18/04/2023):
     - Cuadro 1 (apartado 18): tipos de entidad, referencias y porcentajes.
     - Cuadro 2 y nota c): criterios de entidad grande; regla de los fondos sin personalidad jurídica.
     - Cuadro 3 (matriz RI × RC), cuadro 4 (puntos por factor) y cuadro 5 (puntuación → % de CIRET).
     - Apartados 34 y 35: incorrecciones claramente insignificantes (5 % y casos para rebajarlo).
     - Disposición final: ejercicios iniciados a partir del 1 de enero de 2023.
   La opción de redondear importes es una comodidad de la calculadora; la norma no la regula. */

const NTIR='https://www.igae.pap.hacienda.gob.es/sitios/igae/es-ES/Control/CFPyAP/Documents/RESOLUCION%20Y%20NT%20MATERIALIDAD%20definitiva.pdf.xsig.pdf';

// Magnitudes de referencia y porcentajes [mediana o pequeña, grande]
const R={
 gt:{es:'Gastos totales',en:'Total expenses',p:[5,3]},
 ggo:{es:'Gastos de gestión ordinaria',en:'Ordinary operating expenses',p:[5,3]},
 act:{es:'Activo',en:'Total assets',p:[0.7,0.5]},
 pn:{es:'Patrimonio neto',en:'Equity',p:[1.5,1]}
};

// Cuadro 1: tipos de entidad y su magnitud de referencia
const T=[
 {k:'oa',a:'un',es:'Organismo autónomo',en:'Autonomous body (organismo autónomo)',r:['gt']},
 {k:'age',a:'una',es:'Agencia estatal o autoridad administrativa independiente',en:'State agency or independent administrative authority',r:['gt']},
 {k:'edpa',a:'una',es:'Entidad de derecho público del sector público administrativo',en:'Public-law entity in the administrative public sector',r:['gt']},
 {k:'spal',a:'',es:'Otra entidad del sector público administrativo con presupuesto limitativo',en:'Other administrative public sector entity with a binding budget',r:['gt']},
 {k:'spae',a:'una',es:'Entidad del sector público administrativo con presupuesto estimativo',en:'Administrative public sector entity with an estimate budget',r:['ggo']},
 {k:'cpa',a:'un',es:'Consorcio del sector público administrativo',en:'Consortium in the administrative public sector',r:['ggo']},
 {k:'cpe',a:'un',es:'Consorcio del sector público empresarial',en:'Consortium in the business public sector',r:['ggo']},
 {k:'uni',a:'un',es:'Centro universitario, UNED y centros asociados',en:'University centre, UNED and associated centres',r:['ggo']},
 {k:'fun',a:'una',es:'Fundación del sector público',en:'Public sector foundation',r:['ggo']},
 {k:'epe',a:'una',es:'Entidad pública empresarial',en:'Public business entity (EPE)',r:['pn','act']},
 {k:'edpe',a:'una',es:'Entidad de derecho público del sector público empresarial',en:'Public-law entity in the business public sector',r:['act']},
 {k:'ap',a:'una',es:'Autoridad portuaria',en:'Port authority',r:['act']},
 {k:'mut',a:'una',es:'Mutua colaboradora con la Seguridad Social',en:'Social Security collaborating mutual',r:['act','pn']},
 {k:'fon',a:'un',es:'Fondo sin personalidad jurídica',en:'Fund without legal personality',r:['act']}
];

// Importes que se piden en el paso 2
const AM=[
 {k:'gt',es:'Gastos totales',en:'Total expenses'},
 {k:'ggo',es:'Gastos de gestión ordinaria',en:'Ordinary operating expenses'},
 {k:'act',es:'Activo total',en:'Total assets'},
 {k:'pn',es:'Patrimonio neto',en:'Equity'},
 {k:'ing',es:'Cifra de negocios o ingresos de gestión ordinaria',en:'Revenue or ordinary operating income'},
 {k:'emp',es:'Plantilla media (personas)',en:'Average headcount (people)'}
];

// Factores de la CIRET (cuadros 3 y 4)
const OPT3={es:[['1','Ninguna o pocas','1 punto'],['2','Algunas, posible efecto','2 puntos'],['3','Numerosas o significativas','3 puntos']],en:[['1','None or few','1 point'],['2','Some, possible effect','2 points'],['3','Numerous or significant','3 points']]};
const LVO={es:[['b','Bajo'],['m','Medio'],['a','Alto']],en:[['b','Low'],['m','Medium'],['a','High']]};
const F=[
 {k:'kn',es:'Conocimiento de la entidad',en:'Knowledge of the entity',o:{es:[['1','Alto','1 punto'],['2','Medio','2 puntos'],['3','Bajo','3 puntos']],en:[['1','High','1 point'],['2','Medium','2 points'],['3','Low','3 points']]}},
 {k:'ri',es:'Riesgo inherente',en:'Inherent risk',o:LVO},
 {k:'rc',es:'Riesgo de control',en:'Control risk',o:LVO},
 {k:'pe',es:'Incorrecciones de ejercicios anteriores',en:'Misstatements in prior years',o:OPT3},
 {k:'ex',es:'Expectativas del auditor sobre el ejercicio',en:'Auditor’s expectations for the year',o:OPT3}
];
// Riesgo inherente + riesgo de control → riesgo de incorrección material
const RIM={aa:'a',am:'a',ab:'m',ma:'a',mm:'m',mb:'b',ba:'m',bm:'b',bb:'b'};
const LV={es:{a:'alto',m:'medio',b:'bajo'},en:{a:'high',m:'medium',b:'low'}},PT={a:3,m:2,b:1};
// Cuadro 5: puntuación total → % de CIRET
const pctOf=s=>s>=12?60:s>=10?65:s>=8?70:s>=6?75:s===5?80:85;

// Entidad ficticia de ejemplo
const EX={name:'Instituto de Estudios Territoriales',fy:'2025',t:'oa',ref:'gt',v:{gt:14200000,ggo:13650000,act:22800000,pn:17400000,ing:15100000,emp:180},prev:true,kn:'2',ri:'m',rc:'m',pe:'2',ex:'1',ici:5,rnd:false};
