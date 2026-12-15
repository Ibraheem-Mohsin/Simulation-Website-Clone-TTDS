import {extraRenderers,extraDescription} from './extra-diagrams.mjs';
import {advancedRenderers,advancedDescription} from './advanced-diagrams.mjs';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const text=(x,y,t,cls='',extra='')=>`<text x="${x}" y="${y}" class="${cls}" ${extra}>${esc(t)}</text>`;
let previous=new Map(),current=new Map(),animate=true;
const defs=`<defs>
 <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(26)"><rect width="5" height="5" class="hatch-base"/><path d="M 0 0 L 0 5" class="hatch-line" stroke-width="1.8"/></pattern>
 <pattern id="grid" width="56" height="28" patternUnits="userSpaceOnUse"><path d="M0 14L28 0 56 14 28 28Z" fill="none" class="grid-stroke" stroke-width=".7"/></pattern>
 <radialGradient id="grid-fade"><stop offset="15%" stop-color="white"/><stop offset="100%" stop-color="black"/></radialGradient>
 <mask id="grid-mask"><rect width="640" height="540" fill="url(#grid-fade)"/></mask>
 <filter id="soft-shadow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="7"/></filter>
</defs>`;
function chip(x,y,label,kind='accent'){return `<g class="diagram-chip ${kind}"><rect x="${x}" y="${y-20}" width="${Math.max(60,String(label).length*7.2+24)}" height="30" rx="7"/>${text(x+12,y,label,'chip-text')}</g>`;}
function move(key,x,y){current.set(key,{x,y});const old=previous.get(key);return animate&&old&&(old.x!==x||old.y!==y)?`<animateTransform attributeName="transform" type="translate" from="${old.x} ${old.y}" to="${x} ${y}" dur="0.48s" fill="freeze"/>`:'';}
function cube(x,y,value,{active=false,done=false,dim=false,key='',small=false,index=null,height=43}={}){
 const k=key||`cube-${x}-${y}`;const motion=move(k,x,y),w=small?37:45,d=small?25:32,h=height;
 return `<g transform="translate(${x} ${y})" class="iso-cube ${active?'active':''} ${done?'done':''} ${dim?'dim':''}">${motion}
 <polygon class="cube-front" points="0,0 ${w},${w/2} ${w},${w/2+h} 0,${h}"/>
 <polygon class="cube-side" points="${w},${w/2} ${w+d},${w/2-d/2} ${w+d},${w/2-d/2+h} ${w},${w/2+h}"/>
 <polygon class="cube-top" points="0,0 ${d},${-d/2} ${w+d},${w/2-d/2} ${w},${w/2}"/>
 ${value===null?'':text(w/2,h/2+w/4+7,value,'cube-value',`transform="rotate(26 ${w/2} ${h/2+w/4+7})"`)}
 ${index===null?'':text(w/2,h+w/2+20,index,'cube-index')}
 ${active?`<circle cx="${d/2+w/2}" cy="${-d/4+w/4-8}" r="4" class="active-dot"/>`:''}</g>`;
}
function platform(x,y,n,step=54,dy=18){const w=n*step+18,h=n*dy;return `<g class="platform"><polygon class="platform-front" points="${x-10},${y} ${x+w-10},${y+h} ${x+w-10},${y+h+19} ${x-10},${y+19}"/><polygon class="platform-side" points="${x+w-10},${y+h} ${x+w+28},${y+h-20} ${x+w+28},${y+h-1} ${x+w-10},${y+h+19}"/><polygon class="platform-top" points="${x-10},${y} ${x+28},${y-20} ${x+w+28},${y+h-20} ${x+w-10},${y+h}"/></g>`;}
function row(values,x,y,{key='row',active=[],done=[],dimBefore=0,range,window,best,ids=[],pointer,small=false,step=54,dy=18,indices=true}={}){
 let content=platform(x,y+60,values.length,step,dy);
 if(window){const [l,r]=window;content+=`<path class="window-bracket" d="M${x+l*step-5} ${y+l*dy-30}l32 -17 ${step*(r-l)+52} ${dy*(r-l)+26} -32 17" fill="none"/>`;}
 values.forEach((v,i)=>{const dim=i<dimBefore||(range&&(i<range[0]||i>range[1]));content+=cube(x+i*step,y+i*dy,v,{key:`${key}-${ids[i]??i}`,active:active.includes(i)||(window&&i>=window[0]&&i<=window[1]),done:done.includes(i),dim,small,index:indices?i:null});});
 if(pointer!==undefined)content+=chip(x+pointer*step-5,y+pointer*dy-50,`index ${pointer}`);
 if(best)content+=text(x+15,y+values.length*dy+112,`Best window: indices ${best[0]}–${best[1]}`,'scene-caption');
 return content;
}
function arrayScene(s){const n=s.values.length,x=Math.max(35,290-n*29),y=220-n*7;let out='';if(s.target!==undefined)out+=chip(45,65,`Target: ${s.target}`);if(s.pending!==undefined)out+=chip(50,65,`Pending: ${s.pending}`);if(s.digit)out+=chip(45,65,`Digit place: ${s.digit}`);out+=row(s.values,x,y,s);out+=text(320,475,s.done?.length===n?'Every value is in its final position':s.window?'A fixed-width window moves across the row':s.target!==undefined?'Indices stay attached to positions':'One indexed cell, one stored value','scene-caption','text-anchor="middle"');return out;}
function mergeScene(s){let out='';const count=s.rows.length;const y0=count===1?190:count===2?125:95;const gap=count===3?120:165;s.rows.forEach((r,i)=>{out+=text(40,y0+i*gap-30,r.label,'row-label');out+=row(r.values,Math.max(40,285-r.values.length*25),y0+i*gap,{...r,key:`merge-${i}`,step:r.values.length>7?48:54,dy:15,indices:false});});return out;}
function radixScene(s){let out=chip(35,50,`Digit place: ${s.place}`);const top=s.values.map(v=>String(v).padStart(3,'0'));out+=row(top,55,85,{key:'radix-source',step:55,dy:13,indices:false,small:true});
 for(let b=0;b<10;b++){const x=34+b*60,y=325;out+=`<g><path d="M${x} ${y}h50v110h-50z" class="bucket"/>${text(x+25,y+133,b,'bucket-label','text-anchor="middle"')}`;s.buckets[b].forEach((v,i)=>{out+=`<rect x="${x+4}" y="${y+80-i*31}" width="42" height="27" rx="4" class="bucket-item"/>${text(x+25,y+99-i*31,v,'bucket-value','text-anchor="middle"')}`;});out+='</g>';}
 out+=text(320,510,'Buckets are read left to right; arrival order is preserved.','scene-caption','text-anchor="middle"');return out;
}
function kmpScene(s){const size=46,startX=35,startY=160;let out=chip(35,65,s.fallback?'Fallback: keep i fixed':s.found>=0?`Match starts at ${s.found}`:'Text and pattern');out+=text(35,125,'TEXT','row-label');
 [...s.text].forEach((v,k)=>{const matchStart=s.found>=0?s.found:s.i-s.j;const done=s.found>=0&&k>=matchStart&&k<matchStart+s.pattern.length;out+=`<g class="letter-cell ${k===s.i?'active':''} ${done?'done':''}"><rect x="${startX+k*size}" y="${startY}" width="40" height="44" rx="5"/>${text(startX+k*size+20,startY+29,v,'letter','text-anchor="middle"')}${text(startX+k*size+20,startY+65,k,'small-index','text-anchor="middle"')}</g>`;});
 const shift=Math.max(0,s.i-s.j);out+=text(35,270,'PATTERN','row-label');[...s.pattern].forEach((v,k)=>{const x=startX+(k+shift)*size;out+=`<g class="letter-cell pattern-cell ${k===s.j?'active':''}"><rect x="${x}" y="295" width="40" height="44" rx="5"/>${text(x+20,324,v,'letter','text-anchor="middle"')}</g>`;});
 if(!s.hideLps){out+=text(35,415,'PREFIX TABLE · LPS','row-label');s.lps.forEach((v,k)=>{out+=`<g class="lps-cell"><rect x="${35+k*size}" y="435" width="40" height="34" rx="5"/>${text(55+k*size,458,v,'lps-value','text-anchor="middle"')}</g>`;});}
 const px=startX+Math.min(s.i,s.text.length)*size+18;out+=`<path d="M${px} 139v16" class="pointer-line"/>${text(px,130,`i=${s.i}`,'pointer-label','text-anchor="middle"')}`;return out;
}
function matrixScene(s){let out='';const x0=255,y0=135,stepX=63,stepY=34;for(let r=0;r<s.grid.length;r++){for(let c=0;c<s.grid[r].length;c++){const x=x0+c*stepX-r*55,y=y0+c*stepY+r*34,active=s.selected&&s.selected[0]===r&&s.selected[1]===c,done=s.visited?.includes(r*4+c),near=s.neighbours?.some(p=>p[0]===r&&p[1]===c);out+=cube(x,y,s.grid[r][c],{key:`matrix-${r}-${c}`,active:active||near,done,index:null,height:20});if(active)out+=chip(x-18,y-40,`[${r}][${c}]`);}}
 out+=text(65,440,s.flat?'flat index = row × columns + column':'3 rows × 4 columns = 12 cells','scene-caption');if(s.flat)out+=chip(75,485,'1 × 4 + 2 = 6','dark');return out;}
function treeScene(s){let out='';const map=new Map(s.nodes.map(n=>[n.id,n])),positions=new Map();
 function layout(id,depth,lo,hi){const n=map.get(id);if(!n)return;positions.set(id,{x:(lo+hi)/2,y:105+depth*95});layout(n.left,depth+1,lo,(lo+hi)/2);layout(n.right,depth+1,(lo+hi)/2,hi);}layout(s.root,0,25,615);
 for(const n of s.nodes){const p=positions.get(n.id);if(!p)continue;for(const id of [n.left,n.right]){const q=positions.get(id);if(q){const active=s.path?.includes(n.id)&&s.path?.includes(id);out+=`<path d="M${p.x+5} ${p.y+52} L${q.x+5} ${q.y+6}" class="tree-edge ${active?'active':''}"/>`;}}}
 const sorted=s.nodes.filter(n=>positions.has(n.id)).sort((a,b)=>positions.get(a.id).y-positions.get(b.id).y);
 sorted.forEach(n=>{const p=positions.get(n.id),active=s.active?.includes(n.id),done=s.done?.includes(n.id);out+=`<ellipse cx="${p.x+8}" cy="${p.y+61}" rx="36" ry="10" class="node-shadow"/>`;out+=cube(p.x-22,p.y,n.v,{key:`node-${n.id}`,active,done,small:true,height:34});});
 if(s.pending!==undefined)out+=chip(35,55,`Search: ${s.pending}`);
 if(s.output?.length){const label=(s.outputLabel||'Output')+': '+s.output.join('  ');out+=`<rect x="40" y="465" width="560" height="44" rx="8" class="output-strip"/>${text(320,493,label,'output-text','text-anchor="middle"')}`;}else out+=text(320,500,s.caption||'Links describe the structure; highlighted nodes describe the step.','scene-caption','text-anchor="middle"');return out;}

export function diagram(scene,{reset=false,reducedMotion=false}={}){
 if(reset)previous=new Map();current=new Map();animate=!reducedMotion;
 const renderers={array:arrayScene,merge:mergeScene,radix:radixScene,kmp:kmpScene,matrix:matrixScene,tree:treeScene,...Object.fromEntries(Object.entries({...advancedRenderers,...extraRenderers}).map(([kind,render])=>[kind,s=>render(s,{text,cube,platform,chip,move})]))};
 const body=renderers[scene.kind](scene);previous=current;
 return `<svg class="lesson-svg" viewBox="0 0 640 540" role="img" aria-label="${esc(sceneDescription(scene))}" xmlns="http://www.w3.org/2000/svg">${defs}<rect width="640" height="540" fill="url(#grid)" mask="url(#grid-mask)"/>${body}</svg>`;
}
export function sceneDescription(s){const advanced=extraDescription(s)||advancedDescription(s);if(advanced)return advanced;if(s.kind==='array')return `Isometric row: ${s.values.map(v=>v===null?'empty':v).join(', ')}.${s.active?.length?' Highlighted indices: '+s.active.join(', ')+'.':''}`;if(s.kind==='tree')return `Tree with ${s.nodes.length} nodes.${s.output?.length?' Visit output: '+s.output.join(', ')+'.':''}`;if(s.kind==='kmp')return `KMP text ${s.text}, pattern ${s.pattern}, text pointer ${s.i}, pattern pointer ${s.j}.`;if(s.kind==='matrix')return 'Three by four matrix containing values 1 through 12.';if(s.kind==='radix')return `Radix digit place ${s.place}. Buckets: ${s.buckets.map((b,i)=>`${i}: ${b.join(', ')||'empty'}`).join('; ')}.`;return s.rows.map(r=>`${r.label}: ${r.values.map(v=>v??'empty').join(', ')}`).join('. ');}
