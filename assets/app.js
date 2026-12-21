const portable=false;
let lang="en";
const t=k=>copy[lang][k]||k;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function ui(en,ar){return lang==="en"?en:ar}
function architecture(meta){return '<div class="project-architecture"><span class="architecture-caption">'+ui("Solution Architecture · Simplified","تصميم الحل · مخطط مبسط")+'</span><div class="architecture-flow">'+meta[lang].flow.map(n=>'<div class="architecture-node">'+esc(n)+'</div>').join('<span class="architecture-arrow" aria-hidden="true">'+(lang==="en"?"→":"←")+'</span>')+'</div></div>'}
function achievement(meta){let x=meta[lang];return '<div class="case-evidence">'+(x.metric?'<strong dir="ltr">'+esc(x.metric)+'</strong>':'')+'<span>'+esc(x.result)+'</span></div>'}
function techChips(tags,max){return '<div class="project-tech">'+tags.slice(0,max).map(tag=>{const found=skillData.find(s=>s[0]===tag)||(tag==="Dynamics 365 Sales"?skillData[0]:null);return '<span class="tech-chip">'+(found&&found[3]?'<img class="tech-logo" src="'+esc(found[3])+'" alt="" loading="lazy" decoding="async">':'')+esc(tag)+'</span>'}).join("")+'</div>'}
function caseTableRows(items){return items.map(x=>'<div class="case-compare-row"><strong>'+esc(x[0])+'</strong><p>'+esc(x[1])+'</p></div>').join('')}
function logicalDiagram(d){return '<figure class="logical-diagram"><figcaption><h4>'+esc(d.title)+'</h4><small>'+esc(d.note)+'</small></figcaption><div class="diagram-lanes">'+d.rows.map((row,i)=>'<div class="diagram-lane" style="--nodes:'+row.length+'">'+row.map((n,j)=>'<div class="diagram-node"><strong>'+esc(n[0])+'</strong><small>'+esc(n[1])+'</small></div>'+(j<row.length-1?'<span class="diagram-arrow" aria-hidden="true">'+ui('→','←')+'</span>':'')).join('')+'</div>').join('')+'</div><p class="diagram-caption">'+esc(d.caption)+'</p></figure>'}
function cvMarkup(){
  const isEn=lang==='en';
  const cv=cvProfile[lang];
  const link=(href,label,cls='')=>'<a class="'+cls+'" href="'+esc(href)+'" target="_blank" rel="noopener noreferrer">'+label+'</a>';
  const english=(value)=>'<bdi lang="en" dir="ltr">'+esc(value)+'</bdi>';
  function text(value){
    if(isEn)return esc(value);
    if(/^[\x20-\x7E]+$/.test(value))return english(value);
    return value.split(/([A-Za-z0-9][A-Za-z0-9#/.&-]*(?: [A-Za-z0-9][A-Za-z0-9#/.&-]*)*)/g)
      .map((piece,i)=>i%2?english(piece):esc(piece)).join('');
  }
  const [linkedin,github,employer,learn,harvard]=cvProfile.links;
  const email=cvProfile.email.join('@');
  const identity='<header class="cv-identity"><h2>'+esc(cv.name)+'</h2>'+
    '<p class="cv-role">'+text(cv.role)+'</p>'+
    '<div class="cv-contact"><a dir="ltr" href="mailto:'+esc(email)+'">'+esc(email)+'</a>'+
    '<span>'+esc(cv.location)+'</span></div>'+
    '<div class="cv-social">'+link(linkedin,'<svg class="social-mark linkedin-mark" aria-hidden="true" focusable="false" width="21" height="21" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="#0077B5" d="M22.2,0H1.8C0.8,0,0,0.8,0,1.7v20.5c0,1,0.8,1.7,1.8,1.7h20.5c1,0,1.8-0.8,1.8-1.7V1.7C24,0.8,23.2,0,22.2,0z"/><path fill="#FFFFFF" d="M3.6,9h3.6v11.5H3.6V9z M5.3,3.3c1.1,0,2.1,0.9,2.1,2.1S6.5,7.4,5.3,7.4c-1.1,0-2.1-0.9-2.1-2.1S4.2,3.3,5.3,3.3"/><path fill="#FFFFFF" d="M9.4,9h3.4v1.6h0c0.5-0.9,1.6-1.8,3.4-1.8c3.6,0,4.3,2.4,4.3,5.5v6.3h-3.6v-5.6c0-1.3,0-3-1.9-3c-1.9,0-2.1,1.4-2.1,2.9v5.7H9.4V9z"/></svg><span class="cv-long">'+english(linkedin.replace('https://www.',''))+'</span><span class="cv-compact" lang="en">LinkedIn</span>')+
    link(github,'<svg class="social-mark github-mark" aria-hidden="true" focusable="false" width="23" height="23" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M10.226 17.284c-2.965-.36-5.054-2.493-5.054-5.256 0-1.123.404-2.336 1.078-3.144-.292-.741-.247-2.314.09-2.965.898-.112 2.111.36 2.83 1.01.853-.269 1.752-.404 2.853-.404 1.1 0 1.999.135 2.807.382.696-.629 1.932-1.1 2.83-.988.315.606.36 2.179.067 2.942.72.854 1.101 2 1.101 3.167 0 2.763-2.089 4.852-5.098 5.234.763.494 1.28 1.572 1.28 2.807v2.336c0 .674.561 1.056 1.235.786 4.066-1.55 7.255-5.615 7.255-10.646C23.5 6.188 18.334 1 11.978 1 5.62 1 .5 6.188.5 12.545c0 4.986 3.167 9.12 7.435 10.669.606.225 1.19-.18 1.19-.786V20.63a2.9 2.9 0 0 1-1.078.224c-1.483 0-2.359-.808-2.987-2.313-.247-.607-.517-.966-1.034-1.033-.27-.023-.359-.135-.359-.27 0-.27.45-.471.898-.471.652 0 1.213.404 1.797 1.235.45.651.921.943 1.483.943.561 0 .92-.202 1.437-.719.382-.381.674-.718.944-.943"/></svg><span class="cv-long">'+english(github.replace('https://',''))+'</span><span class="cv-compact" lang="en">GitHub</span>')+'</div></header>';
  const section=(key,content)=>'<section class="cv-section"><h3>'+esc(t(key))+'</h3>'+content+'</section>';
  const skills='<div class="cv-skills">'+cv.skills.map(([category,...items])=>
    '<section class="cv-group"><h4>'+text(category)+'</h4><ul role="list">'+items.map(item=>
      '<li>'+text(item)+'</li>').join('')+'</ul></section>').join('')+'</div>';
  const jobs=experience.map((e,i)=>{
    const label=i===0?link(employer,'<img src="'+esc(pioneersLogo)+'" width="15" height="15" alt="">'+english(cv.companies[i])):esc(cv.companies[i]);
    return '<section class="cv-job"><header><div class="cv-job-heading"><h4>'+text(e[lang].role)+'</h4>'+
      '<span class="cv-date">'+esc(isEn?e.date:e.dateAr)+'</span></div><div class="cv-employer">'+label+'</div></header>'+
      '<ul>'+e[lang].bullets.map(b=>'<li>'+text(b)+'</li>').join('')+'</ul></section>';
  }).join('');
  const credentialLinks=[learn,null,harvard];
  const credentials='<ul class="cv-credentials" role="list">'+cv.credentials.map((credential,i)=>{
    const label=english(credential);
    const href=credentialLinks[i];
    return '<li><span>'+(href?link(href,label+'<span class="cv-arrow" aria-hidden="true"> ↗</span>'):label)+'</span>'+
      '<span class="cv-date">'+esc(cv.dates[i])+'</span></li>';
  }).join('')+'</ul>';
  const degree='<div class="cv-education"><span>'+text(cv.degree)+'</span><span class="cv-date">'+esc(cvProfile.year)+'</span></div>';
  return '<article class="cv-document" lang="'+lang+'">'+identity+
    section('summary','<p>'+text(summary[lang])+'</p>')+section('skills',skills)+section('experience',jobs)+
    section('certifications',credentials)+section('education',degree)+'</article>';
}

function appearance(){const actual=themeMode==="system"?(darkMedia.matches?"dark":"light"):themeMode;document.documentElement.dataset.theme=actual;const b=document.getElementById("theme");b.textContent=themeMode==="system"?"◐":themeMode==="light"?"☀":"☾";b.title=t("theme"+themeMode[0].toUpperCase()+themeMode.slice(1));b.setAttribute("aria-label",b.title);document.querySelector('meta[name=theme-color]').content=actual==="dark"?"#151515":"#f7f6f3"}
function bindImages(root=document){root.querySelectorAll(".client-logo,.tech-logo").forEach(img=>{const fail=()=>{if(img.classList.contains("client-logo"))img.parentElement.hidden=true;else img.hidden=true};img.addEventListener("error",fail,{once:true});if(img.complete&&img.naturalWidth===0)fail()});root.querySelectorAll(".skill-icon img").forEach(img=>{const fail=()=>{img.style.display="none";img.parentElement.classList.add("no-img")};img.addEventListener("error",fail,{once:true});if(img.complete&&img.naturalWidth===0)fail()})}
function count(){if(counterDone)return;counterDone=true;const el=document.getElementById("counter");if(reduceMedia.matches){el.textContent="10+";return}const start=performance.now();function tick(time){const progress=Math.min((time-start)/1250,1);el.textContent=progress>=1?"10+":Math.floor(10*(1-Math.pow(1-progress,2)));if(progress<1)requestAnimationFrame(tick)}requestAnimationFrame(tick)}
function projectStatus(meta){
  const live=meta.status==='live';
  const label=live ? ui('Live in Production','يعمل في الإنتاج') : ui('In Progress','قيد التنفيذ');
  return '<span class="case-status '+(live?'live':'planned')+'"><span>'+esc(label)+'</span></span>';
}
function projectFacts(d,meta){
  const target=meta.expectedGoLive;
  const facts=[
    [ui('Start Date','تاريخ البداية'),d.start],
    [target?ui('Expected Go-Live','التشغيل المتوقع'):ui('Go-Live','التشغيل'),d.end],
    [target?ui('Planned Duration','المدة المخططة'):ui('Duration','المدة'),d.duration],
    [ui('Project Team','فريق المشروع'),d.team]
  ];
  return facts.map(([label,value],i)=>{
    const planned=target&&i===1;
    const text=planned?'<time datetime="'+esc(target)+'">'+esc(value)+'</time>':esc(value);
    return '<div><small>'+esc(label)+'</small><strong>'+text+'</strong>'+
      (planned?'<small data-remaining hidden></small>':'')+'</div>';
  }).join('');
}
// Count calendar days to the target. Only a confirmed deployment changes status.
function remainingLabel(target,now=new Date()){
  const calendar=new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit'});
  const p=Object.fromEntries(calendar.formatToParts(now).map(x=>[x.type,x.value]));
  const days=(Date.parse(target+'T00:00:00Z')-Date.UTC(+p.year,+p.month-1,+p.day))/86400000;
  if(!Number.isFinite(days)||days<0)return '';
  if(days===0)return ui('Target Date Today','الموعد المخطط اليوم');
  if(days===1)return ui('1 Day Remaining','متبقٍ يوم واحد');
  const arabic=days===2?'متبقي يومان':'متبقي '+days+(days<=10?' أيام':' يومًا');
  return ui(days+' Days Remaining',arabic);
}
function refreshRemaining(){
  const note=document.querySelector('#reader:not([hidden]) [data-remaining]');
  if(!note)return;
  const text=remainingLabel(note.parentElement.querySelector('time').dateTime);
  note.textContent=text;
  note.hidden=!text;
}

function flagshipMarkup(index){const f=flagshipCases[index],d=f[lang],m=projectPresentation[index];
  return '<article class="case-detail flagship-detail"><header class="case-hero"><div class="case-hero-top">'+clientIcon(m)+'<span class="case-industry">'+esc(m[lang].industry)+'</span>'+projectStatus(m)+'</div><h1 class="detail-heading">'+esc(d.title)+'</h1><p class="case-lead">'+esc(d.short)+'</p><div class="case-nda">'+esc(ui('Anonymized Case Study · Conceptual architecture','دراسة حالة مجهّلة · معمارية تصورية'))+'</div></header><div class="case-facts">'+projectFacts(d,m)+'</div><section class="case-block"><h2>'+ui('My Role & Delivery Ownership','دوري ومسؤوليات التنفيذ')+'</h2><p>'+esc(d.scope)+'</p><div class="department-label">'+ui('Business Departments','أقسام الأعمال')+'</div><div class="department-list">'+d.departments.map(x=>'<span>'+esc(x)+'</span>').join('')+'</div></section><section class="case-block"><h2>'+ui('Business Challenge','تحديات الأعمال')+'</h2><p>'+esc(d.challenge)+'</p><div class="case-comparison"><div class="case-before"><h5>'+ui('Before','قبل')+'</h5>'+caseTableRows(d.before)+'</div><div class="case-after"><h5>'+ui('After','بعد')+'</h5>'+caseTableRows(d.after)+'</div></div></section><section class="case-block architecture-block"><h2>'+ui('Solution Architecture','معمارية الحل')+'</h2>'+d.diagrams.map(logicalDiagram).join('')+'</section><section class="case-block"><h2>'+ui('Technical Implementation','التنفيذ التقني')+'</h2><ul class="implementation-list">'+d.bullets.map(b=>'<li>'+esc(b)+'</li>').join('')+'</ul></section><section class="case-block impact-section"><h2>'+ui('Business Impact','الأثر على الأعمال')+'</h2><div class="impact-metrics">'+d.metrics.map(x=>'<div><strong>'+esc(x[0])+'</strong><small>'+esc(x[1])+'</small></div>').join('')+'</div><p>'+esc(d.impact)+'</p></section><section class="case-block"><h2>'+ui('Technology Stack','التقنيات المستخدمة')+'</h2>'+techChips(f.tags,f.tags.length)+'</section></article>'}
const routes=['retails','travel-tourism','visitor-access','property-management','commission-automation'];
const PDF='A.Elshahawy_CRM_TechnoFunctional_Consultant_CV.pdf';
const projectURL=i=>portable?'#project/'+routes[i]:routes[i]+'.html';
const homeURL=()=>portable?'#work':'index.html#work';
const arrow='<svg class="next-arrow" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>';
const number=i=>String(i+1).padStart(2,'0');
function clientIcon(meta){
  const id=projects[projectPresentation.indexOf(meta)].icon;
  const image={travel:'assets/Travel.svg',property:'assets/Realeste.svg'}[id];
  const path=id==='retail'?'M5 8h14l1.3 12.5H3.7ZM9 10V6a3 3 0 0 1 6 0v4':'M2.5 20.5h19M5 20V4h14v16m-9 0v-4h4v4M9 8h1m4 0h1m-6 4h1m4 0h1';
  return `<span class="sector-symbol" aria-hidden="true">${image?'<img src="'+image+'" alt="">':'<svg width="29" height="29" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="'+path+'"/></svg>'}</span>`;
}
function projectRows(){
  return `<ul class="case-list">${projectPresentation.map((m,i)=>`<li><a data-route href="${projectURL(i)}">${clientIcon(m)}
    <span class="row-name"><span class="row-meta"><span class="row-industry">${esc(m[lang].industry)}</span>${projectStatus(m)}</span><strong>${esc(m[lang].title)}</strong></span>
    <span class="go-case">${arrow}</span></a></li>`).join('')}</ul>`;
}
function method(){
  return `<div class="method-count"><strong id="counter" dir="ltr">10+</strong><span>${esc(t('projectCount'))}<small>${esc(t('countNote'))}</small></span></div>
  <h3 class="method-title">${esc(t('flowTitle'))}</h3>
  <ol class="process-list">${approaches.map(a=>`<li><h4>${esc(a[lang][0])}</h4><p>${esc(a[lang][1])}</p></li>`).join('')}</ol>`;
}
function skillList(){
  return `<ul class="toolset" role="list">${skillData.map(s=>`<li class="tool-item">
    <span class="skill-icon${s[3]?'':' no-img'}" style="--icon:${s[2]}">${s[3]?'<img loading="lazy" alt="" src="'+esc(s[3])+'">':''}<span class="fallback" aria-hidden="true">${esc(s[1])}</span></span>
    <div><strong dir="ltr">${esc(s[0])}</strong><small>${esc(s[lang==='en'?4:5])}</small></div></li>`).join('')}</ul>`;
}
function roleTitle(title){const text=esc(title).replace(/Dynamics 365 CRM|Techno-Functional/g,phrase=>'<bdi dir="ltr" class="role-term">'+phrase+'</bdi>');return '<span class="role-line">'+text+'</span>'}
function jobBrand(freelance){
  if(freelance)return `<svg class="consultant-mark" aria-hidden="true" viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
    <rect x="6" y="7.5" width="36" height="27" rx="3.5"/>
    <path d="M2 35h16l2 2h8l2-2h16l-2.5 4a4 4 0 0 1-3.4 1.8H7.9A4 4 0 0 1 4.5 39Z"/>
    <path d="m18 16-5 5 5 5m12-10 5 5-5 5m-4-12-4 14"/>
  </svg>`;
const site = cvProfile.links[2];
  const hint=ui('Open the Pioneers IT website in a new tab','فتح موقع Pioneers IT في علامة تبويب جديدة');
  return `<a class="employer-link" href="${esc(site)}" target="_blank" rel="noopener noreferrer" title="${esc(hint)}" aria-label="${esc(hint)}"><img src="${esc(pioneersLogo)}" alt="Pioneers IT" width="44" height="44"></a>`;
}
function jobs(){
  return '<div class="job-pairs">'+experience.map((e,i)=>`<article class="position">
    <div class="job-brand">${jobBrand(i!==0)}</div>
    <div class="employment">
      <b dir="auto">${esc(lang==='ar'&&e.companyAr?e.companyAr:e.company)}</b>
      ${i?`<small class="past-period">${esc(lang==='en'?e.date:e.dateAr)}</small>`:`<small class="working-now"><span>${esc(t('currentEmployer'))}<span class="date-separator"> · </span><span class="start-date">${esc(t('currentSince'))}</span></span></small>`}
      <h3>${roleTitle(e[lang].role)}</h3>
    </div></article>`).join('')+`</div><div class="career-buttons"><a class="primary" href="${PDF}" download="${PDF}">${esc(t('downloadCV'))}</a><a class="ghost" href="${PDF}" data-open="cv">${esc(t('viewCV'))}</a></div>`;
}
function connect(){
  return `<div class="contact-copy"><h3>${esc(t('closeTitle'))}</h3></div>
  <div class="career-buttons"><a class="hire" href="mailto:&#97;&#98;&#100;&#117;&#108;&#114;&#104;&#109;&#97;&#110;&#115;&#104;&#97;&#104;&#97;&#119;&#105;&#64;&#103;&#109;&#97;&#105;&#108;&#46;&#99;&#111;&#109;?subject=Career%20Opportunity" data-email>${esc(t('hire'))}</a>
  <a class="ghost" href="https://www.linkedin.com/in/abdulrhman-elshahawi-418ab5239/" target="_blank" rel="noopener noreferrer"><svg class="social-mark linkedin-mark" aria-hidden="true" focusable="false" width="21" height="21" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="#0077B5" d="M22.2,0H1.8C0.8,0,0,0.8,0,1.7v20.5c0,1,0.8,1.7,1.8,1.7h20.5c1,0,1.8-0.8,1.8-1.7V1.7C24,0.8,23.2,0,22.2,0z"/><path fill="#FFFFFF" d="M3.6,9h3.6v11.5H3.6V9z M5.3,3.3c1.1,0,2.1,0.9,2.1,2.1S6.5,7.4,5.3,7.4c-1.1,0-2.1-0.9-2.1-2.1S4.2,3.3,5.3,3.3"/><path fill="#FFFFFF" d="M9.4,9h3.4v1.6h0c0.5-0.9,1.6-1.8,3.4-1.8c3.6,0,4.3,2.4,4.3,5.5v6.3h-3.6v-5.6c0-1.3,0-3-1.9-3c-1.9,0-2.1,1.4-2.1,2.9v5.7H9.4V9z"/></svg><span lang="en" dir="ltr">LinkedIn</span></a><a class="ghost" href="https://github.com/sHaHawi-305" target="_blank" rel="noopener noreferrer"><svg class="social-mark github-mark" aria-hidden="true" focusable="false" width="23" height="23" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor"><path d="M10.226 17.284c-2.965-.36-5.054-2.493-5.054-5.256 0-1.123.404-2.336 1.078-3.144-.292-.741-.247-2.314.09-2.965.898-.112 2.111.36 2.83 1.01.853-.269 1.752-.404 2.853-.404 1.1 0 1.999.135 2.807.382.696-.629 1.932-1.1 2.83-.988.315.606.36 2.179.067 2.942.72.854 1.101 2 1.101 3.167 0 2.763-2.089 4.852-5.098 5.234.763.494 1.28 1.572 1.28 2.807v2.336c0 .674.561 1.056 1.235.786 4.066-1.55 7.255-5.615 7.255-10.646C23.5 6.188 18.334 1 11.978 1 5.62 1 .5 6.188.5 12.545c0 4.986 3.167 9.12 7.435 10.669.606.225 1.19-.18 1.19-.786V20.63a2.9 2.9 0 0 1-1.078.224c-1.483 0-2.359-.808-2.987-2.313-.247-.607-.517-.966-1.034-1.033-.27-.023-.359-.135-.359-.27 0-.27.45-.471.898-.471.652 0 1.213.404 1.797 1.235.45.651.921.943 1.483.943.561 0 .92-.202 1.437-.719.382-.381.674-.718.944-.943"/></svg><span lang="en" dir="ltr">GitHub</span></a></div>`;
}
function stops(){
  const parts=[['story','approach',method],['expertise','skills',skillList],['work','projects',projectRows],['career','experience',jobs],['contact','contact',connect]];
  return `<div class="trail" aria-hidden="true"><div></div></div>`+parts.map(([id,title,fn],i)=>`
  <section id="${id}" aria-labelledby="${id}-label" class="milestone">
    <div class="point" aria-hidden="true"></div>
    <div class="journal-card"><div class="chapter-heading"><span aria-hidden="true">${number(i)}</span><h2 id="${id}-label">${esc(t(title))}</h2></div>
    ${fn()}</div>
  </section>`).join('');
}
function casePage(i){
  const m=projectPresentation[i], d=m[lang], p=projects[i], item=p[lang], next=(i+1)%projects.length;
  const content=i<2?flagshipMarkup(i):`<article class="case-detail flagship-detail">
    <header class="case-hero"><div class="case-hero-top">${clientIcon(m)}<span class="case-industry">${esc(d.industry)}</span>${projectStatus(m)}</div>
    <h1 class="detail-heading">${esc(d.title)}</h1><p class="case-lead">${esc(item.short)}</p></header>
    <section class="case-block"><h2>${ui('Business Context & Responsibilities','سياق الأعمال والمسؤوليات')}</h2><p>${esc(item.scope)}</p></section>
    <section class="case-block"><h2>${ui('Solution Overview','نظرة عامة على الحل')}</h2>${architecture(m)}</section>
    <section class="case-block"><h2>${ui('Technical Implementation','التنفيذ التقني')}</h2><ul class="implementation-list">${item.bullets.map(b=>'<li>'+esc(b)+'</li>').join('')}</ul></section>
    <section class="case-block"><h2>${ui('Business Impact','الأثر على الأعمال')}</h2>${achievement(m)}</section>
    <section class="case-block"><h2>${ui('Technology Stack','التقنيات المستخدمة')}</h2>${techChips(p.tags,p.tags.length)}</section></article>`;
  const back=`<a data-route href="${homeURL()}" class="back-projects">${esc(t('back'))}</a>`;
  return `<div class="case-frame"><div class="case-nav">${back}<span dir="ltr">${number(i)} / ${number(projects.length-1)}</span></div>
    ${content}
    <nav class="case-switch" aria-label="${esc(t('projects'))}">${back}<a data-route class="next-case" href="${projectURL(next)}"><span><small>${ui('Next Project','المشروع التالي')}</small>${esc(projectPresentation[next][lang].title)}</span>${arrow}</a></nav></div>`;
}

const byId=id=>document.getElementById(id);
const root=document.documentElement;
const home=byId('home'), reader=byId('reader'), journey=byId('journey');
const modal=byId('modal'), menu=byId('menuToggle'), header=document.querySelector('.site-header');
const darkMedia=matchMedia('(prefers-color-scheme: dark)'), reduceMedia=matchMedia('(prefers-reduced-motion: reduce)');
const fileMode=location.protocol==='file:' && !portable;
let themeMode='system', counterDone=false, current=-1, tickPending=false, checkpoints=[], rail, startY, endY;
try {
  if(localStorage.getItem('ae-lang')==='ar') lang='ar';
  themeMode=localStorage.getItem('ae-theme')||'system';
} catch {}
if(fileMode){
  const params=new URLSearchParams(location.search);
  if(params.has('lang')) lang=params.get('lang')==='ar'?'ar':'en';
  if(params.has('theme')) themeMode=params.get('theme');
}
if(!['light','dark','system'].includes(themeMode)) themeMode='system';
root.classList.add('js');
function fileLinks(){
  if(!fileMode) return;
  document.querySelectorAll('a[data-route],.site-header a[href^="index.html"]').forEach(a=>{
    const url=new URL(a.href);
    url.searchParams.set('lang',lang);
    url.searchParams.set('theme',themeMode);
    a.href=url.href;
  });
}
const clamp01=value=>Math.min(1,Math.max(0,value));
function easeInOut(fraction){
  const x=clamp01(fraction);
  return x*x*(3-2*x);
}
let readingLine=0, finishStart=0, finishDistance=0, extraTravel=0;
function updateRail(){
  tickPending=false;
  if(!journey || current>=0 || !rail) return;
  const y=Math.max(0,scrollY);
  // Reach the last dot even when the contact section is shorter than the viewport.
  const progress=y+readingLine+extraTravel*easeInOut((y-finishStart)/finishDistance);
  const head=Math.min(endY, progress);
  const fill=clamp01((head-startY)/Math.max(1,endY-startY));
  rail.firstElementChild.style.transform='scaleY('+fill.toFixed(5)+')';
  let active=-1;
  for(const [i,item] of checkpoints.entries()){
    if(head>=item.y-.5) active=i;
  }
  // Use the unscaled marker as the measurement point for each card.
  for(const [i,item] of checkpoints.entries()){
    const {el}=item;
    const near=easeInOut(1-(item.y-head)/item.easeRange);
    const arrival=near.toFixed(3);
    if(item.arrival!==arrival){
      item.arrival=arrival;
      el.style.setProperty('--arrival',arrival);
    }
    el.classList.toggle('reached',i<=active);
    el.classList.toggle('is-active',i===active);
    if(i===0 && item.y-y < innerHeight*.91) count();
  }
}
function queueFrame(){
  if(!tickPending && journey && current<0){
    tickPending=true;
    requestAnimationFrame(updateRail);
  }
}
// Fit both titles to the longer role while keeping the same type size and weight.
function fitRoleTitles(){
  const titles=Array.from(journey.querySelectorAll('.position .role-line'));
  if(!titles.length)return;
  const fit=Math.min(1,...titles.map(line=>
    (line.parentElement.clientWidth-1)/Math.max(1,line.offsetWidth)));
  const transform=fit<1?'scaleX('+fit.toFixed(4)+')':'';
  for(const line of titles){
    if(line.style.transform!==transform)line.style.transform=transform;
  }
}

function measure(){
  const ribbon=Math.ceil(header.getBoundingClientRect().height);
  root.style.setProperty('--ribbon',ribbon+'px');
  if(!journey || current>=0) return;
  fitRoleTitles();
  rail=journey.querySelector('.trail');
  const rows=Array.from(journey.querySelectorAll('.milestone'));
  const cards=rows.map(el=>el.querySelector('.journal-card'));
  const reserve=cards.map(card=>Math.ceil(card.offsetHeight*.05));
  rows.forEach((el,i)=>el.style.setProperty('--reserve',reserve[i]+'px'));
  const y=scrollY;
  startY=rail.getBoundingClientRect().top+y;
  const available=Math.max(100,innerHeight-ribbon);
  // A bounded focus line keeps deep links selected on tall screens.
  readingLine=ribbon+Math.min(215,Math.max(90,available*.40));
  checkpoints=rows.map(el=>{
    const dot=el.querySelector('.point').getBoundingClientRect();
    return {el,y:dot.top+dot.height/2+y,easeRange:Math.max(100,Math.min(300,available*.46))};
  });
  endY=checkpoints[checkpoints.length-1].y;
  rail.style.height=(endY-startY)+'px';
  const maxY=Math.max(0,document.documentElement.scrollHeight-innerHeight);
  const finishAt=Math.max(1,maxY-36);
  finishStart=Math.max(0,finishAt-Math.min(460,available*.55));
  finishDistance=Math.max(1,finishAt-finishStart);
  extraTravel=Math.max(0,endY-readingLine-finishAt);
  updateRail();
}

function draw(first=false,languageChange=false){
  const before=current;
  current=portable?(location.hash.startsWith('#project/')?routes.indexOf(location.hash.slice(9)):-1):Number(document.body.dataset.page);
  if(home) home.hidden=current>=0;
  if(reader) reader.hidden=current<0;
  if(journey && (first||languageChange)){
    if(lang!=='en'||languageChange) journey.innerHTML=stops();
    if(!reduceMedia.matches&&!counterDone) byId('counter').textContent='0';
  }
  if(current>=0){
    if(portable || languageChange || lang!=='en') reader.innerHTML=casePage(current);
    document.title=projectPresentation[current][lang].title+' | '+t('shortName');
  }else{
    document.title=t('shortName')+' | Dynamics 365 CE '+ui('Portfolio','ملف الأعمال');
  }
  if(first||languageChange){
    root.dir=lang==='ar'?'rtl':'ltr';root.lang=lang;
    document.querySelectorAll('[data-i]').forEach(el=>el.textContent=t(el.dataset.i));
    byId('language').textContent=t('language');
    document.querySelector('.logo')?.setAttribute('aria-label',ui('Home','الرئيسية'));
    home?.querySelector('.identity-hero')?.setAttribute('aria-label',ui('Portfolio introduction','مقدمة الملف المهني'));
    byId('language').setAttribute('aria-label',ui('Switch to Arabic','Switch to English'));
    byId('closeModal').setAttribute('aria-label',t('close'));
    byId('mainNav').setAttribute('aria-label',ui('Portfolio navigation','تصفح ملف الأعمال'));
    appearance();
    if(home) bindImages(home);
  }
  if(current>=0){bindImages(reader);refreshRemaining()}
  fileLinks();
  measure();
  if(portable && (before!==current || first)){
    const dest=(current>=0?reader:byId(location.hash.slice(1)));
    if(dest && !first) dest.focus({preventScroll:true});
    if(current>=0||!dest) scrollTo({top:0,behavior:'instant'});
    else dest.scrollIntoView({behavior:'instant'});
    queueFrame();
  }
}
function toggleMenu(open){menu.setAttribute('aria-expanded',String(open))}
menu.addEventListener('click',()=>toggleMenu(menu.getAttribute('aria-expanded')!=='true'));
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){toggleMenu(false);menu.focus()}
});
document.addEventListener('click',e=>{
  if(!e.target.closest('#menuToggle')) toggleMenu(false);
  const a=e.target.closest('a');
  if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  if(portable && current>=0 && a.closest('.footer')){
    e.preventDefault();
    reader.focus({preventScroll:true});
    scrollTo({top:0});

  }else if(a.dataset.open==='cv' && modal.showModal){
    e.preventDefault();
    byId('modalTitle').textContent=t('cv');
    byId('modalContent').innerHTML=cvMarkup();
    byId('downloadCV').hidden=false;
    document.body.style.overflow='hidden';
    modal.showModal();
    byId('modalContent').scrollTop=0;
    byId('closeModal').focus({preventScroll:true});
  }
});
modal.addEventListener('click',e=>{
  if(e.target===modal && !modal.querySelector('.dialog-inner').contains(e.target)) modal.close();
});
modal.addEventListener('close',()=>{document.body.style.overflow=''});
byId('closeModal').addEventListener('click',()=>modal.close());

byId('language').addEventListener('click',()=>{
  const active=current<0 && journey?.querySelector('.milestone.is-active');
  const bounds=active && active.getBoundingClientRect();
  const follow=active && bounds.top<innerHeight*.72 && bounds.bottom>0;
  if(follow) root.style.overflowAnchor='none';
  lang=lang==='en'?'ar':'en';
  try{localStorage.setItem('ae-lang',lang)}catch{}
  draw(false,true);
  if(!follow)return;
  const translated=byId(active.id);
  // Preserve the reader's position through the direction change and card reflow.
  function align(){
    if(!translated.isConnected || current>=0)return;
    measure();
    const correction=translated.getBoundingClientRect().top-bounds.top;
    if(Math.abs(correction)>1) scrollTo({top:scrollY+correction,behavior:'instant'});
    updateRail();
  }
  align();
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    align();
    root.style.removeProperty('overflow-anchor');
  }));
});
byId('theme').addEventListener('click',()=>{
  const all=['system','light','dark'];themeMode=all[(all.indexOf(themeMode)+1)%3];
  try{localStorage.setItem('ae-theme',themeMode)}catch{}
  appearance();fileLinks();
});
darkMedia.addEventListener('change',appearance);
reduceMedia.addEventListener('change',measure);
addEventListener('scroll',queueFrame,{passive:true});
addEventListener('resize',measure);
addEventListener('pageshow',()=>{measure();refreshRemaining()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshRemaining()});
if(portable) addEventListener('hashchange',()=>draw());
draw(true);
if('ResizeObserver' in window){
  const watcher=new ResizeObserver(measure);
  [header,home,journey].filter(Boolean).forEach(el=>watcher.observe(el));
}
