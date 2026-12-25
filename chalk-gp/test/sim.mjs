import { buildTrack } from '../src/shared/track.js';
import { PRESETS } from '../src/shared/presets.js';
import * as S from '../src/shared/sim.js';
const run=(name,pts,flip)=>{ let t0=performance.now(); const b=buildTrack(pts,flip); const ms=(performance.now()-t0)|0;
 if(!b.ok){console.log(name,'FAIL',b.msg,b.at,ms+'ms');return}
 const t=b.track; let kmax=0; for(let i=0;i<t.n;i++){const j=(i+1)%t.n;kmax=Math.max(kmax,Math.abs(Math.asin(t.tx[i]*t.tz[j]-t.tz[i]*t.tx[j]))/t.ds)}
 const cars=[],bots=[]; for(let k=0;k<10;k++){const c=S.newCar(k);S.placeOnGrid(t,c,k);cars.push(c);bots.push({pace:[.8,.9,.985][k%3],lane:(k%5-2)*.5})}
 const laps=cars.map(()=>[]);let hits=0,bumps=0,off=0,maxu=0;
 for(let s=0;s<60*400;s++){ cars.forEach((c,k)=>{ S.stepCar(t,c,S.botInput(t,c,bots[k],cars),1/60,S.towFrom(c,cars)); if(c.hit>2)hits++; if(c.flags&4)off++; maxu=Math.max(maxu,c.speed); for(const o of cars) if(o!==c&&(S.collide(c,o,true,true)?.v||0)>2)bumps++; c.st=Math.abs(c.speed)<2&&s>60?(c.st||0)+1/60:0; if(c.st>2.5){S.recover(t,c);c.st=0} /* same rule as the host */ if(S.advance(t,c)) laps[k].push(s/60) }); if(laps.every(l=>l.length>=3))break }
 console.log(name,ms+'ms','len',t.len|0,'corners',t.corners,'bridges',t.bridges,'maxh',Math.max(...t.h),'Rmin',(1/kmax).toFixed(1),'minlim',Math.min(...t.ll,...t.lr),'| lap',laps.slice(0,3).map(l=>l[1]?(l[1]-l[0]).toFixed(1):'-').join(' '),'unfinished',laps.filter(l=>l.length<3).length,'wall',hits,'bump',bumps,'off',off,'max',(maxu*3.6)|0,'kmh') }
for(const p of PRESETS){run(p.name,p.pts);run(p.name+' flip',p.pts,true)}
// random wobbly hand-drawn loops
let seed=7;const R=()=>(seed=(seed*16807)%2147483647)/2147483647;
for(let q=0;q<14;q++){const pts=[];const a=[...Array(5)].map(()=>[R()*.28,R()*6.3]);for(let i=0;i<150;i++){const th=i/150*6.283;let r=1;a.forEach(([m,p],k)=>r+=m*Math.sin((k+2)*th+p));pts.push([600*r*Math.cos(th)+R()*8,330*r*Math.sin(th)+R()*8])}run('rand'+q,pts)}
run('line',[...Array(40)].map((_,i)=>[i*10,i%2]));
const f8=[];for(let i=0;i<120;i++){const th=i/120*6.283;f8.push([500*Math.sin(th),250*Math.sin(2*th)])}run('fig8',f8);
const cl=[];for(let i=0;i<300;i++){const th=i/300*6.283;const r=400+170*Math.sin(4*th*2);cl.push([r*Math.cos(th)+260*Math.cos(5*th),r*Math.sin(th)+260*Math.sin(5*th)])}run('spiro',cl);
