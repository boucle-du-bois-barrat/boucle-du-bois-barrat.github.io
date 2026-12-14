'use strict';
const races={
 trail17:{name:'La grande BBB',distance:'17',unit:'km',time:'9 h 15',kicker:'LE GRAND FORMAT',kind:'Trail nature',description:'17 kilomètres pour prolonger le plaisir sur les chemins du Bois Barrat et les coteaux du Lauragais. Le grand rendez-vous trail de la matinée.',elevation:'434 m D+ annoncés',note:'Tracé définitif à venir'},
 trail12:{name:'La BBB',distance:'12',unit:'km',time:'9 h 30',kicker:'LE FORMAT CHALLENGE LÉVY',kind:'Trail · Challenge Lévy',description:'Le trail de 12 kilomètres de la Boucle du Bois Barrat, au départ de Montesquieu-Lauragais. Des chemins, le bois et le plaisir de partager une course de village.',elevation:'À confirmer pour 2027',note:'Challenge Lévy'},
 walk10:{name:'La marche du bois',distance:'10',unit:'km',time:'9 h 00',kicker:'PRENDRE LE TEMPS DU BOIS',kind:'Marche nature',description:'10 kilomètres pour découvrir le Bois Barrat à votre rythme. Une matinée sur les chemins, à partager avec celles et ceux qui aiment marcher.',elevation:'À venir',note:'Premier départ de la matinée'},
 walk5:{name:'La marche du canal',distance:'5',unit:'km',time:'9 h 45',kicker:'LA BOUCLE CÔTÉ CANAL',kind:'Marche',description:'Une marche de 5 kilomètres du côté du canal. Le format court de la matinée pour profiter du Lauragais en prenant son temps.',elevation:'À venir',note:'Parcours détaillé à venir'},
 kids:{name:'Les courses enfants',distance:'À venir',unit:'',time:'11 h 30',kicker:'LES PETITES FOULÉES, LES GRANDS SOURIRES',kind:'Courses enfants',description:'À 11 h 30, place aux enfants ! Une occasion de vivre le plaisir du départ et les encouragements du village. Les catégories et les distances seront précisées dans le règlement 2027.',elevation:'Selon la course',note:'Catégories et modalités à venir'}
};
const $=s=>document.querySelector(s);
const tabs=[...document.querySelectorAll('[role="tab"]')];
let selected='trail17';
function selectRace(id,{focus=false,scrollTab=false}={}){
 if(!Object.hasOwn(races,id))return;
 selected=id;
 const r=races[id];
 tabs.forEach(tab=>{const active=tab.dataset.race===id;tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1;if(active&&focus)tab.focus();if(active&&scrollTab)tab.scrollIntoView({behavior:'smooth',block:'nearest',inline:'nearest'});});
 $('#race-panel').setAttribute('aria-labelledby','tab-'+id);
 $('#race-name').textContent=r.name;$('#race-description').textContent=r.description;$('#race-kicker').textContent=r.kicker;$('#race-kind').textContent=r.kind;$('#race-time').textContent=r.time;$('#race-elevation').textContent=r.elevation;$('#race-note').textContent=r.note;
 const distance=$('#race-distance');distance.replaceChildren(document.createTextNode(r.distance));if(r.unit){const unit=document.createElement('small');unit.textContent=' '+r.unit;distance.append(unit);}
 const selection=$('#registration-selection');selection.replaceChildren(document.createTextNode(r.name));const detail=document.createElement('span');detail.textContent=(r.unit?r.distance+' '+r.unit+' · ':'')+r.time;selection.append(detail);
}
tabs.forEach((tab,i)=>{
 tab.addEventListener('click',()=>selectRace(tab.dataset.race));
 tab.addEventListener('keydown',event=>{let index=null;if(event.key==='ArrowRight')index=(i+1)%tabs.length;if(event.key==='ArrowLeft')index=(i+tabs.length-1)%tabs.length;if(event.key==='Home')index=0;if(event.key==='End')index=tabs.length-1;if(index!==null){event.preventDefault();selectRace(tabs[index].dataset.race,{focus:true,scrollTab:true});}});
});
document.querySelectorAll('[data-select]').forEach(link=>link.addEventListener('click',()=>selectRace(link.dataset.select)));
let toastTimeout;
function toast(message){$('.toast').textContent=message;$('.toast').classList.add('visible');clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>$('.toast').classList.remove('visible'),3500);}
$('#choose-race').addEventListener('click',()=>{$('#inscription').scrollIntoView({behavior:'smooth'});toast(races[selected].name+' sélectionnée · '+races[selected].time);});
const menuButton=$('.menu-toggle'),menu=$('#mobile-menu');
function closeMenu(){menuButton.setAttribute('aria-expanded','false');menu.hidden=true;$('.menu-label').textContent='Menu';}
menuButton.addEventListener('click',()=>{const isOpen=menuButton.getAttribute('aria-expanded')==='true';menuButton.setAttribute('aria-expanded',String(!isOpen));menu.hidden=isOpen;$('.menu-label').textContent=isOpen?'Menu':'Fermer';});
menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!menu.hidden){closeMenu();menuButton.focus();}});
document.addEventListener('click',event=>{if(!menu.hidden&&!$('.site-header').contains(event.target))closeMenu();});
window.matchMedia('(min-width:761px)').addEventListener('change',event=>{if(event.matches)closeMenu();});
const dialog=$('#poster-dialog');$('#poster-open').addEventListener('click',()=>{dialog.showModal();document.body.classList.add('modal-open');});$('.dialog-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>document.body.classList.remove('modal-open'));dialog.addEventListener('click',event=>{if(event.target===dialog){const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close();}});
$('#calendar-download').addEventListener('click',()=>{
 const text=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//La BBB//Boucle du Bois Barrat 2027//FR','CALSCALE:GREGORIAN','METHOD:PUBLISH','BEGIN:VEVENT','UID:bbb-20270606@bbb.local','DTSTAMP:20261111T150000Z','DTSTART:20270606T070000Z','DTEND:20270606T100000Z','SUMMARY:La BBB — Boucle du Bois Barrat 2027','LOCATION:Montesquieu-Lauragais 31450 France','DESCRIPTION:Dimanche 6 juin 2027. Marche 10 km 9 h 00 / Trail 17 km 9 h 15 / Trail 12 km 9 h 30 / Marche 5 km 9 h 45 / Courses enfants 11 h 30. Fin de matinée indicative. Accueil et modalités à préciser.','END:VEVENT','END:VCALENDAR',''].join('\r\n');
 const url=URL.createObjectURL(new Blob([text],{type:'text/calendar;charset=utf-8'}));const link=document.createElement('a');link.href=url;link.download='la-bbb-6-juin-2027.ics';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),2000);toast('Le rendez-vous BBB est prêt à ajouter à votre agenda.');
});
