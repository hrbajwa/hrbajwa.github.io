(()=>{'use strict';
  const year=document.getElementById('year'); if(year) year.textContent=String(new Date().getFullYear());
  const form=document.getElementById('collaboration-form');
  if(form) form.addEventListener('submit',()=>{
    const subject=document.getElementById('collab-subject');
    const hidden=document.getElementById('form-email-subject');
    if(hidden) hidden.value=subject&&subject.value.trim()?('Academic website: '+subject.value.trim().slice(0,120)):'New academic website inquiry';
  });
  const dialog=document.getElementById('figure-lightbox');
  if(!dialog||typeof dialog.showModal!=='function')return;
  const image=dialog.querySelector('#figure-lightbox-image');
  const title=dialog.querySelector('#figure-lightbox-title');
  const close=dialog.querySelector('.figure-lightbox-close');
  const zoom=dialog.querySelector('.figure-lightbox-zoom');
  const viewport=dialog.querySelector('.figure-lightbox-viewport');
  const original=dialog.querySelector('.figure-lightbox-original');
  let lastTrigger=null;
  const changeZoom=(isZoomed)=>{
    viewport.classList.toggle('is-zoomed',isZoomed);
    zoom.setAttribute('aria-pressed',String(isZoomed));
    zoom.textContent=isZoomed?'Fit to screen':'Zoom to 100%';
    viewport.scrollTop=0;viewport.scrollLeft=0;
  };
  for(const link of document.querySelectorAll('a[data-figure-full]')){
    link.addEventListener('click',ev=>{
      ev.preventDefault();lastTrigger=link;
      image.src=link.dataset.figureFull;
      image.alt=link.querySelector('img')?.alt||'Enlarged image';
      title.textContent=link.dataset.figureTitle||'Enlarged image';
      original.href=link.dataset.figureFull;
      changeZoom(false);dialog.showModal();close.focus();
    });
  }
  zoom.addEventListener('click',()=>changeZoom(!viewport.classList.contains('is-zoomed')));
  close.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  dialog.addEventListener('close',()=>lastTrigger?.focus());
})();
