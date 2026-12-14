'use strict';
(() => {
 const aliases={'#medias':'#photos-2026','#horaires':'#programme','#infos':'#pratique','#inscriptions':'#inscription'};
 function resolveLegacyLink(){
  const target=aliases[window.location.hash];
  if(!target)return;
  const section=document.querySelector(target);
  if(section){history.replaceState(null,'',target);section.scrollIntoView();}
 }
 resolveLegacyLink();
 window.addEventListener('hashchange',resolveLegacyLink);
})();
