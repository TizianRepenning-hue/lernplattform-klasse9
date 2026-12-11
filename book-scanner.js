async function loadScript(src){return new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src;s.onload=resolve;s.onerror=()=>reject(new Error('Bibliothek konnte nicht geladen werden: '+src));document.head.append(s)})}
let bookOcrWorkerPromise=null;
let reportOcrProgress=()=>{};
async function getBookOcrWorker(){
 if(!window.Tesseract)await loadScript('https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js');
 if(!bookOcrWorkerPromise){
  bookOcrWorkerPromise=(async()=>{
   // Tesseract 5 reports failed language downloads through errorHandler.
   const worker=await new Promise((resolve,reject)=>{
    Tesseract.createWorker('deu+spa+eng',1,{
     errorHandler:error=>reject(new Error(String(error))),
     logger:m=>{
      if(m.status)reportOcrProgress('Texterkennung: '+m.status+(m.progress?' '+Math.round(m.progress*100)+'%':''));
     }
    }).then(resolve,reject);
   });
   await worker.setParameters({
    tessedit_pageseg_mode:'6',
    preserve_interword_spaces:'1'
   });
   return worker;
  })().catch(error=>{bookOcrWorkerPromise=null;throw error});
 }
 return bookOcrWorkerPromise;
}
async function prepareBookImage(source){
 let bitmap;
 if(source instanceof Blob)bitmap=await createImageBitmap(source);
 else bitmap=source;
 const scale=Math.min(2.2,2600/Math.max(bitmap.width,bitmap.height));
 const canvas=document.createElement('canvas');
 canvas.width=Math.max(1,Math.round(bitmap.width*scale));
 canvas.height=Math.max(1,Math.round(bitmap.height*scale));
 const ctx=canvas.getContext('2d',{willReadFrequently:true});
 ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);
 ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);
 if(source instanceof Blob)bitmap.close?.();
 const image=ctx.getImageData(0,0,canvas.width,canvas.height),d=image.data;
 for(let i=0;i<d.length;i+=4){
  const gray=.299*d[i]+.587*d[i+1]+.114*d[i+2];
  const enhanced=Math.max(0,Math.min(255,(gray-128)*1.28+128));
  d[i]=d[i+1]=d[i+2]=enhanced;
 }
 ctx.putImageData(image,0,0);
 return canvas;
}
async function recognizeBookCanvas(canvas){
 const worker=await getBookOcrWorker();
 const result=await worker.recognize(canvas);
 return (result.data.text||'').trim();
}
function extractPdfText(items){
 const lines=[];
 for(const item of items){
  if(!item.str?.trim())continue;
  const y=Math.round(item.transform?.[5]||0);
  let line=lines.find(x=>Math.abs(x.y-y)<=3);
  if(!line){line={y,parts:[]};lines.push(line)}
  line.parts.push({x:item.transform?.[4]||0,text:item.str});
 }
 return lines.sort((a,b)=>b.y-a.y).map(line=>line.parts.sort((a,b)=>a.x-b.x).map(x=>x.text).join(' ').replace(/\s+/g,' ').trim()).filter(Boolean).join('\n');
}
async function scanBook(fileOverride){
 const file=fileOverride||$('bookFile').files?.[0];
 if($('scanBook').disabled)return;
 if(!file){$('scanStatus').textContent='Bitte zuerst ein Foto oder PDF auswählen.';return}
 const out=$('scannedText'),status=$('scanStatus'),button=$('scanBook');
 const scope=editorBucket;
 const isCurrentScan=()=>scope===editorBucket;
 function report(message){if(isCurrentScan())status.textContent=message}
 reportOcrProgress=report;
 button.disabled=true;
 let pdfTask;
 try{
  if(file.type==='application/pdf'||file.name?.toLowerCase().endsWith('.pdf')){
   const pdfBase='https://cdn.jsdelivr.net/npm/pdfjs-dist@5.4.624/legacy/build/';
   const pdfjs=await import(pdfBase+'pdf.min.mjs');
   pdfjs.GlobalWorkerOptions.workerSrc=pdfBase+'pdf.worker.min.mjs';
   pdfTask=pdfjs.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false});
   const pdf=await pdfTask.promise;
   const pages=[];let ocrPages=0;
   const pageLimit=Math.min(pdf.numPages,30);
   for(let p=1;p<=pageLimit;p++){
    if(!isCurrentScan())return;
    report('PDF-Seite '+p+' von '+pageLimit+' wird gelesen …');
    const page=await pdf.getPage(p),pageContent=await page.getTextContent();
    let txt=extractPdfText(pageContent.items);
    const needsOcr=!txt;
    if(needsOcr&&ocrPages<20){
     const viewport=page.getViewport({scale:2.2});
     const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
     canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);
     await page.render({canvasContext:ctx,viewport}).promise;
     report('Buchseite '+p+': Bild wird verbessert und erkannt …');
     const prepared=await prepareBookImage(canvas);
     const recognized=await recognizeBookCanvas(prepared);
     if(recognized.length>txt.length)txt=recognized;
     ocrPages++;canvas.width=0;canvas.height=0;prepared.width=0;prepared.height=0;
    }
    pages.push('--- Seite '+p+' ---\n'+(txt||'[Auf dieser Seite wurde kein Text erkannt.]'));
   }
   if(!isCurrentScan())return;
   out.value=pages.join('\n\n');
   report('PDF verarbeitet: '+pageLimit+' von '+pdf.numPages+' Seiten gelesen; '+ocrPages+' Bildseiten zusätzlich erkannt. Bitte das Ergebnis kontrollieren.');
  }else if(file.type.startsWith('image/')||/\.(png|jpe?g|webp|gif|bmp|avif)$/i.test(file.name)){
   report('Bild wird verbessert (Größe, Graustufen und Kontrast) …');
   const prepared=await prepareBookImage(file);
   const txt=await recognizeBookCanvas(prepared);
   prepared.width=0;prepared.height=0;
   if(!isCurrentScan())return;
   out.value=txt;
   report(txt?'Texterkennung abgeschlossen. Das Bild wurde optimiert. Bitte besonders Zahlen, Fachbegriffe und Umlaute prüfen.':'Es wurde kein Text erkannt. Fotografiere die Seite möglichst gerade, scharf und bei gleichmäßigem Licht.');
  }else throw new Error('Bitte eine Bilddatei oder PDF auswählen.');
 }catch(err){
  report('Einlesen fehlgeschlagen: '+(err.message||'Unbekannter Fehler')+'. Prüfe deine Internetverbindung und versuche es erneut.');
 }finally{
  if(pdfTask)await pdfTask.destroy().catch(()=>{});
  reportOcrProgress=()=>{};
  button.disabled=false;
 }
}
let activeWebcamStream=null;
let webcamRequest=0;
function stopBookWebcam(){
 webcamRequest++;
 $('openCamera').disabled=false;
 $('openWebcam').disabled=false;
 if(activeWebcamStream){activeWebcamStream.getTracks().forEach(track=>track.stop());activeWebcamStream=null}
 const video=$('webcamVideo');if(video)video.srcObject=null;
 const panel=$('webcamPanel');if(panel)panel.hidden=true;
}
function initBookScanner(){
$('scanBook').onclick=()=>scanBook();
$('openCamera').onclick=()=>{
 const camera=$('cameraFile');
 camera.value='';
 try{
  $('scanStatus').textContent='Die iPhone-Kamera bzw. Fotoauswahl wird geöffnet …';
  camera.click();
 }catch(error){
  $('scanStatus').textContent='Die Kamera konnte nicht geöffnet werden. Nutze „Foto/PDF auswählen“. '+(error.message||'');
 }
};
$('openWebcam').onclick=async()=>{
 const panel=$('webcamPanel'),video=$('webcamVideo');
 if(!navigator.mediaDevices?.getUserMedia){
  $('scanStatus').textContent='Dieser Browser bietet hier keinen Webcam-Zugriff. Nutze „Foto/PDF auswählen“ oder öffne Lernwerk über eine sichere HTTPS-Adresse.';
  return;
 }
 const request=++webcamRequest;
 try{
  $('openCamera').disabled=true;$('openWebcam').disabled=true;$('scanStatus').textContent='Webcam wird gestartet. Bitte erlaube den Kamerazugriff im Browser …';
  const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1920},height:{ideal:1080}},audio:false});
  if(request!==webcamRequest){stream.getTracks().forEach(track=>track.stop());return}
  activeWebcamStream=stream;
  video.srcObject=stream;panel.hidden=false;await video.play();
  if(request!==webcamRequest)return;
  $('scanStatus').textContent='Webcam ist bereit. Richte die Buchseite gut sichtbar aus und nimm ein Foto auf.';
 }catch(error){
  if(request!==webcamRequest)return;
  stopBookWebcam();
  const messages={NotAllowedError:'Der Kamerazugriff wurde blockiert. Erlaube die Kamera in den Website-Einstellungen deines Browsers.',NotFoundError:'Es wurde keine Kamera gefunden. Nutze „Foto/PDF auswählen“.',NotReadableError:'Die Kamera wird gerade von einem anderen Programm verwendet. Schließe dieses Programm und versuche es erneut.',SecurityError:'Die Webcam benötigt eine sichere HTTPS-Verbindung.'};
  $('scanStatus').textContent=(messages[error.name]||'Die Webcam konnte nicht gestartet werden.')+' Du kannst stattdessen ein Foto oder PDF auswählen.';
 }
};
$('captureBookPhoto').onclick=async()=>{
 const video=$('webcamVideo');
 if(!video.videoWidth||!video.videoHeight){$('scanStatus').textContent='Die Kamera ist noch nicht bereit. Bitte einen Moment warten.';return}
 try{
  const canvas=document.createElement('canvas');canvas.width=video.videoWidth;canvas.height=video.videoHeight;
  const ctx=canvas.getContext('2d');ctx.drawImage(video,0,0,canvas.width,canvas.height);
  const blob=await new Promise((resolve,reject)=>canvas.toBlob(value=>value?resolve(value):reject(new Error('Foto konnte nicht erstellt werden.')),'image/jpeg',0.94));
  const photo=new File([blob],'buchseite-webcam.jpg',{type:'image/jpeg',lastModified:Date.now()});
  stopBookWebcam();$('scanStatus').textContent='Foto aufgenommen. Die Texterkennung startet …';await scanBook(photo);
 }catch(error){$('scanStatus').textContent='Foto konnte nicht verarbeitet werden: '+(error.message||'Unbekannter Fehler')}
};
$('closeWebcam').onclick=()=>{stopBookWebcam();$('scanStatus').textContent='Webcam geschlossen.'};
$('cameraFile').onchange=()=>{const file=$('cameraFile').files?.[0];if(file)scanBook(file)};
}
