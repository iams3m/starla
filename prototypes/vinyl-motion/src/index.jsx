import React from 'react';
import {Composition, Easing, registerRoot, useCurrentFrame} from 'remotion';
import {camera, cameraEase, format, paper, records} from './settings';

const mix = (a,b,t) => a+(b-a)*t;
const progress = (frame,a,b) => Math.min(1,Math.max(0,(frame-a)/(b-a)));
const cubicPoint = (points,t) => {
  const u = 1-t;
  return [0,1].map(axis => u**3*points[0][axis]+3*u*u*t*points[1][axis]
    +3*u*t*t*points[2][axis]+t**3*points[3][axis]);
};
const cameraCurve = Easing.bezier(...cameraEase);
const cameraAt = frame => {
  const endIndex = camera.findIndex(key => key.frame > frame);
  if (endIndex < 0) return camera.at(-1);
  if (endIndex === 0) return camera[0];
  const a = camera[endIndex-1], b = camera[endIndex];
  const t = cameraCurve(progress(frame,a.frame,b.frame));
  return {x:mix(a.x,b.x,t), y:mix(a.y,b.y,t), zoom:mix(a.zoom,b.zoom,t)};
};
const layers = [...records].sort((a,b)=>a.depth-b.depth).map(d => ({
  ...d, travelCurve:Easing.bezier(...d.ease), rotationCurve:Easing.bezier(...d.spinEase),
}));

function Mark({index, ink}) {
  return <g transform="translate(0 28)" fill="none" stroke={ink} strokeWidth="1.2">
    {index===0 && <path d="M-23 7L-10 -7 2 7 14 -7 23 2 M-23 12L-10 -2 2 12 14 -2 23 7"/>}
    {index===1 && [-16,-8,0,8,16].map((x,i)=><path key={x} d={`M${x} ${-8+i*2}v18`}/>)}
    {index===2 && <><circle cx="-8" r="9"/><circle cx="8" r="9"/><path d="M-25 0H25"/></>}
    {index===3 && <path d="M-23 8q5-25 17 0t17 0q6-11 12-5 M-23 12q5-25 17 0t17 0q6-11 12-5"/>}
    {index===4 && [5,9,13].map(r=><path key={r} d={`M${-r} 0a${r} ${r} 0 0 1 ${2*r} 0`}/>)}
  </g>;
}

function Vinyl({d,frame}) {
  const time = progress(frame,d.from,d.to);
  const t = d.travelCurve(time);
  const [x,y] = cubicPoint(d.path,t);
  const angle = mix(...d.spin,d.rotationCurve(time));
  const scale = d.radius/240*mix(...d.scale,t);
  const uid = 'vinyl-'+d.id;
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <defs>
      <linearGradient id={uid+'-light'} gradientTransform={`rotate(${d.light} .5 .5)`}>
        <stop stopColor="#0b0b0c"/><stop offset=".19" stopColor="#1a1b1c"/>
        <stop offset=".34" stopColor="#363839"/><stop offset=".44" stopColor="#131415"/>
        <stop offset=".58" stopColor="#0c0d0e"/><stop offset=".77" stopColor="#222426"/>
        <stop offset="1" stopColor="#080909"/>
      </linearGradient>
      <linearGradient id={uid+'-glint'} x1="0" x2="1" y1="0" y2="1">
        <stop stopColor="#fff" stopOpacity=".29"/><stop offset=".34" stopColor="#fff" stopOpacity="0"/>
        <stop offset=".65" stopColor="#fff" stopOpacity=".035"/><stop offset="1" stopColor="#fff" stopOpacity=".16"/>
      </linearGradient>
    </defs>
    <ellipse cy="12" rx="241" ry="237" fill="#1c1a16" opacity=".20" filter="url(#shadow)"/>
    <circle cy="3" r="240" fill="#0c0d0d"/>
    <circle r="240" fill={`url(#${uid}-light)`} stroke="#121313" strokeWidth="1.4"/>
    <g fill="none">
      {Array.from({length:112},(_,i)=>{
        const radius = 83+i*1.36;
        const band = i%19===0 || i%19===1;
        return <circle key={i} r={radius} stroke={band?'#080909':`url(#${uid}-glint)`}
          opacity={band?.7:.38+.43*(.5+.5*Math.sin(i*2.39+d.mark))} strokeWidth={band?1.15:.62}/>;
      })}
      <circle r="236.5" stroke="#9a9b97" strokeOpacity=".29" strokeWidth=".85"/>
      <circle r="231" stroke="#050606" strokeWidth="1.1"/>
      <circle r="78" stroke="#858781" strokeOpacity=".32" strokeWidth="1"/>
    </g>
    <g transform={`rotate(${angle})`}>
      <path d="M-220 -58a228 228 0 0 1 20 -50 M213 80a228 228 0 0 1 -17 35"
        fill="none" stroke="#a0a29d" strokeOpacity=".34" strokeWidth="1.4"/>
      <path d="M-65 -52a83 83 0 0 1 37 -25 M67 49a83 83 0 0 1 -32 26"
        fill="none" stroke="#b5b5ad" strokeOpacity=".45" strokeWidth="1"/>
      <circle r="72" fill={d.label} stroke="#101110" strokeWidth="1.4"/>
      <circle r="65" fill="none" stroke={d.ink} strokeWidth=".5" opacity=".55"/>
      <path d="M-49 15H49 M-54 -8h33 M21 -8h33" stroke={d.ink} strokeWidth=".8"/>
      <g fill={d.ink} textAnchor="middle" fontFamily="Arial, sans-serif">
        <text y="-42" fontSize="7" letterSpacing="1.6">VINYL SERIES</text>
        <text y="-17" fontSize="21" fontWeight="800" letterSpacing="1.3">{d.name}</text>
        <text x="-38" y="7" fontSize="8" letterSpacing=".5">SIDE A</text>
        <text x="38" y="7" fontSize="8" letterSpacing=".5">{d.id} / 05</text>
        <text y="52" fontSize="7" letterSpacing="1.1">33⅓ RPM</text>
      </g>
      <Mark index={d.mark} ink={d.ink}/>
      <circle r="5" fill="#111211" stroke={d.ink} strokeWidth=".8"/>
      <circle r="2.1" fill="#c0bcb1"/>
    </g>
  </g>;
}

function Layout() {
  return <g fill={paper.ink}>
    <g stroke={paper.rule} fill="none" strokeWidth=".8">
      <path d="M105 148H1815 M105 851H1815 M105 988H1815"/>
      <path d="M105 148v12 M1815 148v12 M105 839v12 M1815 839v12"/>
      {[460,709,960,1211,1460].map(x=><path key={x} d={`M${x} 844v7 M${x} 148v7`} opacity=".6"/>)}
    </g>
    <g fontFamily="monospace" fontSize="16" letterSpacing="2.3">
      <text x="105" y="116">MOTION GRAPHICS ENGINE / 1.0</text>
      <text x="1815" y="116" textAnchor="end">PROTOTYPE 01</text>
      <text x="1815" y="905" textAnchor="end">FIVE RECORDS</text>
      <text x="1815" y="937" textAnchor="end">SPATIAL RECOMPOSITION</text>
    </g>
    <text x="100" y="948" fontFamily="Arial, sans-serif" fontSize="91"
      fontWeight="800" letterSpacing="-5.3">VINYL MOTION</text>
  </g>;
}

function Scene() {
  const frame = useCurrentFrame();
  const {x,y,zoom} = cameraAt(frame);
  const cx=format.width/2, cy=format.height/2;
  return <svg width={format.width} height={format.height} viewBox={`0 0 ${format.width} ${format.height}`}
    xmlns="http://www.w3.org/2000/svg" style={{display:'block',overflow:'hidden'}}>
    <defs>
      <radialGradient id="paper" cx="48%" cy="43%" r="75%">
        <stop stopColor={paper.light}/><stop offset="1" stopColor={paper.dark}/>
      </radialGradient>
      <filter id="shadow" x="-32%" y="-32%" width="164%" height="170%">
        <feGaussianBlur stdDeviation="15"/>
      </filter>
      <clipPath id="stage"><rect y="161" width={format.width} height="679"/></clipPath>
      <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
        <circle cx="1" cy="1" r=".75" fill="#68655e" opacity=".26"/>
      </pattern>
    </defs>
    <rect width={format.width} height={format.height} fill="url(#paper)"/>
    <rect x="105" y="170" width="1710" height="662" fill="url(#grid)" opacity=".38"/>
    <g clipPath="url(#stage)">
      <g transform={`translate(${cx+x} ${cy+y}) scale(${zoom}) translate(${-cx} ${-cy})`}>
        {layers.map(d=><Vinyl key={d.id} d={d} frame={frame}/>)}
      </g>
    </g>
    <Layout/>
  </svg>;
}
registerRoot(()=><Composition id="VinylMotion" component={Scene} {...format}/>);
