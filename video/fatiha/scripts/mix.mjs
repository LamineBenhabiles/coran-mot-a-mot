// Mix the 22 narration clips at exact timeline frame offsets, then mux onto the Remotion video.
import {readFileSync,writeFileSync,mkdirSync,rmSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
const fps=30,rate=44100;
const timeline=JSON.parse(readFileSync('src/timeline.json','utf8'));
const total=timeline.reduce((a,s)=>a+s.lines.reduce((b,l)=>b+l.frames,0),0);
const pcm=Buffer.alloc(Math.round(total*rate/fps)*2);
let frame=0;
for(const scene of timeline)for(const line of scene.lines){
 const clip=execFileSync('ffmpeg',['-v','error','-i','public/'+line.file,'-f','s16le','-ac','1','-ar',String(rate),'-'],{maxBuffer:32*1024*1024});
 const start=Math.round((frame+3)*rate/fps)*2;
 const limit=Math.round((frame+line.frames)*rate/fps)*2;
 clip.copy(pcm,start,0,Math.min(clip.length,limit-start));
 frame+=line.frames;
}
const header=Buffer.alloc(44);
header.write('RIFF',0);header.writeUInt32LE(36+pcm.length,4);header.write('WAVEfmt ',8);header.writeUInt32LE(16,16);
header.writeUInt16LE(1,20);header.writeUInt16LE(1,22);header.writeUInt32LE(rate,24);header.writeUInt32LE(rate*2,28);
header.writeUInt16LE(2,32);header.writeUInt16LE(16,34);header.write('data',36);header.writeUInt32LE(pcm.length,40);
mkdirSync('out',{recursive:true});const wav='out/narration-mix.wav';
writeFileSync(wav,Buffer.concat([header,pcm]));
const input=process.argv[2]??'out/fatiha-partition-visual.mp4',output=process.argv[3]??'out/fatiha-partition.mp4';
execFileSync('ffmpeg',['-hide_banner','-loglevel','error','-y','-i',input,'-i',wav,'-map','0:v:0','-map','1:a:0','-c:v','copy','-c:a','aac','-b:a','128k','-movflags','+faststart',output],{stdio:'inherit'});
rmSync(wav);
console.log('Vidéo avec narration synchronisée : '+output);
