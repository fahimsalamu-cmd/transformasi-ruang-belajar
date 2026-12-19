export type Point = [number, number];
export type Kind = 'Translasi' | 'Refleksi' | 'Rotasi' | 'Dilatasi';
export type ObjectKind = 'Titik' | 'Garis' | 'Segitiga' | 'Segiempat';
export const kinds: Kind[] = ['Translasi', 'Refleksi', 'Rotasi', 'Dilatasi'];
export const mirrors = ['Sumbu X', 'Sumbu Y', 'y = x', 'y = -x', 'x = h', 'y = k'];
export type Transform = { kind: Kind; a: number; b: number; mirror: string; h: number; angle: number; scale: number };
export const defaultTransform: Transform = { kind: 'Translasi', a: 3, b: 2, mirror: 'Sumbu X', h: 0, angle: 90, scale: 2 };
const clean = (n: number) => Math.abs(n) < 1e-9 ? 0 : n;
export const fmt = (n: number) => String(Number(clean(n).toFixed(2)));
export const coord = (p: Point) => `(${fmt(p[0])}, ${fmt(p[1])})`;
export function transform([x,y]: Point, t: Transform): Point {
 switch(t.kind) {
 case 'Translasi': return [x+t.a,y+t.b];
 case 'Refleksi': switch(t.mirror) { case 'Sumbu X': return [x,-y]; case 'Sumbu Y': return [-x,y]; case 'y = x': return [y,x]; case 'y = -x': return [-y,-x]; case 'x = h': return [2*t.h-x,y]; default: return [x,2*t.h-y]; }
 case 'Rotasi': { const r=t.angle*Math.PI/180; return [clean(x*Math.cos(r)-y*Math.sin(r)),clean(x*Math.sin(r)+y*Math.cos(r))]; }
 case 'Dilatasi': return [x*t.scale,y*t.scale];
 }
}
export function line([p,q]: Point[]): [number,number,number] {
 if(!p || !q) return [0,0,0];
 let a=p[1]-q[1], b=q[0]-p[0], c=p[0]*q[1]-q[0]*p[1];
 const n=Math.hypot(a,b); if(n<1e-9) return [0,0,0];
 const sign=a < -1e-9 || (Math.abs(a)<1e-9 && b<0) ? -1 : 1;
 a=clean(a/n*sign); b=clean(b/n*sign); c=clean(c/n*sign); return [a,b,c];
}
export function equation(points: Point[]) {
 const [a,b,c]=line(points);
 if(Math.abs(b)<1e-9) return `x = ${fmt(-c/a)}`;
 const m=clean(-a/b), n=clean(-c/b);
 return `y = ${m===0?'':`${m===1?'':m===-1?'-':fmt(m)}x`}${m!==0 && n!==0?(n>0?' + ':' − '):''}${n!==0?fmt(m===0?n:Math.abs(n)):m===0?'0':''}`;
}
export function matches(actual: Point[], target: Point[], object: ObjectKind) {
 if(object==='Garis') { const a=line(actual),b=line(target); return a.some(v=>Math.abs(v)>1e-9) && a.every((v,i)=>Math.abs(v-(b[i]??0))<1e-7); }
 return actual.length===target.length && actual.every((p,i)=>{ const q=target[i]; return !!q && p.every((v,j)=>Math.abs(v-(q[j]??0))<1e-7); });
}
export function validate(points: Point[], object: ObjectKind, t: Transform, challenge=false): string {
 if(points.some(p=>p.some(v=>!Number.isFinite(v)||!Number.isInteger(v)||v < -5||v > 5))) return 'Koordinat asal harus bilangan bulat dari −5 sampai 5.';
 if(object==='Garis' && points[0] && points[1] && points[0][0]===points[1][0] && points[0][1]===points[1][1]) return 'Garis harus ditentukan oleh dua titik yang berbeda.';
 if(object==='Segitiga'||object==='Segiempat') {
  if(new Set(points.map(p=>p.join(','))).size!==points.length) return 'Setiap titik sudut harus berbeda.';
  const cross=(a:Point,b:Point,c:Point)=>(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
  const [a,b,c,d]=points;
  if(a&&b&&c && (Math.abs(cross(a,b,c))<1e-9 || (d && (Math.abs(cross(b,c,d))<1e-9||Math.abs(cross(c,d,a))<1e-9||Math.abs(cross(d,a,b))<1e-9)))) return 'Titik sudut berurutan tidak boleh segaris.';
  if(a&&b&&c&&d && ((cross(a,b,c)*cross(a,b,d)<0&&cross(c,d,a)*cross(c,d,b)<0)||(cross(b,c,d)*cross(b,c,a)<0&&cross(d,a,b)*cross(d,a,c)<0))) return 'Sisi segiempat tidak boleh saling berpotongan. Urutkan titik mengelilingi bangun.';
 }
 const bounded=(n:number,min:number,max:number,step=1)=>Number.isFinite(n)&&n>=min&&n<=max&&Math.abs(n/step-Math.round(n/step))<1e-9;
 if(t.kind==='Translasi' && (!bounded(t.a,-10,10)||!bounded(t.b,-10,10))) return 'Nilai a dan b harus bilangan bulat dari −10 sampai 10.';
 if(t.kind==='Refleksi' && (!mirrors.includes(t.mirror)||!bounded(t.h,-5,5))) return 'Nilai h atau k harus bilangan bulat dari −5 sampai 5.';
 if(t.kind==='Rotasi' && !bounded(t.angle,-360,360,challenge?90:1)) return challenge?'Sudut tantangan harus kelipatan 90°, dari −360° sampai 360°.':'Sudut harus bilangan bulat dari −360° sampai 360°.';
 if(t.kind==='Dilatasi' && (!bounded(t.scale,-3,3,.5)||t.scale===0)) return 'Faktor skala harus −3 sampai 3, kelipatan 0,5, dan bukan 0.';
 return '';
}
export function rule(t: Transform): string {
 if(t.kind==='Translasi') return `(x, y) → (x + ${t.a}, y + ${t.b})`;
 if(t.kind==='Dilatasi') return `(x, y) → (${t.scale}x, ${t.scale}y)`;
 if(t.kind==='Refleksi') return ({'Sumbu X':'(x, y) → (x, −y)','Sumbu Y':'(x, y) → (−x, y)','y = x':'(x, y) → (y, x)','y = -x':'(x, y) → (−y, −x)','x = h':`(x, y) → (${2*t.h} − x, y)`,'y = k':`(x, y) → (x, ${2*t.h} − y)`} as Record<string,string>)[t.mirror]??'';
 const angle=((t.angle%360)+360)%360;
 return angle===90?'(x, y) → (−y, x)':angle===180?'(x, y) → (−x, −y)':angle===270?'(x, y) → (y, −x)':angle===0?'(x, y) → (x, y)':'Amati perubahan posisi saat bangun diputar terhadap O(0, 0).';
}
export function steps(points: Point[], t: Transform): string[] {
 if(t.kind==='Rotasi'&&t.angle%90!==0) return [];
 const negative=(n:number)=>`−(${fmt(n)})`;
 const translation=(n:number)=>`${n<0?'−':'+'} ${fmt(Math.abs(n))}`;
 const substitution=(p:Point):string=>{
  const [x,y]=p;
  switch(t.kind){
   case 'Translasi': return `(${fmt(x)} ${translation(t.a)}, ${fmt(y)} ${translation(t.b)})`;
   case 'Refleksi':
    switch(t.mirror){
     case 'Sumbu X': return `(${fmt(x)}, ${negative(y)})`;
     case 'Sumbu Y': return `(${negative(x)}, ${fmt(y)})`;
     case 'y = x': return `(${fmt(y)}, ${fmt(x)})`;
     case 'y = -x': return `(${negative(y)}, ${negative(x)})`;
     case 'x = h': return `(${fmt(2*t.h)} − (${fmt(x)}), ${fmt(y)})`;
     default: return `(${fmt(x)}, ${fmt(2*t.h)} − (${fmt(y)}))`;
    }
   case 'Rotasi': {
    const angle=((t.angle%360)+360)%360;
    if(angle===90) return `(${negative(y)}, ${fmt(x)})`;
    if(angle===180) return `(${negative(x)}, ${negative(y)})`;
    if(angle===270) return `(${fmt(y)}, ${negative(x)})`;
    return `(${fmt(x)}, ${fmt(y)})`;
   }
   case 'Dilatasi': return `(${fmt(t.scale)} × (${fmt(x)}), ${fmt(t.scale)} × (${fmt(y)}))`;
  }
 };
 const formula=t.kind==='Translasi'
  ? `(x, y) → (x ${translation(t.a)}, y ${translation(t.b)})`
  : rule(t);
 return points.map((p,i)=>`${'ABCD'[i]??'P'}${coord(p)}: ${formula} = ${substitution(p)} = ${coord(transform(p,t))}`);
}
