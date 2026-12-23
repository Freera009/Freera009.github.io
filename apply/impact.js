import {impact,REVIEW_PAGE} from './outcomes-client.js';
const host=document.querySelector('[data-freera-impact]');
const langs=['de','en','az','tr','ru'];
const make=(tag,label)=>{const el=document.createElement(tag);el.textContent=label;return el;};
function display(stats){
  const lang=window.siteI18n?.lang||new URLSearchParams(location.search).get('lang')||document.documentElement.lang;
  const msg=(...a)=>a[langs.indexOf(lang)]||a[1];
  const lines=[
    [stats.interviews,msg('Einladungen','Interview invitations','Müsahibə dəvəti','Mülakat daveti','Приглашения')],
    [stats.invitingCompanies,msg('Einladende Firmen','Inviting companies','Dəvət edən şirkət','Davet eden şirket','Компании')],
    [stats.offers,msg('Angebote','Offers','İş təklifi','İş teklifi','Предложения')],
    [stats.peopleHired,msg('Arbeitsaufnahmen','People hired','İşə başlayan şəxs','İşe başlayan','Трудоустроены')]
  ];
  host.replaceChildren();
  if(lines.some(([n])=>n>0)){
    host.append(make('h2',msg('Bestätigte Ergebnisse','Verified outcomes','Təsdiqlənmiş nəticələr','Doğrulanmış sonuçlar','Подтверждённые результаты')));
    const counts=make('div','');counts.className='impact-counts';
    for(const [n,s] of lines){const item=make('div','');item.append(make('strong',n),make('span',s));counts.append(item);}
    host.append(counts);
    for(const story of stats.stories.slice(0,6))host.append(make('p',[story.company,story.title,story.month].join(' · ')));
  }
  // Bewertung: für alle gleich, unabhängig vom Ergebnis. Ein Link, kein Widget.
  const box=make('article','');box.className='review-box';box.id='trustpilot';
  const link=make('a','');link.className='tp';link.href=REVIEW_PAGE;link.target='_blank';link.rel='noopener noreferrer';
  const logo=new Image(132,33);logo.src='img/trustpilot.svg';logo.alt='Trustpilot';
  link.append(make('span',msg('Bewerten Sie uns auf','Review us on','Bizi qiymətləndirin:','Bizi değerlendirin:','Оцените нас на')),logo);
  box.append(make('h2',msg('Ihre Erfahrung mit Freera','Your experience with Freera','Freera ilə təcrübəniz','Freera deneyiminiz','Ваш опыт с Freera')),
    make('p',msg('Haben Sie Freera Apply genutzt? Schreiben Sie ehrlich, was gut war und was nicht. Jede Meinung zählt.','Have you used Freera Apply? Tell us honestly what worked and what did not. Every opinion counts.','Freera Apply-dan istifadə etmisiniz? Nəyin yaxşı, nəyin pis olduğunu açıq yazın. Hər rəy vacibdir.','Freera Apply kullandınız mı? Neyin iyi, neyin kötü olduğunu dürüstçe yazın. Her görüş önemlidir.','Пользовались Freera Apply? Напишите честно, что понравилось, а что нет. Важно любое мнение.')),link);
  host.append(box);
  host.hidden=!host.childElementCount;
}
async function refresh(){
  let stats={};try{stats=await impact();}catch{/* Zahlen nicht erreichbar: nur die Bewertung zeigen */}
  display({interviews:0,invitingCompanies:0,offers:0,peopleHired:0,stories:[],...stats});
  if(location.hash==='#trustpilot')document.getElementById('trustpilot')?.scrollIntoView();
}
if(host){
  refresh();
  window.siteI18n?.onChange(refresh);
  window.addEventListener('pageshow',e=>{if(e.persisted)refresh()});
}
