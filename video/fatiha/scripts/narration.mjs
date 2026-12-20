import ESpeakNg from 'espeak-ng';
import {readFileSync, writeFileSync, mkdirSync, rmSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=path.dirname(path.dirname(fileURLToPath(import.meta.url)));
process.chdir(root);
const scenes=JSON.parse(readFileSync('src/narration.json','utf8'));
mkdirSync('public/narration',{recursive:true});
const timeline=[];
for (const scene of scenes) {
 const lines=[];
 for (const [i,text] of scene.lines.entries()) {
  const id=scene.id+'-'+i;
  const voice=await ESpeakNg({arguments:['-v','fr-fr','-s','145','-p','45','-w','generated.wav',text]});
  const wav='public/narration/'+id+'.wav';
  const mp3='public/narration/'+id+'.mp3';
  writeFileSync(wav,voice.FS.readFile('generated.wav'));
  execFileSync('ffmpeg',['-hide_banner','-loglevel','error','-y','-i',wav,'-af','highpass=f=75,lowpass=f=8500,loudnorm=I=-19:TP=-2:LRA=11','-ar','44100','-ac','1','-b:a','64k',mp3]);
  rmSync(wav);
  const duration=Number(execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','default=noprint_wrappers=1:nokey=1',mp3]).toString().trim());
  if(!Number.isFinite(duration)||duration<1)throw new Error('Audio invalide : '+id);
  lines.push({text,file:'narration/'+id+'.mp3',frames:Math.ceil(duration*30)+15});
 }
 timeline.push({id:scene.id,lines});
}
writeFileSync('src/timeline.json',JSON.stringify(timeline,null,2)+'\n');
console.log('Narration :',timeline.reduce((a,s)=>a+s.lines.reduce((b,l)=>b+l.frames,0),0)/30,'secondes.');
