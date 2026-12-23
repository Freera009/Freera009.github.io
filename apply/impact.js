import {impact,mountTrustBox,REVIEW_COLLECTOR,REVIEW_PAGE} from './outcomes-client.js';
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
  // Bewertung: für alle gleich, unabhängig vom Ergebnis. Trustpilot lädt erst nach dem Klick.
  const box=make('article','');box.className='review-box';box.id='trustpilot';
  const button=make('button',msg('Trustpilot laden','Load Trustpilot','Trustpilot-u yüklə','Trustpilot’u yükle','Загрузить Trustpilot'));button.type='button';
  const notice=make('p',msg('Mit dem Klick stimmen Sie zu, dass Ihr Browser Trustpilot (Dänemark) kontaktiert. Trustpilot erhält dabei Ihre IP-Adresse und Browserdaten und kann Cookies setzen. Name und E-Mail übermitteln wir nicht.','By clicking you agree that your browser contacts Trustpilot (Denmark). Trustpilot receives your IP address and browser data and may set cookies. We do not pass on your name or email.','Düyməni basmaqla brauzerinizin Trustpilot-a (Danimarka) qoşulmasına razılıq verirsiniz. Trustpilot IP ünvanınızı və brauzer məlumatını alır, kuki yaza bilər. Ad və e-poçtunuzu ötürmürük.','Tıklayarak tarayıcınızın Trustpilot’a (Danimarka) bağlanmasını kabul edersiniz. Trustpilot IP adresinizi ve tarayıcı bilgilerinizi alır, çerez yerleştirebilir. Adınızı ve e-postanızı iletmeyiz.','Нажимая, вы соглашаетесь, что браузер подключится к Trustpilot (Дания). Trustpilot получит ваш IP-адрес и данные браузера и может сохранить cookie. Имя и почту мы не передаём.')+' ');
  const privacy=make('a',msg('Datenschutz','Privacy','Məxfilik','Gizlilik','Конфиденциальность'));privacy.href='datenschutz.html#trustpilot';notice.append(privacy);
  const target=make('div','');target.className='review-target';
  const actions=make('div','');actions.className='review-actions';actions.append(button);
  if(stats.trustbox){const link=make('a',msg('Erfahrung teilen','Share your experience','Təcrübənizi paylaşın','Deneyiminizi paylaşın','Поделиться опытом'));link.href=(host.dataset.cabinet||'cabinet.html')+'?lang='+encodeURIComponent(lang)+'#trustpilot';actions.append(link);}
  box.append(make('h2',msg('Ihre Erfahrung mit Freera','Your experience with Freera','Freera ilə təcrübəniz','Freera deneyiminiz','Ваш опыт с Freera')),
    make('p',msg('Haben Sie Freera Apply genutzt? Schreiben Sie ehrlich, was gut war und was nicht. Jede Meinung zählt.','Have you used Freera Apply? Tell us honestly what worked and what did not. Every opinion counts.','Freera Apply-dan istifadə etmisiniz? Nəyin yaxşı, nəyin pis olduğunu açıq yazın. Hər rəy vacibdir.','Freera Apply kullandınız mı? Neyin iyi, neyin kötü olduğunu dürüstçe yazın. Her görüş önemlidir.','Пользовались Freera Apply? Напишите честно, что понравилось, а что нет. Важно любое мнение.')),actions,notice,target);
  host.append(box);
  button.onclick=async()=>{
    button.disabled=true;
    try{await mountTrustBox(target,stats.trustbox||REVIEW_COLLECTOR,true,lang);button.remove();notice.remove();}
    catch{button.disabled=false;const page=make('a',msg('Trustpilot-Profil öffnen','Open Trustpilot profile','Trustpilot profilini aç','Trustpilot profilini aç','Открыть профиль Trustpilot')+' ↗');page.href=REVIEW_PAGE;page.target='_blank';page.rel='noopener noreferrer';target.replaceChildren(page);}
  };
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
