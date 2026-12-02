(()=>{'use strict';
const raw=window.SALVATION_CONFIG?.liveExperienceUrl;
if(!raw)return;
let url;
try{url=new URL(raw)}catch{console.error('SALVATION_CONFIG.liveExperienceUrl must be a valid HTTPS URL.');return}
if(url.protocol!=='https:'||url.username||url.password){console.error('SALVATION_CONFIG.liveExperienceUrl must be a public HTTPS URL without embedded credentials.');return}
const link=document.querySelector('[data-watch-scroll]');
if(!link){console.error('Live experience link target was not found.');return}
link.href=url.href;
link.target='_blank';
link.rel='noopener noreferrer';
link.removeAttribute('data-watch-scroll');
link.textContent='Enter live experience ↗';
link.setAttribute('aria-label','Open the Salvation City live experience in a new tab');
})();
