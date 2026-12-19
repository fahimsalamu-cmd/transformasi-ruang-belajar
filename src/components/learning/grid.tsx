import { useEffect, useRef, useState } from 'react';
import { Minus, Plus, Maximize2 } from 'lucide-react';
import { coord, line, type Point, type ObjectKind } from '@/lib/geometry';
type View={z:number;x:number;y:number};
export function Grid({points,object,image,target=[]}:{points:Point[];object:ObjectKind;image:Point[];target?:Point[]}){
 const ref=useRef<SVGSVGElement>(null);const [view,setView]=useState<View>({z:1,x:0,y:0});const current=useRef(view);current.current=view;
 const pointers=useRef(new Map<number,Point>());const previous=useRef<{center:Point;distance:number}|null>(null);
 const anchorZoom=(old:View,factor:number,px:number,py:number)=>{const z=Math.max(1,Math.min(4,old.z*factor)),k=z/old.z;return {z,x:px-(px-old.x)*k,y:py-(py-old.y)*k};};
 useEffect(()=>{const el=ref.current;if(!el)return;const wheel=(e:WheelEvent)=>{e.preventDefault();const rect=el.getBoundingClientRect(),dy=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?100:1);setView(old=>anchorZoom(old,Math.exp(-dy*.0015),(e.clientX-rect.left)*500/rect.width,(e.clientY-rect.top)*500/rect.height));};el.addEventListener('wheel',wheel,{passive:false});return()=>el.removeEventListener('wheel',wheel);},[]);
 const pos=(e:React.PointerEvent<SVGSVGElement>):Point=>{const r=e.currentTarget.getBoundingClientRect();return [(e.clientX-r.left)*500/r.width,(e.clientY-r.top)*500/r.height];};
 const gesture=()=>{const p=[...pointers.current.values()];const a=p[0],b=p[1];if(!a)return null;return {center:b?[(a[0]+b[0])/2,(a[1]+b[1])/2] as Point:a,distance:b?Math.hypot(a[0]-b[0],a[1]-b[1]):0};};
 const xy=([x,y]:Point):Point=>[250+x*10,250-y*10];
 const labelPositions=(ps:Point[],label:string)=>{
  const candidates=[7,18,32,48,68].flatMap(radius=>[
   {dx:radius,dy:-7,anchor:'start' as const},{dx:-radius,dy:-7,anchor:'end' as const},
   {dx:radius,dy:16,anchor:'start' as const},{dx:-radius,dy:16,anchor:'end' as const},
   {dx:0,dy:-(radius+3),anchor:'middle' as const},{dx:0,dy:radius+9,anchor:'middle' as const},
   {dx:radius,dy:4,anchor:'start' as const},{dx:-radius,dy:4,anchor:'end' as const},
  ]);
  const placed:{left:number;right:number;top:number;bottom:number}[]=[];
  return ps.map((p,i)=>{
   const [x,y]=xy(p);const screenX=x*view.z+view.x,screenY=y*view.z+view.y;
   const text=`${'ABCD'[i]??'P'}${label} ${coord(p)}`,width=text.length*6.3;
   let best:{dx:number;dy:number;anchor:'start'|'middle'|'end';box:{left:number;right:number;top:number;bottom:number}}|null=null;
   let fewest=Number.POSITIVE_INFINITY;
   for(const candidate of candidates){
    const anchorX=screenX+candidate.dx;
    const left=candidate.anchor==='start'?anchorX:candidate.anchor==='end'?anchorX-width:anchorX-width/2;
    const box={left:left-3,right:left+width+3,top:screenY+candidate.dy-13,bottom:screenY+candidate.dy+4};
    const conflicts=placed.filter(other=>box.left<other.right&&box.right>other.left&&box.top<other.bottom&&box.bottom>other.top).length;
    if(conflicts<fewest){best={...candidate,box};fewest=conflicts;}
    if(conflicts===0)break;
   }
   const position=best??{dx:7,dy:-7,anchor:'start' as const,box:{left:screenX,right:screenX+width,top:screenY-20,bottom:screenY}};
   placed.push(position.box);
   return {x:(screenX+position.dx-view.x)/view.z,y:(screenY+position.dy-view.y)/view.z,anchor:position.anchor};
  });
 };
 function shape(ps:Point[],color:string,label:string){
  if(!ps.length)return null;
  let segment:Point[]=[];
  if(object==='Garis') {const [a,b,c]=line(ps);if(Math.abs(b)>1e-9){for(const x of [-20,20]){const y=(-c-a*x)/b;if(y>=-20&&y<=20)segment.push([x,y]);}}if(Math.abs(a)>1e-9){for(const y of [-20,20]){const x=(-c-b*y)/a;if(x>=-20&&x<=20)segment.push([x,y]);}}segment=segment.filter((p,i,all)=>all.findIndex(q=>Math.hypot(p[0]-q[0],p[1]-q[1])<1e-7)===i);}
  const ends=segment.length>=2?segment:[];
  const labels=labelPositions(ps,label);
  return <g className={color}>{object==='Garis'&&ends[0]&&ends[1]?<line x1={xy(ends[0])[0]} y1={xy(ends[0])[1]} x2={xy(ends[1])[0]} y2={xy(ends[1])[1]} className="shape-line"/>:object!=='Titik'&&object!=='Garis'?<polygon points={ps.map(p=>xy(p).join(',')).join(' ')} className="shape-polygon"/>:null}{ps.map((p,i)=>{const [x,y]=xy(p),position=labels[i];return <g key={i}><circle cx={x} cy={y} r={3.5/view.z}/><text x={position?.x??x+6/view.z} y={position?.y??y-7/view.z} textAnchor={position?.anchor??'start'} fontSize={11/view.z} className="point-label">{'ABCD'[i]??'P'}{label} {coord(p)}</text></g>;})}</g>;
 }
 return <div className="grid-card"><div className="grid-heading"><span>Bidang koordinat Kartesius</span><span className="grid-range">−20 sampai 20</span></div><svg ref={ref} viewBox="0 0 500 500" role="img" aria-label="Bidang koordinat bangun asal dan bayangan" onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);pointers.current.set(e.pointerId,pos(e));previous.current=gesture();}} onPointerMove={e=>{if(!pointers.current.has(e.pointerId))return;pointers.current.set(e.pointerId,pos(e));const now=gesture(),old=previous.current;if(now&&old)setView(v=>{const moved={...v,x:v.x+now.center[0]-old.center[0],y:v.y+now.center[1]-old.center[1]};return old.distance&&now.distance?anchorZoom(moved,now.distance/old.distance,...now.center):moved;});previous.current=now;}} onPointerUp={e=>{pointers.current.delete(e.pointerId);previous.current=gesture();}} onPointerCancel={e=>{pointers.current.delete(e.pointerId);previous.current=gesture();}} className="coordinate-grid"><defs><clipPath id="plot-clip"><rect x="50" y="50" width="400" height="400"/></clipPath></defs><g clipPath="url(#plot-clip)"><g transform={`translate(${view.x} ${view.y}) scale(${view.z})`}>{Array.from({length:41},(_,i)=>i-20).map(n=><g key={n}><line x1={250+n*10} y1="50" x2={250+n*10} y2="450" className={n===0?'axis':n%5===0?'major-grid':'minor-grid'}/><line x1="50" y1={250-n*10} x2="450" y2={250-n*10} className={n===0?'axis':n%5===0?'major-grid':'minor-grid'}/>{n%5===0&&n!==0&&<><text x={250+n*10} y="264" textAnchor="middle" className="tick">{n}</text><text x="239" y={254-n*10} textAnchor="end" className="tick">{n}</text></>}</g>)}<text x="255" y="264" className="tick">0</text><text x="443" y="243" className="axis-label">x</text><text x="260" y="61" className="axis-label">y</text>{shape(target,'target-shape',' target')}{shape(points,'original-shape','')}{shape(image,'image-shape','′')}</g></g></svg><div className="grid-bottom"><span><i className="legend-original"/> Asal</span><span><i className="legend-image"/> Bayangan</span>{target.length>0&&<span><i className="legend-target"/> Target</span>}<div className="zoom-buttons"><button aria-label="Perkecil bidang" onClick={()=>setView(v=>anchorZoom(v,1/1.2,250,250))}><Minus size={15}/></button><button aria-label="Perbesar bidang" onClick={()=>setView(v=>anchorZoom(v,1.2,250,250))}><Plus size={15}/></button><button aria-label="Atur ulang tampilan bidang" onClick={()=>setView({z:1,x:0,y:0})}><Maximize2 size={15}/></button></div></div><p className="grid-tip">Gulir atau cubit untuk memperbesar. Seret untuk menggeser tampilan.</p></div>;
}
