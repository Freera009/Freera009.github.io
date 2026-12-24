import {impact} from './outcomes-client.js';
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
    [stats.peopleHired,msg('Arbeitsaufnahmen','People hired','İşə başlayan şəxs','İşe başlayan','Трудоустроены')],
    [stats.sent,msg('Versendete Bewerbungen','Applications sent','Göndərilmiş müraciət','Gönderilen başvuru','Отправлено откликов')],
    [stats.consentCompanies,msg('Firmen mit Zustimmung','Companies that gave consent','Razılıq verən şirkət','Onay veren şirket','Компании, давшие согласие')],
    [stats.medianInterviewDays,msg('Tage bis zur ersten Einladung (Median)','Median days to first interview','İlk müsahibəyə qədər median gün','İlk mülakata kadar medyan gün','Медиана дней до первого приглашения')],
    [stats.applicationsPerInterview,msg('Bewerbungen je Einladung','Applications per interview','Bir müsahibəyə düşən müraciət','Mülakat başına başvuru','Откликов на одно приглашение')]
  ];
  host.replaceChildren();
  if(lines.some(([n])=>n>0)){
    host.append(make('h2',msg('Bestätigte Ergebnisse','Verified outcomes','Təsdiqlənmiş nəticələr','Doğrulanmış sonuçlar','Подтверждённые результаты')));
    const counts=make('div','');counts.className='impact-counts';
    for(const [n,s] of lines.filter(([n])=>n>0)){const item=make('div','');item.append(make('strong',n),make('span',s));counts.append(item);}
    host.append(counts);
    for(const story of stats.stories.slice(0,6))host.append(make('p',[story.company,story.title,story.month].join(' · ')));
  }
  host.hidden=!host.childElementCount;
}
async function refresh(){
  let stats={};try{stats=await impact();}catch{/* Zahlen nicht erreichbar: nur die Bewertung zeigen */}
  display({stories:[],...stats});
}
if(host){
  refresh();
  window.siteI18n?.onChange(refresh);
  window.addEventListener('pageshow',e=>{if(e.persisted)refresh()});
}
