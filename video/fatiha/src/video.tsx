import React from 'react';
import {AbsoluteFill, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {families, sampleNames} from './data';

const C={paper:'#FAF7EF',ink:'#292F29',muted:'#7E8077',gold:'#B28B49',line:'#DDD5C5',cream:'#F0EBDD',soft:'#F7F1E6'};
const serif='Georgia, "Times New Roman", serif';
const arabic='"Amiri", "Noto Naskh Arabic", "Times New Roman", serif';
const fade=(frame:number, start:number, duration:number)=>interpolate(frame,[start,start+18,start+duration-18,start+duration],[0,1,1,0],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
const appear=(frame:number, fps:number, delay=0)=>spring({frame:frame-delay,fps,config:{damping:24,stiffness:95}});
const textShadow='0px 1px 0px rgba(255,255,255,.5)';

const Frame:React.FC<{children:React.ReactNode,section?:string}> = ({children,section})=><AbsoluteFill style={{backgroundColor:C.paper,color:C.ink,padding:'76px 120px',fontFamily:serif}}>
 <div style={{position:'absolute',inset:34,border:'1px solid '+C.line,pointerEvents:'none'}}/>
 <div style={{position:'absolute',left:120,top:55,color:C.gold,fontSize:22,letterSpacing:3}}>LE CORAN MOT À MOT</div>
 <div style={{position:'absolute',right:120,top:55,color:C.gold,fontSize:22,fontFamily:arabic,direction:'rtl'}}>القرآن كلمة بكلمة</div>
 {children}
 <div style={{position:'absolute',left:120,bottom:55,color:C.muted,fontSize:19}}>{section??'LE CORAN À TRAVERS AL-FÂTIHA'}</div>
 <div style={{position:'absolute',right:120,bottom:55,width:180,height:2,background:C.gold}}/>
 </AbsoluteFill>;

const Intro:React.FC=()=>{const f=useCurrentFrame(),{fps}=useVideoConfig(),p=appear(f,fps,10);return <Frame section="UNE NOUVELLE LECTURE DU CORAN">
 <div style={{position:'absolute',inset:'190px 160px 150px',display:'flex',alignItems:'center',justifyContent:'center',flexDirection:'column',textAlign:'center',opacity:p,transform:`translateY(${(1-p)*50}px)`}}>
 <div style={{fontFamily:arabic,fontSize:92,lineHeight:1.8,direction:'rtl',color:C.gold}}>الْفَاتِحَة</div>
 <div style={{fontSize:82,lineHeight:1.18,fontWeight:400,marginTop:5}}>Et si Al-Fâtiha nous aidait</div>
 <div style={{fontSize:82,lineHeight:1.18}}>à parcourir tout le Coran ?</div>
 <div style={{marginTop:42,fontSize:30,color:C.muted}}>Sept versets · Sept familles · Une lecture guidée</div>
 </div></Frame>};

const Key:React.FC=()=>{const f=useCurrentFrame(),{fps}=useVideoConfig(),p=appear(f,fps,5);return <Frame section="LA CLÉ DE LECTURE">
 <div style={{marginTop:126,fontSize:66,lineHeight:1.24,maxWidth:1400}}>Une même sourate,<br/><span style={{color:C.gold}}>sept portes d’entrée.</span></div>
 <div style={{display:'flex',gap:20,marginTop:100,alignItems:'center',justifyContent:'center'}}>
 {Array.from({length:7},(_,i)=>{const q=appear(f,fps,24+i*12);return <div key={i} style={{height:160,width:160,borderRadius:'50%',border:'2px solid '+C.gold,display:'flex',alignItems:'center',justifyContent:'center',fontSize:72,color:C.gold,opacity:q,transform:`scale(${.6+q*.4})`}}>{i+1}</div>})}
 </div><div style={{marginTop:88,textAlign:'center',fontSize:30,color:C.muted,opacity:p}}>Les thèmes d’Al-Fâtiha deviennent des repères pour relier les sourates.</div></Frame>};

const Family:React.FC<{index:number}>=({index})=>{const f=useCurrentFrame(),{fps}=useVideoConfig(),g=families[index],p=appear(f,fps,10);const blocks=[...g.surahs];const wave=blocks.map((_,i)=>appear(f,fps,48+i*4));return <Frame section={`FAMILLE ${index+1} / 7 · ${g.surahs.length} SOURATES`}>
 <div style={{position:'absolute',left:120,top:157,width:80,height:3,background:C.gold}}/>
 <div style={{position:'absolute',left:120,top:186,fontSize:27,color:C.gold,letterSpacing:3}}>PORTE {String(index+1).padStart(2,'0')}</div>
 <div style={{position:'absolute',right:160,top:165,textAlign:'right',direction:'rtl',fontFamily:arabic,fontSize:g.verse.length>110?42:53,lineHeight:1.65,maxWidth:920,color:C.gold}}>{g.verse}</div>
 <div style={{position:'absolute',left:120,right:120,top:350,opacity:p}}>
 <div style={{fontSize:65,lineHeight:1.15,maxWidth:1540}}>{g.fr}</div>
 <div style={{fontSize:35,color:C.muted,marginTop:25}}>{g.excerpt}</div></div>
 <div style={{position:'absolute',top:590,left:120,right:120,height:310,display:'flex',gap:56,alignItems:'center'}}>
 <div style={{width:310,flexShrink:0}}><div style={{fontSize:130,color:C.gold,lineHeight:1}}>{g.surahs.length}</div><div style={{fontSize:27,color:C.muted,marginTop:10}}>sourates reliées</div></div>
 <div style={{display:'grid',gridTemplateColumns:'repeat(7, 1fr)',gap:15,flex:1,alignContent:'center',height:'100%'}}>
 {blocks.map((n,i)=><div key={n} style={{height:57,background:C.cream,border:'1px solid '+C.line,borderRadius:7,display:'flex',alignItems:'center',justifyContent:'center',fontSize:23,opacity:wave[i],transform:`translateY(${(1-wave[i])*15}px)`}}>{String(n).padStart(3,'0')}</div>)}
 </div></div>
 <div style={{position:'absolute',top:916,left:440,color:C.muted,fontSize:22}}>{[g.surahs[0],g.surahs[1]].map(n=>sampleNames[n]).filter(Boolean).join(' · ')}{index===4?' · Adoration / soutien':index===5?' · Fondements / conduite':index===6?' · Fidélité / égarement':''}</div>
 </Frame>};

const Overview:React.FC=()=>{const f=useCurrentFrame(),{fps}=useVideoConfig();return <Frame section="LES SEPT PARCOURS">
 <div style={{marginTop:120,fontSize:64}}>Sept familles, <span style={{color:C.gold}}>un même fil conducteur.</span></div>
 <div style={{marginTop:55,display:'grid',gridTemplateColumns:'1fr 1fr',columnGap:75,rowGap:12}}>
 {families.map((g,i)=>{const a=appear(f,fps,16+i*10);return <div key={i} style={{borderBottom:'1px solid '+C.line,display:'flex',alignItems:'center',gap:24,minHeight:95,opacity:a,transform:`translateX(${(1-a)*20}px)`}}>
 <span style={{fontSize:44,color:C.gold,width:58}}>{i+1}</span><span style={{fontSize:29,flex:1}}>{g.fr}</span><span style={{fontSize:24,color:C.muted}}>{g.surahs.length}</span>
 </div>})}
 </div>
 <div style={{marginTop:58,fontSize:27,color:C.muted}}>Al-Fâtiha (1) est la clé commune · Les 113 autres sourates sont réparties sans doublon.</div>
 </Frame>};

const Closing:React.FC=()=>{const f=useCurrentFrame(),{fps}=useVideoConfig(),p=appear(f,fps,10);return <Frame section="DÉCOUVRIR LE PARCOURS">
 <div style={{position:'absolute',inset:'200px 140px 170px',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',textAlign:'center',opacity:p}}>
 <div style={{fontFamily:arabic,fontSize:78,color:C.gold,direction:'rtl'}}>اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ</div>
 <div style={{fontSize:68,marginTop:32}}>Une autre manière de relier<br/>les 114 sourates.</div>
 <div style={{width:300,height:2,background:C.gold,margin:'44px 0 28px'}}/>
 <div style={{fontSize:34,color:C.ink}}>Le Coran à travers Al-Fâtiha</div>
 <div style={{fontSize:26,color:C.muted,marginTop:14}}>laminebenhabiles.github.io/coran-mot-a-mot/fatiha.html</div>
 <div style={{fontSize:22,color:C.muted,marginTop:55,maxWidth:1020}}>Une proposition de parcours pédagogique, sans modifier l’ordre canonique des sourates.</div>
 </div></Frame>};

export const FatihaPartition:React.FC=()=>{const frame=useCurrentFrame();return <AbsoluteFill style={{background:C.paper}}>
 <Sequence from={0} durationInFrames={210}><Intro/></Sequence>
 <Sequence from={210} durationInFrames={240}><Key/></Sequence>
 {families.map((_,i)=><Sequence key={i} from={450+i*180} durationInFrames={180}><Family index={i}/></Sequence>)}
 <Sequence from={1710} durationInFrames={210}><Overview/></Sequence>
 <Sequence from={1920} durationInFrames={180}><Closing/></Sequence>
 <div style={{position:'absolute',left:0,bottom:0,width:`${100*frame/2099}%`,height:4,background:C.gold}}/>
 </AbsoluteFill>};
