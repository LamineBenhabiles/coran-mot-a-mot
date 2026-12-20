import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Sequence, Html5Audio, staticFile, interpolate, spring, useCurrentFrame, useVideoConfig, delayRender, continueRender, cancelRender} from 'remotion';
import {families} from './data';
import {details} from './details';
import sourceSurahs from './surahs.json';
import timeline from './timeline.json';

const C={bg:'#f7f3e9',ink:'#202b27',muted:'#64716b',gold:'#9e7845',line:'#d8d2c5',light:'#fffdf8',dark:'#223b33'};
const serif='Georgia, "Times New Roman", serif';
const ar='"Video Naskh", "Noto Naskh Arabic", serif';
const sans='Arial, sans-serif';
const fps=30;
const duration=(scene:typeof timeline[number])=>scene.lines.reduce((a,l)=>a+l.frames,0);
export const durationInFrames=timeline.reduce((a,s)=>a+duration(s),0);
const clamp={extrapolateLeft:'clamp',extrapolateRight:'clamp'} as const;
const rise=(frame:number,delay=0)=>spring({frame:Math.max(0,frame-delay),fps,config:{damping:24,stiffness:95,mass:.85}});
const reveal=(frame:number,delay=0)=>interpolate(frame,[delay,delay+18],[0,1],clamp);
const starts=timeline.map((_,i)=>timeline.slice(0,i).reduce((a,s)=>a+duration(s),0));

const Arabic:React.FC<{children:React.ReactNode,size?:number,color?:string}>=({children,size=55,color=C.ink})=><div lang="ar" dir="rtl" style={{fontFamily:ar,fontSize:size,lineHeight:1.65,color,textAlign:'right'}}>{children}</div>;
const Caption:React.FC<{scene:typeof timeline[number]}>=({scene})=>{const f=useCurrentFrame();const current=f<scene.lines[0].frames?scene.lines[0]:scene.lines[1];return <div style={{position:'absolute',bottom:46,left:112,right:112,background:C.dark,color:'#fffdf8',borderRadius:9,minHeight:92,display:'flex',alignItems:'center',justifyContent:'center',textAlign:'center',padding:'16px 64px',fontFamily:sans,fontSize:30,fontWeight:500,lineHeight:1.3,boxSizing:'border-box'}}>{current.text}</div>};
const Frame:React.FC<{children:React.ReactNode,scene:typeof timeline[number],index?:number}>=({children,scene,index})=><AbsoluteFill style={{background:C.bg,color:C.ink,fontFamily:serif}}>
 <div style={{position:'absolute',inset:30,border:'1px solid '+C.line,pointerEvents:'none'}}/>
 <div style={{position:'absolute',left:112,top:60,fontFamily:sans,fontSize:22,letterSpacing:2.7,color:C.gold}}>CORAN MOT À MOT</div>
 <div style={{position:'absolute',right:112,top:45}}><Arabic size={28} color={C.gold}>القرآن كلمة بكلمة</Arabic></div>
 {typeof index==='number'&&<div style={{position:'absolute',top:68,left:'50%',transform:'translateX(-50%)',display:'flex',gap:12,alignItems:'center'}}>{families.map((_,i)=><div key={i} style={{width:52,height:5,background:i<=index?details[i].color:C.line,borderRadius:4}}/>)}</div>}
 {children}<Caption scene={scene}/>
 </AbsoluteFill>;

const Intro:React.FC<{scene:typeof timeline[number]}>=({scene})=>{const f=useCurrentFrame();const p=rise(f,4);return <Frame scene={scene}>
 <div style={{position:'absolute',left:112,right:112,top:155,bottom:180,display:'flex',alignItems:'center',justifyContent:'center',flexDirection:'column',opacity:p,transform:'translateY('+((1-p)*30)+'px)'}}>
 <Arabic size={104} color={C.gold}>الْفَاتِحَة</Arabic>
 <div style={{fontSize:85,textAlign:'center',lineHeight:1.15,marginTop:8}}>Le Coran à travers<br/>Al-Fâtiha</div>
 <div style={{fontFamily:sans,fontSize:31,color:C.muted,marginTop:38}}>Sept versets. Sept familles. Un parcours de lecture.</div>
 <div style={{display:'flex',gap:20,marginTop:62}}>{details.map((d,i)=><div key={i} style={{width:108,height:10,borderRadius:6,background:d.color,opacity:reveal(f,30+i*10)}}/>)}</div>
 </div>
 </Frame>};

const Key:React.FC<{scene:typeof timeline[number]}>=({scene})=>{const f=useCurrentFrame();return <Frame scene={scene}>
 <div style={{position:'absolute',left:112,top:145,fontSize:62}}>Une sourate, sept portes</div>
 <div style={{position:'absolute',left:112,top:240,width:380,bottom:185,display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center',borderRight:'1px solid '+C.line}}>
  <div style={{fontSize:122,color:C.gold,lineHeight:1}}>1</div><Arabic size={52}>الفاتحة</Arabic><div style={{fontSize:25,color:C.muted}}>La clé commune</div>
 </div>
 <div style={{position:'absolute',left:530,right:112,top:245,bottom:180,display:'flex',flexDirection:'column',gap:10,justifyContent:'center'}}>
 {families.map((g,i)=>{const p=rise(f,10+i*14);return <div key={g.fr} style={{display:'grid',gridTemplateColumns:'65px 1fr 340px 64px',alignItems:'center',minHeight:69,borderBottom:'1px solid '+C.line,opacity:p,transform:'translateX('+((1-p)*25)+'px)'}}><div style={{color:details[i].color,fontFamily:sans,fontSize:26,fontWeight:700}}>{i+1}</div><div style={{fontSize:31}}>{g.fr}</div><Arabic size={29} color={details[i].color}>{g.ar}</Arabic><div style={{fontSize:30,textAlign:'right',fontFamily:sans,color:details[i].color}}>{g.surahs.length}</div></div>})}
 <div style={{fontFamily:sans,fontSize:25,alignSelf:'flex-end',color:C.muted,marginTop:12}}>113 sourates réparties sans doublon</div></div>
 </Frame>};

const Example:React.FC<{index:number,example:typeof details[number]['examples'][number],delay:number}>=({index,example,delay})=>{const f=useCurrentFrame(),g=details[index],s=sourceSurahs[index].find(s=>s.number===example.n)!;const p=rise(f,delay);return <div style={{borderTop:'3px solid '+g.color,background:C.light,padding:'23px 28px',opacity:p,transform:'translateY('+((1-p)*18)+'px)',flex:1,minWidth:0,display:'flex',flexDirection:'column',justifyContent:'center'}}>
 <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:12}}><div style={{fontFamily:sans,fontSize:22,color:g.color,fontWeight:700}}>{example.ref}</div><Arabic size={35} color={g.color}>{s.ar}</Arabic></div>
 <div style={{fontSize:39,lineHeight:1.18,marginTop:5}}>{s.name}</div><div style={{fontFamily:sans,fontSize:25,color:C.muted,lineHeight:1.3,marginTop:14}}>{example.theme}</div>
 </div>};

const Family:React.FC<{index:number,scene:typeof timeline[number]}>=({index,scene})=>{const f=useCurrentFrame(),g=families[index],d=details[index],p=rise(f,2),phase=scene.lines[0].frames,exampleStart=Math.max(35,phase-18);return <Frame scene={scene} index={index}>
 <div style={{position:'absolute',left:112,right:112,top:142,display:'flex',justifyContent:'space-between',alignItems:'center',opacity:p,gap:42}}>
  <div style={{fontFamily:sans,fontSize:25,color:d.color,fontWeight:700,whiteSpace:'nowrap'}}>VERSET {index+1} / 7</div><Arabic size={index===6?45:57} color={d.color}>{g.verse}</Arabic>
 </div>
 <div style={{position:'absolute',left:112,right:112,top:250,bottom:168,display:'grid',gridTemplateColumns:'0.92fr 1.08fr',gap:68}}>
  <div style={{display:'flex',flexDirection:'column',justifyContent:'center',opacity:p,transform:'translateY('+((1-p)*20)+'px)'}}>
   <div style={{fontSize:59,lineHeight:1.1,maxWidth:735}}>{g.fr}</div>
   <div style={{marginTop:12,alignSelf:'flex-start'}}><Arabic size={37} color={d.color}>{g.ar}</Arabic></div>
   <div style={{fontFamily:sans,fontSize:30,lineHeight:1.28,color:C.muted,marginTop:22,maxWidth:720}}>{d.meaning}</div>
   <div style={{display:'flex',gap:13,flexWrap:'wrap',marginTop:26}}>{d.axes.map((a,j)=><div key={a} style={{opacity:reveal(f,25+j*9),border:'1px solid '+d.color,color:d.color,padding:'10px 17px',borderRadius:5,fontFamily:sans,fontSize:22}}>{a}</div>)}</div>
   <div style={{display:'flex',alignItems:'baseline',gap:20,marginTop:27}}><span style={{fontFamily:sans,fontSize:88,lineHeight:1,color:d.color,fontWeight:600}}>{g.surahs.length}</span><span style={{fontSize:30,color:C.muted}}>sourates associées</span></div>
   <div style={{display:'grid',gridTemplateColumns:'repeat(7, 1fr)',gap:8,marginTop:19,maxWidth:570}}>{g.surahs.map((n,j)=><div key={n} style={{height:34,display:'flex',alignItems:'center',justifyContent:'center',fontFamily:sans,fontSize:17,fontWeight:d.examples.some(e=>e.n===n)?700:400,background:d.examples.some(e=>e.n===n)?d.color:'#eae5d9',color:d.examples.some(e=>e.n===n)?'white':C.muted,borderRadius:4,opacity:reveal(f,28+j*3)}}>{n}</div>)}</div>
  </div>
  <div style={{display:'flex',flexDirection:'column',justifyContent:'center',position:'relative',paddingLeft:22,opacity:reveal(f,exampleStart-8)}}>
   <div style={{position:'absolute',left:-35,top:'50%',width:49,height:2,background:d.color,transformOrigin:'left',transform:'scaleX('+reveal(f,exampleStart)+')'}}/>
   <div style={{fontFamily:sans,fontSize:24,color:d.color,letterSpacing:1.2,marginBottom:22}}>DEUX ÉCHOS DANS LE CORAN</div>
   <div style={{display:'flex',flexDirection:'column',gap:20,height:390}}>
    {d.examples.map((e,j)=><Example key={e.n} index={index} example={e} delay={exampleStart+j*18}/>)}
   </div>
  </div>
 </div>
 </Frame>};

const Overview:React.FC<{scene:typeof timeline[number]}>=({scene})=>{const f=useCurrentFrame();return <Frame scene={scene}>
 <div style={{position:'absolute',left:112,right:112,top:145,display:'flex',justifyContent:'space-between',alignItems:'baseline'}}><div style={{fontSize:61}}>Le parcours complet</div><div style={{fontFamily:sans,fontSize:31,color:C.muted}}>1 + 113 = 114 sourates</div></div>
 <div style={{position:'absolute',left:112,right:112,top:256,bottom:180,display:'flex',flexDirection:'column',justifyContent:'space-between'}}>
 {families.map((g,i)=>{const p=rise(f,i*9+6),c=details[i].color;return <div key={g.fr} style={{display:'grid',gridTemplateColumns:'48px 540px 1fr 60px',alignItems:'center',gap:12,opacity:p,borderBottom:'1px solid '+C.line,height:73}}>
  <div style={{fontFamily:sans,fontSize:27,color:c,fontWeight:700}}>{i+1}</div><div style={{fontSize:28}}>{g.fr}</div><div style={{display:'flex',gap:5,alignItems:'center'}}>{g.surahs.map((n,j)=><div key={n} style={{width:37,height:34,display:'flex',alignItems:'center',justifyContent:'center',background:c,color:'white',fontFamily:sans,fontSize:15,borderRadius:3,opacity:reveal(f,i*10+j*2+12)}}>{n}</div>)}</div><div style={{fontFamily:sans,fontSize:29,textAlign:'right',color:c}}>{g.surahs.length}</div>
 </div>})}
 <div style={{fontFamily:sans,color:C.muted,fontSize:23,marginTop:12}}>Chaque numéro correspond à une sourate. Al-Fâtiha (1) reste la clé de lecture commune.</div>
 </div></Frame>};

const Closing:React.FC<{scene:typeof timeline[number]}>=({scene})=>{const f=useCurrentFrame(),p=rise(f,5);return <Frame scene={scene}>
 <div style={{position:'absolute',inset:'175px 140px 180px',display:'flex',flexDirection:'column',justifyContent:'center',alignItems:'center',textAlign:'center',opacity:p}}>
 <Arabic size={74} color={C.gold}>اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ</Arabic>
 <div style={{fontSize:72,marginTop:25,lineHeight:1.15}}>Lire, relier, approfondir.</div>
 <div style={{fontFamily:sans,fontSize:32,color:C.muted,marginTop:36,maxWidth:1150,lineHeight:1.4}}>Une proposition de lecture thématique et pédagogique ;<br/>elle ne remplace ni l’ordre canonique ni l’exégèse.</div>
 <div style={{background:C.dark,color:C.light,padding:'20px 36px',borderRadius:5,fontFamily:sans,fontSize:27,marginTop:45}}>laminebenhabiles.github.io/coran-mot-a-mot/fatiha.html</div>
 </div></Frame>};

const Scene:React.FC<{scene:typeof timeline[number],i:number}>=({scene,i})=>{const frame=useCurrentFrame();let n=0;return <AbsoluteFill style={{opacity:interpolate(frame,[0,10,duration(scene)-10,duration(scene)],[0,1,1,0],clamp)}}>
 {i===0?<Intro scene={scene}/>:i===1?<Key scene={scene}/>:i===9?<Overview scene={scene}/>:i===10?<Closing scene={scene}/>:<Family scene={scene} index={i-2}/>}
 {scene.lines.map((l,j)=>{const from=n;n+=l.frames;return <Sequence key={j} from={from+3} durationInFrames={l.frames-3} layout="none"><Html5Audio src={staticFile(l.file)}/></Sequence>})}
 </AbsoluteFill>};
export const FatihaPartition:React.FC=()=>{const frame=useCurrentFrame();const [handle]=useState(()=>delayRender('Chargement de la police arabe'));useEffect(()=>{document.fonts.load('56px "Video Naskh"').then(()=>continueRender(handle)).catch(cancelRender)},[handle]);return <AbsoluteFill style={{background:C.bg}}>
 <style>{'@font-face{font-family:"Video Naskh";src:url("'+staticFile('fonts/NotoNaskhArabic-Regular.ttf')+'") format("truetype");font-style:normal;font-weight:400;font-display:block} *{box-sizing:border-box}'}</style>
 {timeline.map((scene,i)=><Sequence key={scene.id} from={starts[i]} durationInFrames={duration(scene)} name={scene.id}><Scene scene={scene} i={i}/></Sequence>)}
 <div style={{position:'absolute',left:0,bottom:0,width:(100*frame/(durationInFrames-1))+'%',height:5,background:C.gold}}/>
 </AbsoluteFill>};
