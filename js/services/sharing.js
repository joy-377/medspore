// A portrait 9:16 story card created locally in the user's browser.
// Social platforms control link stickers and link-preview rendering.
import {toast} from '../components/layout.js';
const base='https://medspore.pages.dev';
function roundRect(c,x,y,w,h,r){c.beginPath();c.roundRect(x,y,w,h,r)}
function wrap(c,str,maxWidth,maxLines=5){const words=String(str||'').split(/\s+/),rows=[];let line='';for(const word of words){const newLine=(line?line+' ':'')+word;if(c.measureText(newLine).width>maxWidth&&line){rows.push(line);line=word;if(rows.length>=maxLines)break}else line=newLine}if(rows.length<maxLines&&line)rows.push(line);if(rows.length===maxLines&&words.length>3){let last=rows[maxLines-1];while(c.measureText(last+'…').width>maxWidth&&last.length>3)last=last.slice(0,-1);rows[maxLines-1]=last.replace(/[.,;: ]+$/,'')+'…'}return rows}
async function createStory({title,topic,excerpt,options=[],url,type='MCQ'}){
 const cvs=document.createElement('canvas');cvs.width=1080;cvs.height=1920;const c=cvs.getContext('2d');
 const bg=c.createLinearGradient(0,0,1080,1920);bg.addColorStop(0,'#111E42');bg.addColorStop(.58,'#15375D');bg.addColorStop(1,'#163F58');c.fillStyle=bg;c.fillRect(0,0,1080,1920);
 for(let i=0;i<7;i++){c.beginPath();c.arc(1050-i*186,(i*233)%1800,80+i*22,0,Math.PI*2);c.fillStyle=`rgba(123,219,208,${.035+i*.005})`;c.fill()}
 c.strokeStyle='rgba(122,215,199,.35)';c.lineWidth=5;c.beginPath();c.moveTo(0,370);c.lineTo(185,370);c.lineTo(247,315);c.lineTo(296,423);c.lineTo(354,354);c.lineTo(520,354);c.stroke();
 // Use the exact installed MedSpore logo on every portrait story card.
 try {
   const logo=new Image();logo.src='/assets/icons/icon-192.png';await logo.decode();
   c.drawImage(logo,74,95,132,132);
 }catch{
 roundRect(c,74,95,132,132,32);c.fillStyle='#5571E5';c.fill();c.strokeStyle='#E4FBFF';c.lineWidth=13;c.lineCap='round';c.beginPath();c.moveTo(98,165);c.lineTo(127,165);c.lineTo(149,126);c.lineTo(177,196);c.lineTo(196,164);c.stroke();
 }
 c.fillStyle='#FFFFFF';c.textAlign='left';c.font='bold 86px system-ui,Arial';c.fillText('MedSpore',237,172);c.font='600 31px system-ui,Arial';c.fillStyle='#AADDD6';c.fillText('LEARN   ·   PRACTISE   ·   GROW',236,212);
 roundRect(c,70,490,940,1080,48);c.fillStyle='rgba(255,255,255,.97)';c.fill();
 c.fillStyle='#136D73';c.font='bold 29px system-ui,Arial';c.fillText(type==='MCQ'?'CLINICAL MCQ CHALLENGE':'MEDICAL READING',116,570);
 c.fillStyle='#526780';c.font='600 30px system-ui,Arial';for(const [i,line] of wrap(c,topic,860,2).entries())c.fillText(line,116,632+i*39);
 c.fillStyle='#152744';c.font='bold 49px system-ui,Arial';const lines=wrap(c,title,842,7);lines.forEach((line,i)=>c.fillText(line,116,735+i*67));
 let y=770+lines.length*67;
 if(type==='MCQ'){c.font='500 34px system-ui,Arial';c.fillStyle='#334A66';for(let i=0;i<2;i++){if(!options[i])continue;roundRect(c,112,y,857,98,20);c.fillStyle='#ECF5F8';c.fill();c.fillStyle='#324863';c.fillText(`${'AB'[i]}.  ${wrap(c,options[i],775,1)[0]||''}`,143,y+59);y+=121}c.font='bold 45px system-ui,Arial';c.fillStyle='#526780';c.fillText('…',120,y+35)}else{c.font='500 35px system-ui,Arial';c.fillStyle='#526780';wrap(c,excerpt,835,4).forEach((line,i)=>c.fillText(line,116,y+55+i*56));y+=235}
 c.textAlign='center';roundRect(c,115,1430,850,94,25);c.fillStyle='#DDF6ED';c.fill();c.fillStyle='#15595C';c.font='700 36px system-ui,Arial';c.fillText('Explore the full '+(type==='MCQ'?'question':'article'),540,1492);
 c.fillStyle='#FFFFFF';c.font='600 36px system-ui,Arial';c.fillText('Open the link to learn more',540,1660);c.fillStyle='#B9D8DF';c.font='500 31px system-ui,Arial';c.fillText('medspore.pages.dev',540,1730);
 return new Promise((resolve,reject)=>cvs.toBlob(blob=>blob?resolve(blob):reject(Error('story image failed')),'image/png'));
}
function wrapFull(context,text,width) {
 const rows=[''];
 for(const word of text.trim().split(/\s+/)){
  if(context.measureText(word).width>width)return null;
  const line=rows.at(-1);
  if(line&&context.measureText(line+' '+word).width>width)rows.push(word);
  else rows[rows.length-1]=line?line+' '+word:word;
 }
 return rows;
}
async function createQuestionStory({title,options,url}) {
 const canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1920;
 const c=canvas.getContext('2d');
 const background=c.createLinearGradient(0,0,1080,1920);
 background.addColorStop(0,'#11365d');background.addColorStop(1,'#132541');
 c.fillStyle=background;c.fillRect(0,0,1080,1920);
 const logo=new Image();logo.src='/assets/icons/icon-192.png';await logo.decode();
 c.drawImage(logo,83,125,104,104);
 c.fillStyle='#fff';c.font='600 64px system-ui';c.fillText('MedSpore',211,198);
 roundRect(c,70,315,940,1250,36);c.fillStyle='#f7fbff';c.fill();
 let measured;
 for(const size of [47,43,39,35,32,29,27]){
  c.font=`600 ${size}px system-ui`;const stem=wrapFull(c,title,823);
  const optSize=Math.max(25,size-7);
  c.font=`500 ${optSize}px system-ui`;const rows=options.map(option=>wrapFull(c,option,735));
  if(!stem||rows.some(row=>!row))continue;
  const total=stem.length*(size+12)+rows.reduce((n,row)=>n+row.length*(optSize+9)+26,0);
  if(total<=1000){measured={stem,rows,size,optSize};break}
 }
 if(!measured)return null;
 const {stem,rows,size,optSize}=measured;
 let y=410;
 c.fillStyle='#172d49';c.font=`600 ${size}px system-ui`;
 for(const line of stem){y+=size+12;c.fillText(line,124,y)}
 y+=26;
 for(const [index,row] of rows.entries()){
  const height=row.length*(optSize+9)+25;
  roundRect(c,121,y,838,height,14);c.fillStyle='#e7f1fa';c.fill();
  c.fillStyle='#235a9d';c.font=`650 ${optSize}px system-ui`;c.fillText('ABCD'[index]+'.',143,y+optSize+10);
  c.fillStyle='#213952';c.font=`500 ${optSize}px system-ui`;
  row.forEach((line,j)=>c.fillText(line,202,y+optSize+10+j*(optSize+9)));
  y+=height+7;
 }
 c.textAlign='center';c.fillStyle='#ffe2a5';c.font='600 40px system-ui';
 c.fillText('Know the answer? Practise on MedSpore',540,1680);
 c.fillStyle='#e1f0ff';c.font='31px system-ui';c.fillText(new URL(url).host,540,1740);
 return new Promise((resolve,reject)=>canvas.toBlob(blob=>blob?resolve(blob):reject(Error('story image failed')),'image/png'));
}
async function shareStory(args){try{const blob=await (args.type==='MCQ'?createQuestionStory(args):createStory(args));if(!blob){toast('This question is too long for a readable story. Share its link instead.');return}const file=new File([blob],`MedSpore-${args.type==='MCQ'?'MCQ':'Article'}-Story.png`,{type:'image/png'}),message=`${args.title}\nView on MedSpore: ${args.url}`;if(navigator.canShare?.({files:[file]})&&navigator.share){try{await navigator.share({files:[file],title:'MedSpore',text:message});return}catch(e){if(e.name==='AbortError')return}}const a=document.createElement('a'),local=URL.createObjectURL(blob);a.href=local;a.download=file.name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(local),1000);let copied=false;try{await navigator.clipboard.writeText(args.url);copied=true}catch{}toast(copied?'Story image saved and link copied.':'Story image saved. Share the question link separately.','success')}catch(e){console.warn(e);toast('Unable to create story image on this device.','error')}}
export function shareMCQStory(question){
 if(question.media){toast('Story export is unavailable for questions with an image pending redistribution review.');return}
 return shareStory({title:question.prompt,options:question.options,url:`${base}/question/?id=${encodeURIComponent(question.questionId||question.id)}`,type:'MCQ'});
}
export const shareArticleStory=a=>shareStory({title:a.title,topic:a.category,excerpt:a.preview,url:`${base}/articles/${encodeURIComponent(a.slug)}/`,type:'Article'});
