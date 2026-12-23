'use strict';
// Startbereich der Website: Texte, Beispielkarten und Links zum Konto (app.freeraconsulting.com). Hier werden keine Daten eingegeben.
(()=>{
  const app='https://app.freeraconsulting.com';
  const messages={
    first:'Ihr nächster Job|Your next job|Növbəti işiniz|Bir sonraki işiniz|Ваша новая работа',
    second:'in Deutschland.|in Germany.|Almaniyada.|Almanya’da.|в Германии.',
    lead:'Freera sucht passende Stellen und Ausbildungsplätze, schreibt Ihre Anschreiben und füllt Formulare aus. Sie entscheiden, was versendet wird.|Find jobs and apprenticeships, get a tailored cover letter and fill out forms with Freera. You decide what gets sent.|Freera sizə uyğun iş və Ausbildung yerlərini tapır, hər vakansiya üçün motivasiya məktubu yazır və formaları doldurur. Nəyin göndəriləcəyinə siz qərar verirsiniz.|Freera iş ve Ausbildung fırsatları bulur, ön yazı hazırlar ve formları doldurur. Neyin gönderileceğine siz karar verirsiniz.|Freera ищет вакансии и места для Ausbildung, пишет сопроводительные письма и заполняет формы. Вы решаете, что отправить.',
    tour:'So geht’s|Take a tour|Tanışlıq|Nasıl çalışır|Обзор',
    sample:'BEISPIEL · BEWERBUNG|SAMPLE APPLICATION|NÜMUNƏ MÜRACİƏT|ÖRNEK BAŞVURU|ПРИМЕР ЗАЯВКИ',
    ready:'Entwurf bereit|Draft ready|Qaralama hazırdır|Taslak hazır|Черновик готов',
    login:'Anmelden|Sign in|Daxil ol|Giriş yap|Войти',
    register:'Registrieren|Sign up|Qeydiyyat|Kayıt ol|Регистрация',
    start:'Konto erstellen|Create account|Hesab yarat|Hesap oluştur|Создать аккаунт',
    prev:'Zurück|Previous|Əvvəlki|Önceki|Назад',
    next:'Weiter|Next|Növbəti|Sonraki|Далее',
    note:'Konto kostenlos · Pakete ab 29 € im Monat, monatlich kündbar|Free account · plans from €29 a month, cancel monthly|Hesab pulsuz · paketlər ayda 29 €-dan, hər ay ləğv etmək olar|Hesap ücretsiz · paketler ayda 29 €’dan, aylık iptal|Аккаунт бесплатный · пакеты от 29 € в месяц, отмена помесячно',
    jobs:'Stellen|Jobs|Elanlar|İlanlar|Вакансии',
    firms:'Für Unternehmen|For companies|Şirkətlər üçün|Şirketler için|Для компаний'
  };
  const langs=['de','en','az','tr','ru'],$=id=>document.getElementById(id);
  const t=k=>messages[k].split('|')[langs.indexOf(siteI18n.lang)]||messages[k].split('|')[1];
  const jobs=[['UX Designer','Berlin · Studio Nord'],['Pflegefachkraft','Bonn · Ausbildung'],['Frontend Developer','Hamburg · Elbe Digital']];
  let index=0;
  function job(step){
    index=(index+step+jobs.length)%jobs.length;
    $('jobName').textContent=jobs[index][0];$('jobPlace').textContent=jobs[index][1];$('jobCount').textContent='0'+(index+1)+' / 03';
  }
  $('jobNext').onclick=()=>job(1);$('jobPrev').onclick=()=>job(-1);
  // Einladung eines Freundes (?ref=) in das Konto mitnehmen
  let friend='';try{const a=JSON.parse(localStorage.getItem('fa-att')||'{}');if(/^R[A-Z0-9]{6}$/.test(a.ref||''))friend='&freund='+a.ref;}catch{}
  function paint(){
    const lang=langs.includes(siteI18n.lang)?siteI18n.lang:'en';
    document.querySelectorAll('[data-copy]').forEach(el=>{el.textContent=t(el.dataset.copy);});
    document.querySelectorAll('[data-app]').forEach(a=>{a.href=app+a.dataset.app+(a.dataset.app.includes('?')?'&':'?')+'lang='+lang+friend+(a.dataset.hash||'');});
    $('jobNext').setAttribute('aria-label',t('next'));$('jobPrev').setAttribute('aria-label',t('prev'));job(0);
  }
  siteI18n.onChange(paint);paint();
})();
