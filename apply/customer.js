'use strict';
// Startbereich der Website: Texte, Beispielkarten und Links zum Konto (app.freeraconsulting.com). Hier werden keine Daten eingegeben.
(()=>{
  const app='https://app.freeraconsulting.com';
  const messages={
    first:'Ihr nächster Job|Your next job|Növbəti işiniz|Bir sonraki işiniz|Ваша новая работа',
    second:'in Deutschland.|in Germany.|Almaniyada.|Almanya’da.|в Германии.',
    lead:'Freera findet die Stellen, bereitet Ihre Unterlagen vor und übernimmt die Bewerbungen, wo immer es möglich ist. Wenn Ihre Bestätigung nötig ist, führen wir Sie durch den letzten Schritt. Sie entscheiden, was versendet wird.|Freera finds the jobs, prepares your documents and handles applications wherever possible. When your confirmation is needed, we guide you through the final step. You decide what gets sent.|Freera işləri tapır, sənədlərinizi hazırlayır və mümkün olan hər yerdə müraciətləri öz üzərinə götürür. Təsdiqiniz lazım olanda son addımda sizə yol göstəririk. Nəyin göndəriləcəyinə siz qərar verirsiniz.|Freera ilanları bulur, belgelerinizi hazırlar ve mümkün olan her yerde başvuruları yürütür. Onayınız gerektiğinde son adımda size yol gösteririz. Neyin gönderileceğine siz karar verirsiniz.|Freera находит вакансии, готовит ваши документы и берёт на себя отклики везде, где это возможно. Когда нужно ваше подтверждение, мы проведём вас через последний шаг. Вы решаете, что отправить.',
    login:'Anmelden|Sign in|Daxil ol|Giriş yap|Войти',
    register:'Registrieren|Sign up|Qeydiyyat|Kayıt ol|Регистрация',
    start:'Konto erstellen|Create account|Hesab yarat|Hesap oluştur|Создать аккаунт',
    note:'Konto kostenlos · Pakete ab 29 € im Monat, monatlich kündbar|Free account · plans from €29 a month, cancel monthly|Hesab pulsuz · paketlər ayda 29 €-dan. Abunəliyi hər ay ləğv edə bilərsiniz (hesablaşma ayının sonuna 2 həftə qalmış)|Hesap ücretsiz · paketler ayda 29 €’dan, aylık iptal|Аккаунт бесплатный · пакеты от 29 € в месяц, отмена помесячно',
    jobs:'Stellen|Jobs|Elanlar|İlanlar|Вакансии',
    firms:'Stelle veröffentlichen|Post a job|İş elanı yerləşdir|İş ilanı ver|Разместить вакансию'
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
