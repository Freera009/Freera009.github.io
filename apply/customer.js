'use strict';
// Startbereich der Website: Texte, Beispielkarten und Links zum Konto (app.freeraconsulting.com). Hier werden keine Daten eingegeben.
(()=>{
  const app='https://app.freeraconsulting.com';
  const messages={
    first:'Ihr nächster Job|Your next job|Növbəti işiniz|Bir sonraki işiniz|Ваша новая работа',
    second:'in Deutschland.|in Germany.|Almaniyada.|Almanya’da.|в Германии.',
    lead:'Freera sucht passende Stellen und Ausbildungsplätze, schreibt Ihre Anschreiben und füllt Formulare aus. Sie entscheiden, was versendet wird.|Find jobs and apprenticeships, get a tailored cover letter and fill out forms with Freera. You decide what gets sent.|Freera sizə uyğun iş və Ausbildung yerlərini tapır, hər vakansiya üçün motivasiya məktubu yazır və formaları doldurur. Nəyin göndəriləcəyinə siz qərar verirsiniz.|Freera iş ve Ausbildung fırsatları bulur, ön yazı hazırlar ve formları doldurur. Neyin gönderileceğine siz karar verirsiniz.|Freera ищет вакансии и места для Ausbildung, пишет сопроводительные письма и заполняет формы. Вы решаете, что отправить.',
    login:'Anmelden|Sign in|Daxil ol|Giriş yap|Войти',
    register:'Registrieren|Sign up|Qeydiyyat|Kayıt ol|Регистрация',
    start:'Konto erstellen|Create account|Hesab yarat|Hesap oluştur|Создать аккаунт',
    note:'Konto kostenlos · Pakete ab 29 € im Monat, monatlich kündbar|Free account · plans from €29 a month, cancel monthly|Hesab pulsuz · paketlər ayda 29 €-dan, hər ay ləğv etmək olar|Hesap ücretsiz · paketler ayda 29 €’dan, aylık iptal|Аккаунт бесплатный · пакеты от 29 € в месяц, отмена помесячно',
    jobs:'Stellen|Jobs|Elanlar|İlanlar|Вакансии',
    firms:'Für Unternehmen|For companies|Şirkətlər üçün|Şirketler için|Для компаний'
  };
  const langs=['de','en','az','tr','ru'];
  // Weitere Sprachen: Übersetzung vom Server über den deutschen Text (i18n.js)
  const t=k=>{const m=messages[k].split('|'),i=langs.indexOf(siteI18n.lang);return i>=0?m[i]:siteI18n.t(m[0]);};
  // Einladung eines Freundes (?ref=) in das Konto mitnehmen
  let friend='';try{const a=JSON.parse(localStorage.getItem('fa-att')||'{}');if(/^R[A-Z0-9]{6}$/.test(a.ref||''))friend='&freund='+a.ref;}catch{}
  function paint(){
    const lang=langs.includes(siteI18n.lang)?siteI18n.lang:'en';
    document.querySelectorAll('[data-copy]').forEach(el=>{el.textContent=t(el.dataset.copy);});
    document.querySelectorAll('[data-app]').forEach(a=>{a.href=app+a.dataset.app+(a.dataset.app.includes('?')?'&':'?')+'lang='+lang+friend+(a.dataset.hash||'');});
  }
  siteI18n.onChange(paint);paint();
})();
