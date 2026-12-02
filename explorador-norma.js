/* Explorador de escenarios. Proyecto de Acuerdo, arts. 387–388, 390–393, 619–620. */
(()=>{
const host=document.getElementById('laboratorio');if(!host)return;
const root=document.createElement('section');root.id='explorador-norma';root.className='ped-section';
const css=document.createElement('style');css.textContent='#explorador-norma .ex-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px} #explorador-norma label{display:block;margin:8px 0;font-weight:600} #explorador-norma select,#explorador-norma input[type=number]{width:100%;box-sizing:border-box} #explorador-norma svg{width:100%;height:auto;background:#f5f6f1;border-radius:8px} #explorador-norma .ex-msg{padding:12px;border-left:4px solid #8a7953;background:#f4f2eb;margin:8px 0}';root.append(css);
const ui=document.createElement('div');root.append(ui);
const sel=(id,label,opts)=>'<label for="ex-'+id+'">'+label+'</label><select id="ex-'+id+'">'+opts.map(([v,n])=>'<option value="'+v+'">'+n+'</option>').join('')+'</select>';
const num=(id,label,v,min=0,max=100000,step=1)=>'<label for="ex-'+id+'">'+label+'</label><input type="number" id="ex-'+id+'" value="'+v+'" min="'+min+'" max="'+max+'" step="'+step+'">';
ui.innerHTML='<h3>Explorador de la norma · construye tu escenario</h3><p>Selecciona un tratamiento, una operación y las condiciones del predio. El modelo distingue las reglas expresas de los supuestos de diseño. No certifica una licencia ni sustituye la consulta predial.</p><div class="ex-grid"><div><h4>1. Localización normativa</h4>'+sel('trat','Tratamiento',['C1','C2','C3','C4','R1','R2','MI','D1','D2','CSU','CTL'].map(x=>[x,x]))+sel('op','Instrumento',[['individual','Actuación individual'],['manzana','Plan Manzana'],['parcial','Plan Parcial']])+sel('habil','Ámbito habilitante declarado',[['no','Ninguno identificado'],['pui','PUI que delimita el instrumento'],['macro','Macroproyecto que delimita el instrumento'],['verde','Corredor Verde priorizado'],['pemp','Centro Histórico / PEMP']])+sel('via','Sección de vía pública',[['normal','6 m o más'],['estrecha','Menor de 6 m, único frente'],['doble','Dos frentes: uno menor de 6 m']])+sel('uso','Tipología edificatoria',[['uni','Unifamiliar / bifamiliar'],['multi','Multifamiliar'],['otro','Otros usos'],['mixto','Mixto']])+'</div><div><h4>2. Predio y diseño</h4>'+num('bruta','Área del ámbito / agrupación (m²)',200,1)+num('util','Área útil declarada (m²)',200,1)+num('anu','Área neta urbanizable (m²)',200,1)+num('manz','Número de manzanas involucradas (supuesto)',1,1,100)+num('frente','Frente del rectángulo conceptual (m)',10,1,10000,.5)+num('ancho','Perfil vial (m)',10,0,100,.5)+num('ante','Antejardín aplicable (m; dato declarado)',0,0,100,.5)+num('coliz','Pisos de colindante izquierdo legal (0 = sin empate)',0,0,100)+num('colde','Pisos de colindante derecho legal (0 = sin empate)',0,0,100)+num('pisos','Pisos deseados',2,1,100)+num('io','Ocupación deseada (%)',70,1,100)+num('ica','ICA solicitado (coeficiente)',0,0,20,.1)+num('icp','ICP hipotético (coeficiente incremental)',0,0,30,.1)+num('alt','Altura diferencial documentada (pisos; 0 si no existe)',0,0,100)+ '<label><input type="checkbox" id="ex-bronce"> Supongo cumplimiento Sello Bronce</label></div></div><div id="ex-out" aria-live="polite"></div><details><summary>Alcance y artículos de referencia</summary><p>Art. 387: modalidades de renovación y Corredor Verde. Art. 388: cesiones de renovación. Arts. 390–393: índices, tipologías y condiciones de altura. Arts. 619–620: ámbitos, facultades y cargas de Plan Manzana. El área útil y ANU se ingresan por separado: no se deducen automáticamente de un predio real. Arts. 402–404 y 406: retroceso, aislamientos y antejardín. Se modela un lote útil rectangular con pisos de referencia de 3 m. No se verifica patrimonio, usos específicos, estacionamientos, cargas monetarias ni habitabilidad.</p></details>';
host.insertBefore(root,document.getElementById('calc'));
const q=id=>root.querySelector('#ex-'+id), v=id=>q(id).value,n=id=>Math.max(0,Number(v(id))||0),fmt=x=>x.toLocaleString('es-CO',{maximumFractionDigits:2});
const IC={C1:[.8,0],C2:[1.6,2.2],C3:[1.6,3.3],C4:[.5,4.4],R1:[2.5,4.4],R2:[2,4.4],MI:[1.2,0],D1:[1.6,0],D2:[2.2,0]};
const limits=[80,250,1000,3000,5000,10000,20000,Infinity];
const ioC1=[[.7,.7,.7,.7],[.7,.7,.55,.6],[.65,.65,.5,.55],[.45,.6,.45,.5],[.35,.5,.35,.4],[.25,.4,.25,.3],[.2,.3,null,null],[.15,.2,null,null]];
const ioOther=[[.8,.8,.8,.8],[.7,.7,.75,.8],[.65,.65,.75,.8],[.5,.55,.6,.7],[null,null,.5,.55],[null,null,.4,.5],[null,null,.35,.45],[null,null,.3,.3]];
const row=(label,value)=>'<div class="metric">'+label+'<strong>'+value+'</strong></div>';
function render(){
const t=v('trat'),op=v('op'),h=v('habil'),use=v('uso'),via=v('via'),gross=n('bruta'),util=n('util'),anu=n('anu'),blocks=n('manz'),ren=['R1','R2'].includes(t),cons=['C1','C2','C3'].includes(t),dev=['D1','D2'].includes(t),baseIC=dev?anu:util,baseIO=t==='D1'?anu:util, msg=[],blocked=[],unknown=[];
if(!IC[t]){q('out').innerHTML='<p class="ex-msg">Conservación: los índices generales de los artículos 390–393 no son aplicables. Se requiere régimen patrimonial específico.</p>';return}
if(!gross||!util||!anu||util>gross||anu>gross||util>anu){blocked.push('Verifique áreas: útil ≤ ANU ≤ ámbito bruto, todas positivas.')}
if(op==='manzana'){
if(gross<3000||blocks!==1)blocked.push('Plan Manzana exige al menos 3.000 m² y máximo una manzana (arts. 619–620).');
if(!ren&&!['pui','macro','verde','pemp'].includes(h))blocked.push('No se identifica habilitación territorial del Plan Manzana (art. 619).');
if(!q('bronce').checked&&(n('ica')>0||n('icp')>0))blocked.push('Sello Bronce obligatorio para acceder a ICA o ICP mediante Plan Manzana (art. 620 C).');
msg.push('ICA sin aportes por mayor edificabilidad; ICP con cesión adicional efectiva en sitio. Estacionamientos y precisiones volumétricas requieren sustento y trámite (art. 620).');
}
if(op==='parcial'){if(ren&&blocks<2)blocked.push('Plan Parcial de renovación: mínimo dos manzanas (art. 387).');if(ren&&!q('bronce').checked)blocked.push('Renovación mediante Plan Parcial requiere Sello Bronce.');unknown.push('Condiciones particulares de Plan Parcial y reparto de cargas deben verificarse.');}
if(ren&&op==='individual'&&gross>=3000)blocked.push('Actuación individual en renovación: área inferior a 3.000 m² (art. 387).');
if(h==='pemp')unknown.push('Centro Histórico: determinaciones del PEMP deben verificarse; no se presume el aprovechamiento.');
if(h==='macro'||h==='pui'||h==='verde')unknown.push('La habilitación seleccionada es un supuesto declarado: debe verificarse en la delimitación y norma del instrumento.');
let [ici,maxIca]=IC[t],ica=Math.min(n('ica'),maxIca),icp=0;
if(t==='D1'&&op==='parcial'){ici=2.2;unknown.push('D1 Plan Parcial: se usa el techo ICI 2,20, no un índice otorgado; debe definirse por reparto.')}
if(dev||t==='MI')unknown.push('ICA diferencial no cuantificado: depende de cargas de Plan Parcial o PGHAB según corresponda.');
if(n('ica')>maxIca)msg.push('ICA solicitado supera el valor ordinario cuantificado: se limita al valor de la tabla; no se concede un ICA diferencial.');
if(n('icp')>0){
let allowed=cons?h==='pui'&&op!=='individual':ren?op!=='individual':false;
if(allowed&&!blocked.length){icp=n('icp');unknown.push('ICP ingresado únicamente como hipótesis, no como derecho aprobado.')}
else if(t==='C4'||dev)unknown.push('ICP por compra de derechos: no cuantificado sin acreditación del mecanismo.');
else msg.push('No se incorpora el ICP solicitado: no se ha configurado una vía habilitante aplicable.');
}
let k=limits.findIndex(x=>gross<=x),col=['uni','multi','otro','mixto'].indexOf(use),iomax=(t==='C1'?ioC1:ioOther)[k]?.[col];
if(iomax==null){blocked.push('Tipología no permitida en la tabla ordinaria de IO para este tamaño (art. 392).');iomax=0;}
let maxFloors=Infinity;
if(t==='C1'||t==='MI'){maxFloors=2;if(n('alt')>0&&h==='pui'){maxFloors=n('alt');unknown.push('Altura diferencial declarada, pendiente de verificar en instrumento habilitante.');}}
if(h==='verde'&&op==='individual')maxFloors=Math.min(maxFloors,2);
if(via==='estrecha')maxFloors=Math.min(maxFloors,3);
if(via==='doble')unknown.push('Art. 393 par. 1: altura de tres pisos en el tercio de profundidad hacia vía estrecha; el volumen uniforme se limita conservadoramente a tres pisos. No modela el escalonamiento.');
if(via==='doble')maxFloors=Math.min(maxFloors,3);
let floors=Math.max(1,Math.min(100,Math.floor(n('pisos')),maxFloors)),ic=ici+ica+icp,cap=ic*baseIC,foot=0,built=0;
let ep=0,priv=0,extra=0;
if(ren&&op!=='individual'){ep=anu*(t==='R1'?.10:.12);priv=anu*(t==='R1'?.06:.04);
if(util>anu-ep)blocked.push('El área útil declarada supera ANU menos cesión pública mínima. Revise balance de suelo.');
if(op==='manzana'&&icp>0){extra=ep*icp/(ici+maxIca);unknown.push('EPA ilustrativa usando ICP total = ICI + ICA máximo + incremento; la lectura literal con ICP incremental puede producir un resultado negativo. No es liquidación oficial.');if(util>anu-ep-extra)blocked.push('Área útil incompatible con la cesión pública adicional hipotética.');}}
if(blocked.length){q('out').innerHTML='<h4>Resultado · escenario no habilitado o inconsistente</h4>'+blocked.map(x=>'<p class="ex-msg">'+x+'</p>').join('')+unknown.concat(msg).map(x=>'<p>'+x+'</p>').join('');return}
const W=n('frente'),D=util/Math.max(W,.01),ante=n('ante'),width=n('ancho');
if(!W||!D||ante>=D){q('out').innerHTML='<p class="ex-msg">Dimensiones del lote útil o antejardín inconsistentes.</p>';return}
if(width<6&&via==='normal'||width>=6&&via==='estrecha'){q('out').innerHTML='<p class="ex-msg">La sección vial y el ancho ingresado se contradicen.</p>';return}
const lateral=i=>t==='C1'?(i<=3?2:4):(i<=5?0:i<=8?4:6);
const rear=i=>i<=3?3:i<=5?4.5:i<=8?6:7.5;
const retro=i=>width>=6&&width<=12.5?(i<=2?0:i<=5?2:4):0;
let levels=[],remain=cap,previous=null;
for(let i=1;i<=floors;i++){
const left=i<=n('coliz')?0:lateral(i),right=i<=n('colde')?0:lateral(i),back=rear(i),front=ante+retro(i);
let x0=left,x1=W-right,y0=front,y1=D-back;
if(previous){x0=Math.max(x0,previous.x0);x1=Math.min(x1,previous.x1);y0=Math.max(y0,previous.y0);y1=Math.min(y1,previous.y1);}
const env=Math.max(0,x1-x0)*Math.max(0,y1-y0),a=Math.min(env,remain,i===1?Math.min(baseIO*iomax,baseIO*n('io')/100):Infinity);
if(a<=.00001)break;
const factor=Math.sqrt(a/env);x1=x0+(x1-x0)*factor;y1=y0+(y1-y0)*factor;
const level={i,left,right,back,front,retro:retro(i),env,a,x0,x1,y0,y1};levels.push(level);previous=level;remain-=a;
}
foot=levels[0]?.a||0;built=levels.reduce((s,l)=>s+l.a,0);floors=levels.length;
const scale=Math.min(155/(W+D*.8),160/(D*.5+W*.4+floors*3||1)),iso=(x,y,z)=>[175+(x-y*.8)*scale,220+(x*.4+y*.5-z)*scale],poly=(ps,c)=>'<polygon points="'+ps.map(p=>iso(...p).join(',')).join(' ')+'" fill="'+c+'" stroke="#fff" stroke-width=".8"/>';
let plot=poly([[0,0,0],[W,0,0],[W,D,0],[0,D,0]],'#c7d8b8')+poly([[0,0,0],[W,0,0],[W,-3,0],[0,-3,0]],'#899697');
if(ante>0)plot+=poly([[0,0,0],[W,0,0],[W,ante,0],[0,ante,0]],'#a3c58c');
for(const l of levels){const {x0,x1,y0,y1,i}=l,z=(i-1)*3,Z=i*3;plot+=poly([[x0,y1,z],[x1,y1,z],[x1,y1,Z],[x0,y1,Z]],'#7494a9')+poly([[x1,y0,z],[x1,y1,z],[x1,y1,Z],[x1,y0,Z]],'#4f718a')+poly([[x0,y0,Z],[x1,y0,Z],[x1,y1,Z],[x0,y1,Z]],'#b9d0da');}
const ps=Math.min(250/W,180/D),rect=(x,y,w,h,c)=>'<rect x="'+(25+x*ps)+'" y="'+(25+y*ps)+'" width="'+w*ps+'" height="'+h*ps+'" fill="'+c+'" stroke="#fff" stroke-width="1"/>';
let plan=rect(0,0,W,D,'#c7d8b8')+rect(0,-3,W,3,'#899697');if(ante>0)plan+=rect(0,0,W,ante,'#a3c58c');
for(const l of levels)plan+=rect(l.x0,l.y0,l.x1-l.x0,l.y1-l.y0,l.i===1?'#7494a9':'#b9d0da');
const levelTable='<h4>Desglose por piso · arts. 402–404</h4><div style="overflow:auto"><table><thead><tr><th>Piso</th><th>Izq. / der.</th><th>Posterior</th><th>Retroceso</th><th>Área modelada</th></tr></thead><tbody>'+levels.map(l=>'<tr><td>'+l.i+'</td><td>'+fmt(l.left)+' / '+fmt(l.right)+' m</td><td>'+fmt(l.back)+' m</td><td>'+fmt(l.retro)+' m</td><td>'+fmt(l.a)+' m²</td></tr>').join('')+'</tbody></table></div>';
unknown.push('El rectángulo representa el área útil, no la manzana completa. La profundidad se deriva del área útil/frente. Se adopta una forma anidada que no optimiza el aprovechamiento; los aislamientos posteriores se aplican conservadoramente por nivel. El empate supone colindantes legales y continuidad consolidada (art. 403 par. 2).');
if(n('coliz')||n('colde'))unknown.push('Empate volumétrico activado por declaración del usuario; no acredita legalidad ni condiciones del entorno.');
if(op==='manzana')unknown.push('Las precisiones volumétricas del art. 620 par. 1 requieren aprobación; se muestran las reglas ordinarias, no se conceden excepciones automáticamente.');
if(!floors)msg.push('No queda superficie edificable en el rectángulo bajo estos parámetros.');
q('out').innerHTML='<h4>Resultado · '+(unknown.length?'escenario condicionado':'envolvente preliminar')+'</h4><div class="cards">'+row('ICI + ICA + ICP',fmt(ic))+row('Techo por IC',fmt(cap)+' m²')+row('IO ordinario máximo',fmt(iomax*100)+'%')+row('Huella modelada',fmt(foot)+' m²')+row('Pisos modelados',fmt(floors))+row('Construcción modelada',fmt(built)+' m²')+'</div><div class="ex-grid"><figure><svg viewBox="0 0 400 340" role="img" aria-label="Volumen conceptual">'+plot+'</svg><figcaption>Envolvente escalonada con pisos de referencia de 3 m, implantación conceptual.</figcaption><svg viewBox="0 0 300 235" role="img" aria-label="Planta del predio">'+plan+'</svg><figcaption>Planta: verde suelo libre, gris vía, azul huella y niveles superiores.</figcaption></figure><div><h4>Balance de superficies</h4><p>Área útil: '+fmt(util)+' m² · ANU: '+fmt(anu)+' m²</p><p>Base IO sin ocupar: '+fmt(baseIO-foot)+' m²</p><p>Potencial por IC no utilizado: '+fmt(Math.max(0,cap-built))+' m²</p>'+(ren&&op!=='individual'?'<p>Cesión pública mínima: '+fmt(ep)+' m²<br>Área privada de vocación pública: '+fmt(priv)+' m²<br>Cesión adicional hipotética: '+fmt(extra)+' m²</p>':'')+'</div></div>'+levelTable+unknown.concat(msg).map(x=>'<p class="ex-msg">'+x+'</p>').join('')+'<p class="caption">No se verifica admisibilidad específica del uso, dimensión normativa del antejardín, alturas particulares, cargas completas o condiciones prediales. IO usa la categoría de tamaño declarada; no incluye IO adicional mixto.</p>';
}
root.addEventListener('input',render);root.addEventListener('change',render);render();
})();