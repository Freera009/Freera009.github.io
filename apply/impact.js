import {impact,mountTrustBox} from './outcomes-client.js';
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
  if(stats.trustbox){
    const box=make('article','');box.className='review-box';box.id='trustpilot';
    const button=make('button',msg('Bewertungen laden','Load reviews','Rəyləri yüklə','Yorumları yükle','Загрузить отзывы'));
    const title=make('h2',msg('Kundenstimmen','Customer reviews','Müştəri rəyləri','Müşteri yorumları','Отзывы клиентов'));
    const notice=make('p',msg('Beim Laden verbinden Sie sich mit Trustpilot.','Loading connects you to Trustpilot.','Rəyləri yüklədikdə brauzeriniz Trustpilot-a qoşulacaq.','Yüklediğinizde Trustpilot’a bağlanırsınız.','Загрузка установит соединение с Trustpilot.'));
    const target=make('div','');
    const link=make('a',msg('Erfahrung teilen','Share your experience','Təcrübənizi paylaşın','Deneyiminizi paylaşın','Поделиться опытом'));
    link.href=(host.dataset.cabinet||'cabinet.html')+'?lang='+encodeURIComponent(lang)+'#trustpilot';
    const actions=make('div','');actions.className='review-actions';actions.append(button,link);
    box.append(make('strong','Trustpilot'),title,notice,actions,target);host.append(box);
    button.onclick=async()=>{
      button.disabled=true;
      try{await mountTrustBox(target,stats.trustbox,true);button.remove();notice.remove();}
      catch{button.disabled=false;notice.textContent=msg('Laden fehlgeschlagen.','Unable to load reviews.','Rəylər yüklənmədi. Yenidən sınayın.','Yorumlar yüklenemedi.','Не удалось загрузить отзывы.');}
    };
  }
  host.hidden=!host.childElementCount;
}
async function refresh(){
  try{
    const data=await impact();
    display(data);
    if(location.hash==='#trustpilot')document.getElementById('trustpilot')?.scrollIntoView();
  }catch{host.hidden=true;host.replaceChildren();}
}
if(host){
  refresh();
  window.siteI18n?.onChange(refresh);
  window.addEventListener('pageshow',e=>{if(e.persisted)refresh()});
}
