'use strict';
(() => {
 const photos=bbbGalleryPhotos;
 const grid=document.getElementById('gallery-grid');
 const more=document.getElementById('gallery-more');
 const status=document.getElementById('gallery-status');
 const filters=[...document.querySelectorAll('[data-photographer]')];
 const viewer=document.getElementById('gallery-viewer');
 const image=document.getElementById('viewer-image');
 const counter=document.getElementById('viewer-counter');
 const credit=document.getElementById('viewer-credit');
 const download=document.getElementById('viewer-download');
 const loading=document.getElementById('viewer-loading');
 let currentPhotos=photos;
 let shown=0;
 let selectedIndex=0;
 let trigger=null;
 let touchStart=null;
 const photographerNames={magali:'Magali Cattarelli',fortiches:'Les Fortiches du Lauragais',lionel:'Lionel Ibos'};
 const creditName=photo=>photographerNames[photo.photographer];

 function addPhotos(limit=12){
  const batch=currentPhotos.slice(shown,shown+limit);
  const fragment=document.createDocumentFragment();
  batch.forEach((photo,offset)=>{
   const button=document.createElement('button');
   button.type='button';button.className='gallery-card';button.dataset.photoIndex=shown+offset;
   button.setAttribute('aria-label',`Agrandir la photo ${photo.number} de l’édition 2026 — ${creditName(photo)}`);
   const thumbnail=document.createElement('img');
   thumbnail.src=`photos-2026/thumbs/${photo.file}`;
   thumbnail.alt=`Boucle du Bois Barrat, 24 octobre 2026 — photo ${photo.number}`;
   thumbnail.width=photo.width;thumbnail.height=photo.height;thumbnail.loading='lazy';thumbnail.decoding='async';
   const label=document.createElement('span');label.className='gallery-card-label';
   const number=document.createElement('span');number.textContent=String(photo.number).padStart(3,'0');
   const icon=document.createElement('span');icon.textContent='↗';icon.setAttribute('aria-hidden','true');
   label.append(number,icon);button.append(thumbnail,label);fragment.append(button);
  });
  grid.append(fragment);shown+=batch.length;
  status.textContent=`${shown} photos affichées sur ${currentPhotos.length}`;
  more.hidden=shown>=currentPhotos.length;
 }

 filters.forEach(button=>button.addEventListener('click',()=>{
  const photographer=button.dataset.photographer;
  filters.forEach(filter=>filter.setAttribute('aria-pressed',String(filter===button)));
  currentPhotos=photographer==='all'?photos:photos.filter(photo=>photo.photographer===photographer);
  shown=0;grid.replaceChildren();addPhotos();
 }));

 more.addEventListener('click',()=>{
  const firstNew=shown;addPhotos(24);
  if(more.hidden)grid.querySelector(`[data-photo-index="${firstNew}"]`)?.focus({preventScroll:true});
 });

 function showPhoto(index){
  selectedIndex=(index+currentPhotos.length)%currentPhotos.length;
  const photo=currentPhotos[selectedIndex];
  loading.textContent='Chargement de la photo…';
  image.src=`photos-2026/${photo.file}`;
  image.alt=`Boucle du Bois Barrat, 24 octobre 2026 — photo ${photo.number}, crédit ${creditName(photo)}`;
  counter.textContent=`Photo ${selectedIndex+1} / ${currentPhotos.length}`;
  credit.textContent=`Crédit photo : ${creditName(photo)}`;
  download.href=image.src;download.download=`bbb-2026-${photo.file}`;
 }

 grid.addEventListener('click',event=>{
  const card=event.target.closest('[data-photo-index]');if(!card)return;
  trigger=card;showPhoto(Number(card.dataset.photoIndex));viewer.showModal();document.body.classList.add('modal-open');
 });
 image.addEventListener('load',()=>{loading.textContent='';});
 image.addEventListener('error',()=>{loading.textContent='La photo n’a pas pu être chargée. Réessayez avec les flèches de navigation.';});
 document.getElementById('viewer-prev').addEventListener('click',()=>showPhoto(selectedIndex-1));
 document.getElementById('viewer-next').addEventListener('click',()=>showPhoto(selectedIndex+1));
 document.getElementById('viewer-close').addEventListener('click',()=>viewer.close());
 viewer.addEventListener('close',()=>{document.body.classList.remove('modal-open');trigger?.focus({preventScroll:true});});
 viewer.addEventListener('keydown',event=>{
  if(event.key==='ArrowRight'){event.preventDefault();showPhoto(selectedIndex+1);}
  if(event.key==='ArrowLeft'){event.preventDefault();showPhoto(selectedIndex-1);}
 });
 viewer.addEventListener('click',event=>{
  if(event.target!==viewer)return;
  const bounds=viewer.getBoundingClientRect();
  if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)viewer.close();
 });
 image.addEventListener('touchstart',event=>{const touch=event.changedTouches[0];touchStart={x:touch.clientX,y:touch.clientY};},{passive:true});
 image.addEventListener('touchend',event=>{
  if(!touchStart)return;
  const touch=event.changedTouches[0];const dx=touch.clientX-touchStart.x;const dy=touch.clientY-touchStart.y;
  if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)showPhoto(selectedIndex+(dx<0?1:-1));touchStart=null;
 },{passive:true});
 addPhotos();
})();
