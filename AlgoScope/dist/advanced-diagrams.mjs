const safe=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const centered='text-anchor="middle"';

function hashScene(s,{text,cube,platform,chip}){
 const n=s.capacity,spacing=n<=5?92:70,x0=n<=5?72:46,y0=205,dy=20;let out='';
 if(s.key!==undefined)out+=chip(35,55,`Key: ${s.key}`);
 if(s.formula)out+=chip(s.key===undefined?35:170,55,s.formula,'dark');
 out+=platform(x0,y0+59,n,spacing,dy);
 for(let index=0;index<n;index++){
  const x=x0+index*spacing,y=y0+index*dy,entries=s.buckets[index],active=s.activeBuckets?.includes(index);
  if(!entries.length)out+=cube(x,y+26,null,{small:true,height:12,active,key:`hash-empty-${index}`});
  entries.forEach((entry,j)=>{const yy=y-j*56;if(j)out+=`<path d="M${x+20} ${yy+45}v22" class="chain-link"/>`;out+=`<g class="hash-entry ${entry.state==='deleted'?'deleted':''}">${cube(x,yy,entry.key,{small:true,height:34,active:entry.key===s.activeKey||(active&&entries.length===1),key:`hash-key-${entry.key}`})}</g>`;});
  out+=text(x+18,y+100,index,'bucket-label',centered);
  if(entries.length===1&&entries[0].value!==undefined&&entries[0].value!==entries[0].key)out+=text(x+18,y+123,entries[0].value,'hash-value',centered);
 }
 if(s.probePath?.length)out+=chip(65,458,`Probe slots: ${s.probePath.join(' → ')}`,'dark');
 else out+=text(320,480,s.mode==='probing'?'One entry per slot; follow the probe sequence.':'A bucket may hold a chain of distinct keys.','scene-caption',centered);
 return out;
}

function rehashScene(s,{text,cube,platform,chip}){
 let out=chip(35,45,s.pending===undefined?'Resize: capacity 5 → 10':`Pending key: ${s.pending}`);
 const draw=(slots,y,label,ghost)=>{const n=slots.length,spacing=45,x0=(640-(n*spacing+25))/2;out+=text(45,y-28,label,'row-label');out+=platform(x0,y+47,n,spacing,12);slots.forEach((entry,i)=>{const x=x0+i*spacing,yy=y+i*12;out+=cube(x,yy+(entry?0:20),entry?.key??null,{small:true,height:entry?28:8,key:`${ghost?'old':'new'}-${entry?.key??'empty-'+i}`,active:entry&&s.activeKeys.includes(entry.key),dim:ghost&&!!s.newSlots});out+=text(x+17,yy+78,i,'bucket-label',centered);});return{x0,spacing,y};};
 const old=draw(s.oldSlots,105,'OLD TABLE · 5 SLOTS',true);
 if(s.newSlots){const fresh=draw(s.newSlots,305,'NEW TABLE · 10 SLOTS',false);for(const entry of s.oldSlots.filter(Boolean)){const from=s.oldSlots.findIndex(e=>e?.key===entry.key),to=s.newSlots.findIndex(e=>e?.key===entry.key);if(to>=0&&s.activeKeys.includes(entry.key)){const x1=old.x0+from*45+20,y1=old.y+from*12+82,x2=fresh.x0+to*45+20,y2=fresh.y+to*12-20;out+=`<path d="M${x1} ${y1}Q${(x1+x2)/2+30} ${(y1+y2)/2} ${x2} ${y2}" class="rehash-link"/>`;}}}
 out+=text(320,518,'Recompute with the new capacity, then follow the collision rule.','scene-caption',centered);return out;
}

function collectionScene(s,{text,chip}){
 let out=text(165,105,'SET · UNIQUE KEYS','row-label',centered)+text(470,105,'MAP · KEY → VALUE','row-label',centered);
 out+=`<path d="M312 120v278" class="collection-divider"/>`;
 s.keys.forEach((key,i)=>{const y=139+i*78,active=key===s.activeKey;out+=`<g class="collection-card ${active?'active':''}"><rect x="55" y="${y}" width="220" height="57" rx="10"/><path d="m71 ${y+23} 11-6 11 6-11 6z" class="collection-glyph"/>${text(111,y+35,key,'collection-key')}</g>`;});
 if(s.entries.length)s.entries.forEach(([key,value],i)=>{const y=139+i*78;out+=`<g class="collection-card ${key===s.activeKey?'active':''}"><rect x="360" y="${y}" width="225" height="57" rx="10"/>${text(385,y+35,key,'collection-key')}<rect x="514" y="${y+12}" width="48" height="33" rx="6" class="collection-count"/>${text(538,y+35,value,'collection-key',centered)}</g>`;});else out+=text(470,252,'A set needs no value column.','scene-caption',centered);
 if(s.query)out+=chip(95,450,s.query);
 if(s.stream){out+=text(48,443,'INPUT STREAM','row-label');s.stream.forEach((key,i)=>{out+=`<g class="stream-item"><rect x="${48+i*91}" y="465" width="78" height="34" rx="7"/>${text(87+i*91,488,key,'stream-label',centered)}</g>`;});}
 return out;
}

function intervalScene(s,{text,chip}){
 const max=Math.max(...s.intervals.map(i=>i.end)),min=Math.min(0,...s.intervals.map(i=>i.start)),scale=480/(max-min),x=value=>95+(value-min)*scale;let out=chip(35,40,s.rule||'One room · equal-value requests','dark');
 for(let value=min;value<=max;value++){const xx=x(value);out+=`<path d="M${xx} 78v350" class="interval-guide"/>${text(xx,70,value,'small-index',centered)}`;}
 s.intervals.forEach((item,i)=>{const y=95+i*47,x1=x(item.start),x2=x(item.end),selected=s.selected.includes(item.id),rejected=s.rejected.includes(item.id),current=s.current===item.id;out+=text(51,y+23,item.id,'interval-id',centered);out+=`<g class="interval-bar ${selected?'accepted':''} ${rejected?'rejected':''} ${current?'current':''}"><path d="M${x1} ${y+5} ${x1+7} ${y}H${x2+7}l-7 5Z" class="interval-top"/><rect x="${x1}" y="${y+5}" width="${x2-x1}" height="24" rx="3"/><path d="M${x2} ${y+5}l7-5v24l-7 5Z" class="interval-side"/>${text((x1+x2)/2,y+22,`${item.start}–${item.end}`,'interval-range',centered)}</g>`;});
 if(Number.isFinite(s.lastFinish)){const xx=x(s.lastFinish);out+=`<path d="M${xx} 79v362" class="finish-marker"/>${text(xx,462,`finish ${s.lastFinish}`,'pointer-label',centered)}`;}
 out+=text(320,505,`Selected: ${s.selected.join(', ')||'none yet'} · ${s.selected.length} request${s.selected.length===1?'':'s'}`,'scene-caption',centered);return out;
}

function huffmanScene(s,{text,cube,chip}){
 const map=new Map(s.nodes.map(n=>[n.id,n])),positions=new Map(),orderedLeaves=[];
 function leaves(id){const n=map.get(id);if(n.symbol!==undefined)orderedLeaves.push(id);else{leaves(n.left);leaves(n.right);}}
 s.roots.forEach(leaves);const count=orderedLeaves.length;
 orderedLeaves.forEach((id,index)=>positions.set(id,{x:count===1?320:56+index*(526/(count-1)),y:350,height:0}));
 function place(id){if(positions.has(id))return positions.get(id);const n=map.get(id),l=place(n.left),r=place(n.right),height=Math.max(l.height,r.height)+1,p={x:(l.x+r.x)/2,y:350-height*65,height};positions.set(id,p);return p;}s.roots.forEach(place);
 let out=chip(25,40,`Queue weights: ${s.roots.map(id=>map.get(id).weight).join(' · ')}`,'dark');
 for(const n of s.nodes){if(n.symbol!==undefined)continue;const p=positions.get(n.id);[n.left,n.right].forEach((id,index)=>{const q=positions.get(id),active=s.active.includes(n.id)&&s.active.includes(id);out+=`<path d="M${p.x+2} ${p.y+38}L${q.x+2} ${q.y+4}" class="tree-edge ${active?'active':''}"/>`;if(s.showBits)out+=text((p.x+q.x)/2+(index?10:-10),(p.y+q.y)/2+16,index,'huffman-bit',centered);});}
 [...s.nodes].sort((a,b)=>positions.get(a.id).y-positions.get(b.id).y).forEach(n=>{const p=positions.get(n.id);out+=cube(p.x-19,p.y,n.weight,{small:true,height:27,key:`huffman-${n.id}`,active:s.active.includes(n.id)});if(n.symbol!==undefined)out+=text(p.x+4,414,n.symbol,'huffman-symbol',centered);});
 if(s.codes){Object.entries(s.codes).forEach(([symbol,code],i)=>{const x=38+(i%3)*202,y=438+Math.floor(i/3)*35;out+=`<g class="codebook-item"><rect x="${x}" y="${y}" width="184" height="28" rx="6"/>${text(x+12,y+19,`${symbol}   ${code}`,'codebook-text')}</g>`;});}
 else out+=text(320,474,'A parent’s weight is the sum of both children.','scene-caption',centered);
 if(s.message)out+=text(320,529,`${s.message} → ${s.bits}`,'scene-caption',centered);return out;
}

export const advancedRenderers={hash:hashScene,rehash:rehashScene,collections:collectionScene,intervals:intervalScene,huffman:huffmanScene};
export function advancedDescription(s){
 if(s.kind==='hash')return `Hash table with ${s.capacity} buckets. ${s.buckets.map((entries,i)=>`Bucket ${i}: ${entries.map(e=>e.state==='deleted'?'deleted marker':e.value!==undefined&&e.value!==e.key?`${e.key} maps to ${e.value}`:e.key).join(', ')||'empty'}`).join('. ')}.${s.probePath?' Probe sequence '+s.probePath.join(', ')+'.':''}`;
 if(s.kind==='rehash')return `Rehashing from ${s.oldSlots.length} slots to ${s.newSlots?.length??'a larger number of'} slots.${s.newSlots?' New table: '+s.newSlots.map((e,i)=>`${i}: ${e?.key??'empty'}`).join(', '):''}`;
 if(s.kind==='collections')return `Set keys: ${s.keys.join(', ')}. Map entries: ${s.entries.map(([k,v])=>`${k}: ${v}`).join(', ')||'none yet'}.`;
 if(s.kind==='intervals')return `Interval requests ${s.intervals.map(i=>`${i.id} from ${i.start} to ${i.end}`).join(', ')}. Selected: ${s.selected.join(', ')||'none'}.`;
 if(s.kind==='huffman')return `Huffman forest with ${s.roots.length} tree${s.roots.length===1?'':'s'}; root weights ${s.roots.map(id=>s.nodes.find(n=>n.id===id).weight).join(', ')}.${s.codes?' Codes: '+Object.entries(s.codes).map(([k,v])=>`${k}: ${v}`).join(', '):''}`;
 return null;
}
