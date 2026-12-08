(() => {
 const root=document.querySelector('[data-pdf-url]');if(!root)return;
 const status=root.querySelector('.fda-pdf-status'),controls=root.querySelector('.fda-pdf-controls'),surface=root.querySelector('.fda-pdf-surface'),canvas=root.querySelector('canvas'),text=root.querySelector('[data-pdf-text]'),textPanel=root.querySelector('details');
 const previous=root.querySelector('[data-pdf-prev]'),next=root.querySelector('[data-pdf-next]'),input=root.querySelector('[data-pdf-page]'),zoom=root.querySelector('[data-pdf-zoom]');
 let pdf,current=1,busy=false,started=false;
 async function render(){
  if(busy||!pdf)return;busy=true;previous.disabled=next.disabled=input.disabled=zoom.disabled=true;status.textContent=`Loading page ${current}...`;
  try{
   const page=await pdf.getPage(current),original=page.getViewport({scale:1});
   const width=Math.max(200,root.clientWidth-32)*Number(zoom.value),scale=width/original.width,viewport=page.getViewport({scale}),ratio=Math.min(devicePixelRatio||1,2);
   canvas.width=Math.floor(viewport.width*ratio);canvas.height=Math.floor(viewport.height*ratio);canvas.style.width=viewport.width+'px';canvas.style.height=viewport.height+'px';
   surface.hidden=false;await page.render({canvasContext:canvas.getContext('2d'),viewport,transform:ratio===1?null:[ratio,0,0,ratio,0,0]}).promise;
   const content=await page.getTextContent();text.textContent=content.items.map(item=>item.str+(item.hasEOL?'\n':' ')).join('');textPanel.hidden=false;
   canvas.setAttribute('aria-label',`Page ${current} of ${pdf.numPages}. A text version is available below.`);input.value=current;status.textContent=`Page ${current} of ${pdf.numPages}`;
   root.dataset.renderedPage=String(current);
  }catch(error){status.textContent='This page could not be displayed. Use the download or open-PDF link above.';surface.hidden=true;textPanel.hidden=true;}
  finally{busy=false;input.disabled=zoom.disabled=false;previous.disabled=current<=1;next.disabled=current>=pdf.numPages;}
 }
 async function start(){if(started)return;started=true;
  try{const pdfjs=await import('/assets/vendor/pdfjs/pdf.mjs');pdfjs.GlobalWorkerOptions.workerSrc='/assets/vendor/pdfjs/pdf.worker.mjs';pdf=await pdfjs.getDocument({url:root.dataset.pdfUrl,wasmUrl:'/assets/vendor/pdfjs/wasm/',standardFontDataUrl:'/assets/vendor/pdfjs/standard_fonts/'}).promise;
   input.max=pdf.numPages;root.querySelector('[data-pdf-total]').textContent=`of ${pdf.numPages}`;controls.hidden=false;await render();
  }catch(error){status.textContent='The document reader could not load. Use the download or open-PDF link above.';}
 }
 previous.addEventListener('click',()=>{if(!busy&&current>1){current--;render();}});next.addEventListener('click',()=>{if(!busy&&pdf&&current<pdf.numPages){current++;render();}});
 input.addEventListener('change',()=>{if(!busy&&pdf){current=Math.max(1,Math.min(pdf.numPages,Math.floor(Number(input.value)||1)));render();}});zoom.addEventListener('change',render);
 let timer;addEventListener('resize',()=>{clearTimeout(timer);timer=setTimeout(()=>{if(pdf&&!busy)render();},200);});
 if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting)){observer.disconnect();start();}},{rootMargin:'300px'});observer.observe(root);}else start();
})();
