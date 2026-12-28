'use strict';
(() => {
  const toggle=document.querySelector('.toggle'),nav=document.querySelector('#navigation');
  if(toggle&&nav)document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.focus();}});
  function revealSection(){
    if(!location.hash)return;
    let id;try{id=decodeURIComponent(location.hash.slice(1));}catch(e){return;}
    const target=document.getElementById(id);
    if(!target)return;
    let changed=false;
    for(let ancestor=target.parentElement;ancestor;ancestor=ancestor.parentElement){
      if(ancestor.tagName==='DETAILS'&&!ancestor.open){ancestor.open=true;changed=true;}
    }
    if(target.matches('.course-feature,.research-tile')){
      const detail=target.querySelector(':scope > details, :scope > .research-copy > details');
      if(detail&&!detail.open){detail.open=true;changed=true;}
    }
    if(changed)requestAnimationFrame(()=>target.scrollIntoView({block:'start'}));
  }
  revealSection();
  window.addEventListener('hashchange',revealSection);
  const courseTools=document.querySelector('.course-tools');
  if(courseTools){
    const courses=[...document.querySelectorAll('.course-feature > details')];
    courseTools.classList.add('ready');
    courseTools.querySelectorAll('[data-course]').forEach(button=>button.addEventListener('click',()=>{
      const open=button.dataset.course==='open';
      courses.forEach(detail=>detail.open=open);
    }));
  }
  const experienceTools=document.querySelector('.experience-tools');
  if(experienceTools&&document.documentElement.classList.contains('flip-ready')){
    experienceTools.classList.add('ready');
    experienceTools.querySelectorAll('[data-cards]').forEach(button=>button.addEventListener('click',()=>{
      const showBack=button.dataset.cards==='back';
      document.querySelectorAll('.flip-card').forEach(card=>{
        if(card.classList.contains('is-flipped')!==showBack)card.querySelector('[data-flip="'+(showBack?'back':'front')+'"]').click();
      });
      button.focus({preventScroll:true});
    }));
  }
})();