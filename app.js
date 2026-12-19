const BG='assets/formulario-oficial-2026.png';
const $=id=>document.getElementById(id),canvas=$('sheet'),ctx=canvas.getContext('2d');
const bg=new Image();bg.src=BG;
const SCALE=canvas.width/768;
function parseSetAndNumber(raw){
 // Reconoce abreviaturas de expansión (incluidos códigos con guion) y números de colección
 // como 128, TG05, GG12 o SV049 en los dos últimos campos.
 const m = raw.match(/^(.+?)\s+([A-Z0-9][A-Z0-9-]{1,7})\s+([A-Z]{0,4}\d+[A-Z]?)$/);
 if(!m) return {name:raw.trim(),set:'',number:'',hasSet:false};
 return {name:m[1].trim(),set:m[2],number:m[3],hasSet:true};
}
function normalizeCardName(name){
 return name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().replace(/\s+/g,' ').toLocaleLowerCase('en');
}
function groupByName(items){
 const grouped=new Map();
 for(const item of items){
  const key=normalizeCardName(item.name);
  if(grouped.has(key)) grouped.get(key).qty+=item.qty;
  else grouped.set(key,{qty:item.qty,name:item.name});
 }
 return [...grouped.values()];
}
const ACE_SPEC_NAMES=new Set([
 // Black & White era
 'Computer Search','Crystal Edge','Crystal Wall','Gold Potion','Dowsing Machine',
 'Scramble Switch','Victory Piece','Life Dew','Rock Guard','G Booster','G Scope',
 'Master Ball','Scoop Up Cyclone',
 // Scarlet & Violet era (including ACE SPEC Special Energy)
 'Awakening Drum',"Hero's Cape",'Maximum Belt','Prime Catcher','Reboot Pod',
 'Hyper Aroma','Secret Box','Survival Brace','Unfair Stamp','Dangerous Laser',
 'Neutralization Zone','Poké Vital A','Deluxe Bomb','Grand Tree','Sparkling Crystal',
 'Amulet of Hope','Brilliant Blender','Energy Search Pro','Megaton Blower',
 'Miracle Headset','Precious Trolley','Enriching Energy','Legacy Energy',
 'Neo Upper Energy','Max Rod','Treasure Tracker'
].map(normalizeCardName));
function isBasicEnergyName(name){
 const normalized=normalizeCardName(name);
 // Acepta nombres completos y la notación abreviada de las listas (por ejemplo, Basic {D} Energy).
 return /^(?:basic\s+)?(?:grass|fire|water|lightning|psychic|fighting|darkness|metal|fairy)\s+energy$/i.test(normalized)
  ||/^basic\s+\{[a-z]\}\s+energy$/i.test(normalized)
  ||/^energia\s+basica\s+(?:de\s+)?(?:planta|fuego|agua|rayo|psiquica|lucha|oscura|oscuridad|metal|metalica|hada)$/i.test(normalized);
}
function parseDeck(text){
 const out={
  pokemon:[],trainer:[],energy:[],validationEntries:[],
  declared:{pokemon:null,trainer:null,energy:null},
  issues:[],unparsed:[]
 };
 let section=null;
 const lines=text.split(/\r?\n/);
 for(let i=0;i<lines.length;i++){
  const raw=lines[i].trim();
  if(!raw)continue;

  // Acepta encabezados en inglés y español, con cantidad opcional.
  const header=raw.match(/^(pok[eé]mon|trainer|entrenador(?:es)?|energy|energ[ií]a(?:s)?)(?:\s*:\s*|\s+)?(\d+)?\s*$/i);
  if(header){
   const label=header[1].toLocaleLowerCase('es');
   section=/^pok/i.test(label)?'pokemon':/^(trainer|entrenador)/i.test(label)?'trainer':'energy';
   out.declared[section]=header[2]===undefined?null:Number(header[2]);
   continue;
  }
  if(/^(?:total\s+cards?|cartas\s+totales)\s*:/i.test(raw))continue;

  const cardLine=raw.match(/^(\d+)\s+(.+)$/);
  if(!cardLine){
   out.unparsed.push({line:i+1,text:raw,reason:'No se reconoce cantidad + nombre de carta.'});
   continue;
  }
  if(!section){
   out.unparsed.push({line:i+1,text:raw,reason:'La carta aparece antes de un encabezado de categoría.'});
   continue;
  }

  const qty=Number(cardLine[1]);
  const parsed=parseSetAndNumber(cardLine[2]);
  if(!Number.isSafeInteger(qty)||qty<1){
   out.unparsed.push({line:i+1,text:raw,reason:'Cantidad no válida.'});
   continue;
  }

  if(section==='pokemon'){
   if(!parsed.hasSet){
    out.issues.push({line:i+1,text:raw,reason:'Falta la expansión o el número de colección del Pokémon.'});
   }
   const item={qty,raw:cardLine[2],name:parsed.name,set:parsed.set,number:parsed.number,hasSet:parsed.hasSet};
   out.pokemon.push(item);
   out.validationEntries.push({...item,category:'pokemon',line:i+1});
  }else{
   const name=parsed.hasSet?parsed.name:cardLine[2].trim();
   const item={qty,name};
   out[section].push(item);
   out.validationEntries.push({...item,category:section,raw:cardLine[2],line:i+1});
  }
 }
 // En las tablas Trainer y Energy se agrupa por nombre; el registro sin agrupar
 // se conserva aparte para validar límites incluso entre impresiones distintas.
 out.trainer=groupByName(out.trainer);
 out.energy=groupByName(out.energy);
 return out;
}
function sum(items){return items.reduce((n,item)=>n+item.qty,0)}
function text(t,x,y,size=8,bold=false,align='left'){
 ctx.save();ctx.fillStyle='#111';ctx.font=(bold?'bold ':'')+(size*SCALE)+'px Arial';ctx.textAlign=align;ctx.textBaseline='middle';ctx.fillText(String(t),x*SCALE,y*SCALE);ctx.restore();
}
function fit(t,x,y,max,size=8,bold=false){
 ctx.save();let s=size;ctx.font=(bold?'bold ':'')+(s*SCALE)+'px Arial';while(ctx.measureText(t).width>max*SCALE&&s>5){s-=.3;ctx.font=(bold?'bold ':'')+(s*SCALE)+'px Arial'}ctx.fillStyle='#111';ctx.textBaseline='middle';ctx.fillText(t,x*SCALE,y*SCALE);ctx.restore();
}
function markCheckbox(x,y){
 // El formulario oficial ya contiene el cuadrado vacío. Esta marca se dibuja
 // dentro de su área interior, con coordenadas centradas sobre la casilla.
 ctx.save();ctx.strokeStyle='#111';ctx.lineWidth=0.9*SCALE;ctx.lineCap='round';ctx.lineJoin='round';
 ctx.beginPath();ctx.moveTo((x-2.0)*SCALE,(y-0.1)*SCALE);ctx.lineTo((x-0.55)*SCALE,(y+1.35)*SCALE);ctx.lineTo((x+2.0)*SCALE,(y-2.0)*SCALE);ctx.stroke();ctx.restore();
}
function getPlayerChecks(){
 const errors=[],warnings=[];
 const player=$('player').value.trim();
 const playerId=$('pid').value.trim();
 const dob=$('dob').value;
 const division=$('division').value;
 const format=$('format').value;
 if(!format)errors.push('Selecciona el formato del torneo (Standard o Expanded).');
 if(!player)errors.push('Falta el nombre del jugador.');
 if(!playerId)errors.push('Falta el Player ID.');
 if(!dob)errors.push('Falta la fecha de nacimiento.');
 else{
  const [year,month,day]=dob.split('-').map(Number);
  const date=new Date(year,month-1,day);
  const valid=date.getFullYear()===year&&date.getMonth()===month-1&&date.getDate()===day;
  const today=new Date();today.setHours(0,0,0,0);
  if(!valid)errors.push('La fecha de nacimiento no es válida.');
  else if(date>today)errors.push('La fecha de nacimiento no puede estar en el futuro.');
  else{
   let expected='Masters Division';
   if(year>=2014)expected='Junior Division';
   else if(year>=2010)expected='Senior Division';
   if(division!==expected)warnings.push(`La división seleccionada (${division}) no coincide con la sugerida por el formulario 2026 (${expected}). Revisa si el cambio manual es intencional.`);
  }
 }
 if(!division)errors.push('Falta seleccionar la división.');
 return {errors,warnings};
}
function getDeckChecks(g){
 const errors=[],warnings=[];
 const total=sum(g.pokemon)+sum(g.trainer)+sum(g.energy);
 if(total!==60)errors.push(`El mazo suma ${total} ${total===1?'carta':'cartas'}; debe tener exactamente 60.`);
 for(const key of ['pokemon','trainer','energy']){
  const declared=g.declared[key];
  const parsedRows=g.validationEntries.filter(item=>item.category===key).length;
  if(declared!==null&&declared!==sum(g[key])&&declared!==parsedRows){
   const label=key==='pokemon'?'Pokémon':key==='trainer'?'Entrenador':'Energía';
   errors.push(`${label}: el encabezado indica ${declared}, pero se leyeron ${sum(g[key])} cartas en ${parsedRows} filas.`);
  }
 }
 if(g.pokemon.length>10)errors.push(`Pokémon: ${g.pokemon.length} filas; el formulario admite 10.`);
 if(g.trainer.length>18)errors.push(`Trainer: ${g.trainer.length} filas después de agrupar; el formulario admite 18.`);
 if(g.energy.length>4)errors.push(`Energy: ${g.energy.length} filas después de agrupar; el formulario admite 4.`);
 for(const issue of g.issues)errors.push(`Línea ${issue.line}: ${issue.reason}`);
 for(const issue of g.unparsed)errors.push(`Línea ${issue.line}: ${issue.reason}`);

 // Límite general de cuatro copias por nombre, contando impresiones distintas.
 const copies=new Map();
 for(const item of g.validationEntries){
  if(item.category==='energy'&&isBasicEnergyName(item.name))continue;
  const key=normalizeCardName(item.name);
  const current=copies.get(key)||{name:item.name,qty:0};
  current.qty+=item.qty;
  copies.set(key,current);
 }
 for(const item of copies.values()){
  if(item.qty>4)errors.push(`${item.name}: ${item.qty} copias; el máximo general es 4.`);
 }

 // ACE SPEC: una sola en todo el mazo, sea Trainer o Special Energy.
 const aceCards=g.validationEntries.filter(item=>ACE_SPEC_NAMES.has(normalizeCardName(item.name)));
 const aceTotal=aceCards.reduce((n,item)=>n+item.qty,0);
 if(aceTotal>1){
  const names=[...new Set(aceCards.map(item=>item.name))].join(', ');
  errors.push(`ACE SPEC: se detectaron ${aceTotal} copias (${names}); el máximo es 1 en todo el mazo.`);
 }

 // Pokémon Radiante: máximo una copia en total (no una de cada nombre).
 const radiant=g.validationEntries.filter(item=>item.category==='pokemon'&&(/^(radiant|radiante)\s+/i.test(item.name)||/\s+(radiant|radiante)$/i.test(item.name)));
 const radiantTotal=radiant.reduce((n,item)=>n+item.qty,0);
 if(radiantTotal>1){
  errors.push(`Pokémon Radiante: se detectaron ${radiantTotal} copias en total; el máximo es 1.`);
 }
 return {errors,warnings,total};
}
function setStatus(g,deckChecks,playerChecks){
 const summary=`Leídas: ${sum(g.pokemon)} Pokémon (${g.pokemon.length} filas), ${sum(g.trainer)} Trainer (${g.trainer.length} filas), ${sum(g.energy)} Energy (${g.energy.length} filas). Total: ${deckChecks.total}/60.`;
 const errors=[...deckChecks.errors,...playerChecks.errors];
 const warnings=[...deckChecks.warnings,...playerChecks.warnings];
 const parts=[summary];
 if(errors.length)parts.push('ERRORES:\n• '+errors.join('\n• '));
 else parts.push('Validaciones superadas. El formulario está listo para exportar.');
 if(warnings.length)parts.push('ADVERTENCIAS:\n• '+warnings.join('\n• '));
 $('status').textContent=parts.join('\n\n');
 $('status').style.color=errors.length?'#b42318':warnings.length?'#8a5800':'#176b3a';
}
function draw(){
 if(!bg.complete)return;
 ctx.clearRect(0,0,canvas.width,canvas.height);ctx.drawImage(bg,0,0,canvas.width,canvas.height);
 const g=parseDeck($('deck').value);
 // Player information in the official form's existing blank lines.
 fit($('player').value,108,102,245,10.5);
 text($('pid').value,350,102,10);
 const d=$('dob').value;
 if(d){
  const [yy,mm,dd]=d.split('-');
  fit(mm,634,99,18,7.5,true);
  fit(dd,664,99,18,7.5,true);
  fit(yy,694,99,34,7.5,true);
 }
 const fmt=$('format').value;
 if(fmt==='Standard')markCheckbox(193.2,67.8);
 if(fmt==='Expanded')markCheckbox(257.0,67.8);
 const div=$('division').value;
 if(div==='Junior Division')markCheckbox(478,148);
 if(div==='Senior Division')markCheckbox(478,165);
 if(div==='Masters Division')markCheckbox(478,182);
 const drawRows=(items,kind,startY,rowGap,maxRows)=>{
  items.slice(0,maxRows).forEach((item,i)=>{
   const y=startY+i*rowGap;
   text(item.qty,337,y,8.5,true);
   if(kind==='pokemon'){
    fit(item.name,375,y,220,8.5,true);
    text(item.set,603,y,8,true);
    text(item.number,643,y,8,true);
   }else fit(item.name,375,y,425,8.5,true);
  });
 };
 drawRows(g.pokemon,'pokemon',247,16.6,10);
 drawRows(g.trainer,'trainer',480,16.8,18);
 drawRows(g.energy,'energy',844,16.8,4);

 if(!$('deck').value.trim()){
  $('status').textContent='Pega una lista de mazo para comenzar. Se revisarán el total, las copias, las cartas especiales y los datos del jugador.';
  $('status').style.color='#475569';
  return;
 }
 const deckChecks=getDeckChecks(g);
 const playerChecks=getPlayerChecks();
 setStatus(g,deckChecks,playerChecks);
}
function exportIsSafe(){
 const g=parseDeck($('deck').value);
 const deckChecks=getDeckChecks(g);
 const playerChecks=getPlayerChecks();
 setStatus(g,deckChecks,playerChecks);
 return deckChecks.errors.length===0&&playerChecks.errors.length===0;
}
function crc32(bytes){
 let crc=0xffffffff;
 for(let i=0;i<bytes.length;i++){
  crc^=bytes[i];
  for(let bit=0;bit<8;bit++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);
 }
 return (crc^0xffffffff)>>>0;
}
function writeUint32(view,offset,value){view.setUint32(offset,value>>>0,false)}
async function addPngDpi(blob,dpi=300){
 const input=new Uint8Array(await blob.arrayBuffer());
 // A canvas PNG starts with the 8-byte signature followed by the 13-byte IHDR chunk.
 if(input.length<33||input[0]!==137||input[1]!==80||input[2]!==78||input[3]!==71)throw new Error('El navegador no generó un PNG válido.');
 let offset=8,ihdrEnd=-1;
 while(offset+12<=input.length){
  const length=((input[offset]<<24)|(input[offset+1]<<16)|(input[offset+2]<<8)|input[offset+3])>>>0;
  const type=String.fromCharCode(input[offset+4],input[offset+5],input[offset+6],input[offset+7]);
  const end=offset+12+length;
  if(end>input.length)throw new Error('El PNG generado está incompleto.');
  if(type==='IHDR')ihdrEnd=end;
  if(type==='IEND')break;
  offset=end;
 }
 if(ihdrEnd<0)throw new Error('No se encontró la cabecera IHDR del PNG.');
 // One pixel per meter unit is stored as an integer; 300 DPI = 11,811 px/m.
 const ppm=Math.round(dpi/0.0254);
 const chunk=new Uint8Array(21);const view=new DataView(chunk.buffer);
 writeUint32(view,0,9);
 chunk.set([112,72,89,115],4); // pHYs
 writeUint32(view,8,ppm);writeUint32(view,12,ppm);chunk[16]=1;
 writeUint32(view,17,crc32(chunk.subarray(4,17)));
 const output=new Blob([input.subarray(0,ihdrEnd),chunk,input.subarray(ihdrEnd)],{type:'image/png'});
 return output;
}
async function exportPNG(){
 draw();if(!exportIsSafe())return;
 try{
  const source=await new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('No se pudo generar la imagen.')),'image/png'));
  const png=await addPngDpi(source,300);
  const url=URL.createObjectURL(png);const a=document.createElement('a');
  a.download='lista-pokemon-tcg-2026.png';a.href=url;document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1500);
  $('status').textContent+='\nPNG generado: 2481 × 3508 px, metadatos de 300 DPI.';
 }catch(error){$('status').textContent+='\nNo se pudo generar el PNG: '+error.message;}
}
function printPDF(){draw();if(!exportIsSafe())return;window.print()}
function autoDivision(){
 const v=$('dob').value;if(!v)return;
 const year=Number(v.slice(0,4));
 // Age division criteria printed on the supplied 2026 form.
 if(year>=2014)$('division').value='Junior Division';
 else if(year>=2010&&year<=2013)$('division').value='Senior Division';
 else if(year<=2009)$('division').value='Masters Division';
 draw();
}
$('update').onclick=draw;$('png').onclick=exportPNG;$('pdf').onclick=printPDF;
$('dob').addEventListener('change',autoDivision);
['player','pid','format','division','deck'].forEach(id=>$(id).addEventListener('input',draw));
['format','division'].forEach(id=>$(id).addEventListener('change',draw));
bg.onload=draw;