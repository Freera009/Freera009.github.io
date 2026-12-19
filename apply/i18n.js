'use strict';
// Sprachen der Website. Quelle: Deutsch. Spalten: [English, Türkçe, Azərbaycanca, Русский]
(() => {
const LANGS = [['de', 'Deutsch'], ['en', 'English'], ['tr', 'Türkçe'], ['az', 'Azərbaycanca'], ['ru', 'Русский']];
// Weitere Sprachen: einmal per KI übersetzt (Server), danach aus dem Speicher. Solange sie laden, erscheint Englisch.
const MORE = [['ar', 'العربية'], ['am', 'አማርኛ'], ['bn', 'বাংলা'], ['bs', 'Bosanski'], ['bg', 'Български'], ['cs', 'Čeština'], ['da', 'Dansk'], ['el', 'Ελληνικά'], ['es', 'Español'], ['et', 'Eesti'],
  ['fa', 'فارسی'], ['fi', 'Suomi'], ['fr', 'Français'], ['he', 'עברית'], ['hi', 'हिन्दी'], ['hr', 'Hrvatski'], ['hu', 'Magyar'], ['hy', 'Հայերեն'], ['id', 'Bahasa Indonesia'], ['it', 'Italiano'],
  ['ja', '日本語'], ['ka', 'ქართული'], ['kk', 'Қазақша'], ['ko', '한국어'], ['ku', 'Kurdî'], ['lt', 'Lietuvių'], ['lv', 'Latviešu'], ['mk', 'Македонски'], ['ms', 'Bahasa Melayu'], ['nl', 'Nederlands'],
  ['no', 'Norsk'], ['pl', 'Polski'], ['ps', 'پښتو'], ['pt', 'Português'], ['ro', 'Română'], ['sk', 'Slovenčina'], ['sl', 'Slovenščina'], ['so', 'Soomaali'], ['sq', 'Shqip'], ['sr', 'Srpski'],
  ['sv', 'Svenska'], ['ta', 'தமிழ்'], ['th', 'ไทย'], ['ti', 'ትግርኛ'], ['tl', 'Filipino'], ['uk', 'Українська'], ['ur', 'اردو'], ['uz', 'Oʻzbekcha'], ['vi', 'Tiếng Việt'], ['zh', '中文']];
const RTL = ['ar', 'fa', 'he', 'ur', 'ps'];
const ALIAS = { nb: 'no', nn: 'no', fil: 'tl', iw: 'he', in: 'id' };
const API = 'https://zsmtyajbbyqnximmsrzn.supabase.co/functions/v1/api';
const COL = { en: 0, tr: 1, az: 2, ru: 3 };
const T = {
"Muss mein Computer dafür eingeschaltet sein?": ["Does my computer need to be switched on?", "Bilgisayarımın açık olması gerekiyor mu?", "Kompüterim açıq olmalıdır?", "Должен ли мой компьютер быть включён?"],
"Ja, Freera Apply arbeitet auf Ihrem Computer. Es startet auf Wunsch automatisch beim Anmelden, läuft nach dem Schließen des Fensters unsichtbar im Hintergrund weiter und verhindert den Ruhezustand, solange Bewerbungen anstehen. Es öffnen sich keine zusätzlichen Fenster. Verpasste Bewerbungen holt es beim nächsten Einschalten nach.": ["Yes, Freera Apply works on your computer. If you like, it starts automatically when you log in, keeps running invisibly in the background after you close the window and prevents sleep mode while applications are pending. No extra windows open. Missed applications are caught up the next time you switch on.", "Evet, Freera Apply bilgisayarınızda çalışır. İsterseniz oturum açtığınızda otomatik başlar, pencereyi kapattıktan sonra arka planda görünmeden çalışmaya devam eder ve bekleyen başvurular varken uyku modunu engeller. Ek pencere açılmaz. Kaçırılan başvurular bir sonraki açılışta tamamlanır.", "Bəli, Freera Apply kompüterinizdə işləyir. İstəsəniz kompüterə daxil olanda avtomatik başlayır, pəncərəni bağlayandan sonra fonda görünmədən işləməyə davam edir və gözləyən müraciətlər olduqca kompüterin yuxuya getməsinin qarşısını alır. Əlavə pəncərə açılmır. Buraxılan müraciətlər kompüter növbəti dəfə açılanda tamamlanır.", "Да, Freera Apply работает на вашем компьютере. По желанию запускается при входе в систему, после закрытия окна незаметно работает в фоне и не даёт компьютеру уснуть, пока есть ожидающие заявки. Дополнительные окна не открываются. Пропущенные заявки догоняются при следующем включении."],
"Partner": ["Partners", "Ortaklar", "Partnyorlar", "Партнёрам"],
"Empfehlen und verdienen": ["Recommend and earn", "Tavsiye et, kazan", "Tövsiyə et və qazan", "Рекомендуйте и зарабатывайте"],
"Zwei Wege, wie Sie von Freera Apply profitieren – auch ohne selbst Kunde zu sein.": ["Two ways to benefit from Freera Apply – even if you are not a customer yourself.", "Freera Apply’dan kazanmanın iki yolu – müşteri olmasanız bile.", "Freera Apply-dan qazanmağın iki yolu – özünüz müştəri olmasanız belə.", "Два способа заработать на Freera Apply – даже если вы сами не клиент."],
"Für Kunden": ["For customers", "Müşteriler için", "Müştərilər üçün", "Для клиентов"],
"Freunde einladen – 1 Monat gratis": ["Invite friends – 1 month free", "Arkadaşlarını davet et – 1 ay ücretsiz", "Dostlarını dəvət et – 1 ay pulsuz", "Пригласите друзей – 1 месяц бесплатно"],
"Ihren persönlichen Link finden Sie im Programm unter „Übersicht“. Für jede Person, die über Ihren Link kauft und Freera Apply aktiviert, schreiben wir Ihnen einen Monat Ihres Pakets gut.": ["You will find your personal link in the app under “Overview”. For every person who buys via your link and activates Freera Apply, we credit you one month of your plan.", "Kişisel bağlantınızı programda „Genel bakış“ bölümünde bulursunuz. Bağlantınızla satın alıp Freera Apply’ı etkinleştiren her kişi için paketinizin bir ayını hesabınıza ekliyoruz.", "Şəxsi linkinizi proqramda „İcmal“ bölməsində tapırsınız. Linkinizlə alıb Freera Apply-ı aktivləşdirən hər şəxs üçün sizə paketinizin bir ayını hədiyyə edirik.", "Личную ссылку вы найдёте в программе в разделе «Обзор». За каждого, кто купит по ней и активирует Freera Apply, мы начислим вам месяц вашего тарифа."],
"Für Creator, Coaches und Communities": ["For creators, coaches and communities", "İçerik üreticileri, koçlar ve topluluklar için", "Kontent yaradıcıları, kouçlar və icmalar üçün", "Для блогеров, коучей и сообществ"],
"20 % Provision, 12 Monate lang": ["20% commission for 12 months", "12 ay boyunca %20 komisyon", "12 ay ərzində 20% komissiya", "20 % комиссии в течение 12 месяцев"],
"Ihre Follower erhalten mit Ihrem Code 20 % Rabatt im ersten Monat. Sie erhalten 20 % vom Nettobetrag jeder Zahlung – für 12 Monate pro Kunde.": ["Your followers get 20% off the first month with your code. You get 20% of the net amount of every payment – for 12 months per customer.", "Takipçileriniz kodunuzla ilk ay %20 indirim alır. Siz her ödemenin net tutarının %20’sini alırsınız – müşteri başına 12 ay.", "İzləyiciləriniz kodunuzla ilk ay 20% endirim alır. Siz hər ödənişin xalis məbləğinin 20%-ni alırsınız – hər müştəri üçün 12 ay.", "Ваши подписчики получают по коду скидку 20 % на первый месяц. Вы получаете 20 % от чистой суммы каждого платежа – 12 месяцев за каждого клиента."],
"Partner werden": ["Become a partner", "Ortak ol", "Partnyor ol", "Стать партнёром"],
"Partnerprogramm – Freera Apply": ["Partner programme – Freera Apply", "Ortaklık programı – Freera Apply", "Partnyor proqramı – Freera Apply", "Партнёрская программа – Freera Apply"],
"Partnerbedingungen": ["Partner terms", "Ortaklık koşulları", "Partnyor şərtləri", "Условия для партнёров"],
"Für Creator, Karriere-Coaches, Communities und alle, die Menschen bei der Jobsuche in Deutschland helfen.": ["For creators, career coaches, communities and anyone who helps people find jobs in Germany.", "İçerik üreticileri, kariyer koçları, topluluklar ve Almanya’da iş arayanlara yardım eden herkes için.", "Kontent yaradıcıları, karyera kouçları, icmalar və Almaniyada iş axtaranlara kömək edən hər kəs üçün.", "Для блогеров, карьерных коучей, сообществ и всех, кто помогает людям искать работу в Германии."],
"Rabatt im ersten Monat für Ihre Follower mit Ihrem Code": ["off the first month for your followers with your code", "takipçilerinize kodunuzla ilk ay indirim", "izləyicilərinizə kodunuzla ilk ay endirim", "скидка на первый месяц для ваших подписчиков по вашему коду"],
"Provision vom Nettobetrag jeder Zahlung": ["commission on the net amount of every payment", "her ödemenin net tutarından komisyon", "hər ödənişin xalis məbləğindən komissiya", "комиссии с чистой суммы каждого платежа"],
"12 Monate": ["12 months", "12 ay", "12 ay", "12 месяцев"],
"lang für jeden geworbenen Kunden": ["for every customer you bring", "getirdiğiniz her müşteri için", "gətirdiyiniz hər müştəri üçün", "за каждого приведённого клиента"],
"Beispiel: Ein Kunde im Paket Pro (59 € inkl. MwSt.) bringt Ihnen rund 9,90 € pro Monat, bis zu rund 117 € in 12 Monaten. Auszahlung monatlich per Überweisung ab 50 €. Werbung muss als Werbung gekennzeichnet sein.": ["Example: one customer on the Pro plan (€59 incl. VAT) earns you about €9.90 a month, up to about €117 in 12 months. Monthly payout by bank transfer from €50. Advertising must be labelled as advertising.", "Örnek: Pro paketindeki bir müşteri (KDV dahil 59 €) size ayda yaklaşık 9,90 € kazandırır, 12 ayda yaklaşık 117 €’ya kadar. Ödeme 50 €’dan itibaren aylık havale ile. Reklamlar reklam olarak işaretlenmelidir.", "Nümunə: Pro paketində bir müştəri (ƏDV daxil 59 €) sizə ayda təxminən 9,90 € qazandırır, 12 ayda təxminən 117 €-yə qədər. Ödəniş 50 €-dan başlayaraq aylıq bank köçürməsi ilə. Reklam reklam kimi işarələnməlidir.", "Пример: один клиент на тарифе Pro (59 € с НДС) приносит вам около 9,90 € в месяц, до 117 € за 12 месяцев. Выплата ежемесячно переводом от 50 €. Реклама должна быть помечена как реклама."],
"Jetzt bewerben": ["Apply now", "Hemen başvur", "İndi müraciət et", "Подать заявку"],
"Name oder Kanalname": ["Name or channel name", "Ad veya kanal adı", "Ad və ya kanal adı", "Имя или название канала"],
"E-Mail": ["Email", "E-posta", "E-poçt", "E-mail"],
"Wunsch-Code (3–16 Zeichen, A–Z und 0–9, z. B. LAURA20)": ["Desired code (3–16 characters, A–Z and 0–9, e.g. LAURA20)", "İstediğiniz kod (3–16 karakter, A–Z ve 0–9, örn. LAURA20)", "İstədiyiniz kod (3–16 simvol, A–Z və 0–9, məs. LAURA20)", "Желаемый код (3–16 символов, A–Z и 0–9, напр. LAURA20)"],
"Wo werben Sie? (Links zu Kanälen, Reichweite)": ["Where do you promote? (links to channels, reach)", "Nerede tanıtım yapıyorsunuz? (kanal bağlantıları, erişim)", "Harada reklam edirsiniz? (kanal linkləri, auditoriya)", "Где вы продвигаете? (ссылки на каналы, охват)"],
"Ich akzeptiere die <a href=\"partner-bedingungen.html\" target=\"_blank\">Partnerbedingungen</a> (verbindlich auf Deutsch).": ["I accept the <a href=\"partner-bedingungen.html\" target=\"_blank\">partner terms</a> (binding in German).", "<a href=\"partner-bedingungen.html\" target=\"_blank\">Ortaklık koşullarını</a> kabul ediyorum (Almanca metin bağlayıcıdır).", "<a href=\"partner-bedingungen.html\" target=\"_blank\">Partnyor şərtlərini</a> qəbul edirəm (alman dilindəki mətn əsasdır).", "Я принимаю <a href=\"partner-bedingungen.html\" target=\"_blank\">условия для партнёров</a> (обязательна немецкая версия)."],
"Bewerbung senden": ["Send application", "Başvuruyu gönder", "Müraciəti göndər", "Отправить заявку"],
"Schon Partner?": ["Already a partner?", "Zaten ortak mısınız?", "Artıq partnyorsunuz?", "Уже партнёр?"],
"Wir senden Ihnen den Link zu Ihrer Statistik per E-Mail.": ["We will email you the link to your statistics.", "İstatistiklerinizin bağlantısını e-postayla göndeririz.", "Statistikanızın linkini e-poçtla göndəririk.", "Мы пришлём ссылку на вашу статистику по e-mail."],
"Ihr Code": ["Your code", "Kodunuz", "Kodunuz", "Ваш код"],
"Hallo, {n}": ["Hello, {n}", "Merhaba, {n}", "Salam, {n}", "Здравствуйте, {n}"],
"Ihr Code ist noch nicht freigeschaltet.": ["Your code has not been activated yet.", "Kodunuz henüz etkinleştirilmedi.", "Kodunuz hələ aktivləşdirilməyib.", "Ваш код ещё не активирован."],
"Kunden über Ihren Code": ["customers via your code", "kodunuzla gelen müşteri", "kodunuzla gələn müştəri", "клиентов по вашему коду"],
"Provision gesamt": ["total commission", "toplam komisyon", "ümumi komissiya", "комиссия всего"],
"noch nicht ausgezahlt": ["not yet paid out", "henüz ödenmedi", "hələ ödənilməyib", "ещё не выплачено"],
"Ihr Code:": ["Your code:", "Kodunuz:", "Kodunuz:", "Ваш код:"],
"Ihr Link:": ["Your link:", "Bağlantınız:", "Linkiniz:", "Ваша ссылка:"],
"Ihre Follower erhalten 20 % Rabatt im ersten Monat. Sie erhalten {p} % vom Nettobetrag für {m} Monate.": ["Your followers get 20% off the first month. You get {p}% of the net amount for {m} months.", "Takipçileriniz ilk ay %20 indirim alır. Siz {m} ay boyunca net tutarın %{p}’sini alırsınız.", "İzləyiciləriniz ilk ay 20% endirim alır. Siz {m} ay ərzində xalis məbləğin {p}%-ni alırsınız.", "Ваши подписчики получают скидку 20 % на первый месяц. Вы получаете {p} % от чистой суммы в течение {m} месяцев."],
"Danke! Wir prüfen Ihre Bewerbung und melden uns per E-Mail.": ["Thank you! We will review your application and get back to you by email.", "Teşekkürler! Başvurunuzu inceleyip e-postayla dönüş yapacağız.", "Təşəkkürlər! Müraciətinizi yoxlayıb e-poçtla cavab verəcəyik.", "Спасибо! Мы рассмотрим заявку и ответим по e-mail."],
"Wenn Code und E-Mail zusammenpassen, ist der Link unterwegs.": ["If code and email match, the link is on its way.", "Kod ve e-posta eşleşiyorsa bağlantı yolda.", "Kod və e-poçt uyğun gəlirsə, link göndərildi.", "Если код и e-mail совпадают, ссылка уже в пути."],
"Dieser Code ist schon vergeben. Bitte einen anderen wählen.": ["This code is already taken. Please choose another one.", "Bu kod zaten alınmış. Lütfen başka bir kod seçin.", "Bu kod artıq tutulub. Zəhmət olmasa başqa kod seçin.", "Этот код уже занят. Выберите другой."],
"Bitte prüfen Sie Ihre Angaben.": ["Please check your details.", "Lütfen bilgilerinizi kontrol edin.", "Zəhmət olmasa məlumatlarınızı yoxlayın.", "Проверьте введённые данные."],
"So geht es nach dem Kauf": ["What happens after you buy", "Satın aldıktan sonra", "Alışdan sonra nə olur", "Что происходит после покупки"],
"Bezahlen": ["Pay", "Ödeme", "Ödəniş", "Оплата"],
"Sicher über Stripe – Karte, Apple Pay, Google Pay, Revolut Pay oder Klarna.": ["Securely via Stripe – card, Apple Pay, Google Pay, Revolut Pay or Klarna.", "Stripe üzerinden güvenle – kart, Apple Pay, Google Pay, Revolut Pay veya Klarna.", "Stripe vasitəsilə təhlükəsiz – kart, Apple Pay, Google Pay, Revolut Pay və ya Klarna.", "Безопасно через Stripe – карта, Apple Pay, Google Pay, Revolut Pay или Klarna."],
"Lizenzschlüssel sofort": ["Licence key instantly", "Lisans anahtarı hemen", "Lisenziya açarı dərhal", "Ключ сразу"],
"Direkt auf der Bestätigungsseite und per E-Mail, zusammen mit Rechnung und AGB.": ["Right on the confirmation page and by email, together with the invoice and terms.", "Doğrudan onay sayfasında ve e-postayla, fatura ve koşullarla birlikte.", "Birbaşa təsdiq səhifəsində və e-poçtla, qəbz və şərtlərlə birlikdə.", "Сразу на странице подтверждения и по e-mail, вместе со счётом и условиями."],
"Programm installieren": ["Install the app", "Programı kurun", "Proqramı quraşdırın", "Установите программу"],
"Für Mac oder Windows herunterladen – die Anleitung führt Sie in wenigen Minuten durch.": ["Download for Mac or Windows – the guide takes you through it in a few minutes.", "Mac veya Windows için indirin – kılavuz birkaç dakikada size yol gösterir.", "Mac və ya Windows üçün yükləyin – təlimat bir neçə dəqiqəyə sizi keçirir.", "Скачайте для Mac или Windows – инструкция проведёт за несколько минут."],
"Schlüssel eingeben, fertig": ["Enter the key, done", "Anahtarı girin, hazır", "Açarı daxil edin, hazırdır", "Введите ключ – готово"],
"Lebenslauf einlesen, kurzes KI-Interview – nach etwa 10 Minuten kommen die ersten Stellen.": ["Import your CV, short AI interview – the first jobs arrive after about 10 minutes.", "Özgeçmişi yükleyin, kısa yapay zekâ görüşmesi – yaklaşık 10 dakika sonra ilk ilanlar gelir.", "CV-ni yükləyin, qısa süni intellekt müsahibəsi – təxminən 10 dəqiqədən sonra ilk vakansiyalar gəlir.", "Загрузите резюме, короткое интервью с ИИ – через 10 минут появятся первые вакансии."],
"Rabattcode {c} aktiv: 20 % Rabatt im ersten Monat.": ["Discount code {c} active: 20% off the first month.", "{c} indirim kodu aktif: ilk ay %20 indirim.", "{c} endirim kodu aktivdir: ilk ay 20% endirim.", "Промокод {c} активен: скидка 20 % на первый месяц."],
"Sie wurden von einem Freera-Apply-Kunden eingeladen.": ["You were invited by a Freera Apply customer.", "Bir Freera Apply müşterisi tarafından davet edildiniz.", "Sizi Freera Apply müştərisi dəvət edib.", "Вас пригласил клиент Freera Apply."],
"Erster Monat: {x} €": ["First month: €{x}", "İlk ay: {x} €", "İlk ay: {x} €", "Первый месяц: {x} €"],
"Partnerprogramm": ["Partner programme", "Ortaklık programı", "Partnyor proqramı", "Партнёрская программа"],
"Freera Apply Assistent": ["Freera Apply assistant", "Freera Apply asistanı", "Freera Apply köməkçisi", "Ассистент Freera Apply"],
"KI-Assistent – kein Mensch": ["AI assistant – not a human", "Yapay zekâ asistanı – insan değil", "Süni intellekt köməkçisi – insan deyil", "ИИ-ассистент – не человек"],
"Antworten können Fehler enthalten. Bitte keine sensiblen Daten eingeben. Verbindlich sind AGB und Widerrufsbelehrung.": ["Answers may contain mistakes. Please do not enter sensitive data. The Terms (AGB) and withdrawal policy are binding.", "Yanıtlar hata içerebilir. Lütfen hassas veri girmeyin. Bağlayıcı olan AGB ve cayma bilgilendirmesidir.", "Cavablarda səhv ola bilər. Zəhmət olmasa həssas məlumat yazmayın. Əsas qüvvədə olan AGB və geri imtina qaydalarıdır.", "Ответы могут содержать ошибки. Не вводите конфиденциальные данные. Обязательны AGB и правила отказа."],
"Senden": ["Send", "Gönder", "Göndər", "Отправить"],
"Fragen? Chat mit dem KI-Assistenten": ["Questions? Chat with the AI assistant", "Sorunuz mu var? Yapay zekâ asistanıyla yazışın", "Sualınız var? Süni intellekt köməkçisi ilə yazışın", "Вопросы? Чат с ИИ-ассистентом"],
"Chat schließen": ["Close chat", "Sohbeti kapat", "Çatı bağla", "Закрыть чат"],
"Ihre Frage …": ["Your question …", "Sorunuz …", "Sualınız …", "Ваш вопрос …"],
"Hallo! Ich beantworte Fragen zu Freera Apply – Funktionen, Preise, Installation. Schreiben Sie gern in Ihrer Sprache.": ["Hello! I answer questions about Freera Apply – features, prices, installation. Feel free to write in your language.", "Merhaba! Freera Apply hakkındaki soruları yanıtlıyorum – özellikler, fiyatlar, kurulum. Kendi dilinizde yazabilirsiniz.", "Salam! Freera Apply haqqında suallara cavab verirəm – imkanlar, qiymətlər, quraşdırma. Öz dilinizdə yaza bilərsiniz.", "Здравствуйте! Отвечаю на вопросы о Freera Apply – функции, цены, установка. Пишите на своём языке."],
"Zu viele Nachrichten. Bitte später erneut versuchen.": ["Too many messages. Please try again later.", "Çok fazla mesaj. Lütfen daha sonra tekrar deneyin.", "Çox mesaj göndərildi. Zəhmət olmasa sonra yenidən cəhd edin.", "Слишком много сообщений. Попробуйте позже."],
"Gerade nicht erreichbar. Schreiben Sie uns: contact@freeraconsulting.com": ["Not available right now. Write to us: contact@freeraconsulting.com", "Şu anda ulaşılamıyor. Bize yazın: contact@freeraconsulting.com", "Hazırda əlçatan deyil. Bizə yazın: contact@freeraconsulting.com", "Сейчас недоступно. Напишите нам: contact@freeraconsulting.com"],
"Was kostet Freera Apply?": ["How much does Freera Apply cost?", "Freera Apply ne kadar?", "Freera Apply neçəyədir?", "Сколько стоит Freera Apply?"],
"Wie funktioniert der Automatik-Modus?": ["How does auto mode work?", "Otomatik mod nasıl çalışır?", "Avtomatik rejim necə işləyir?", "Как работает автоматический режим?"],
"Muss mein Computer an sein?": ["Does my computer need to be on?", "Bilgisayarımın açık olması gerekiyor mu?", "Kompüterim açıq olmalıdır?", "Должен ли компьютер быть включён?"],
"Läuft es auf dem Handy?": ["Does it run on a phone?", "Telefonda çalışır mı?", "Telefonda işləyir?", "Работает ли на телефоне?"],
"Freera Apply findet jeden Tag passende Stellen in Deutschland, schreibt zu jeder ein eigenes Anschreiben und füllt das Formular aus. Sie geben jede Bewerbung frei – oder schalten den Automatik-Modus ein.": ["Every day Freera Apply finds matching jobs in Germany, writes a cover letter for each one and fills in the form. You approve every application – or switch on auto mode.", "Freera Apply her gün Almanya’da size uygun ilanları bulur, her biri için ayrı bir ön yazı yazar ve formu doldurur. Her başvuruyu siz onaylarsınız – ya da otomatik modu açarsınız.", "Freera Apply hər gün Almaniyada sizə uyğun vakansiyaları tapır, hər biri üçün ayrıca məktub yazır və formu doldurur. Hər müraciəti siz təsdiqləyirsiniz – ya da avtomatik rejimi yandırırsınız.", "Freera Apply каждый день находит подходящие вакансии в Германии, пишет к каждой письмо и заполняет форму. Вы одобряете каждый отклик – или включаете автоматический режим."],
"Sie entscheiden": ["You decide", "Karar sizin", "Qərar sizindir", "Решаете вы"],
"Jede Bewerbung freigeben – oder Automatik mit Ihren Regeln.": ["Approve each application – or go automatic with your rules.", "Her başvuruyu onaylayın – ya da kurallarınızla otomatik.", "Hər müraciəti təsdiqləyin – ya da öz qaydalarınızla avtomatik.", "Одобряйте каждый отклик – или автоматически по вашим правилам."],
"Nur wenn Sie es wollen. Standardmäßig braucht jede Bewerbung Ihre Freigabe. Im Automatik-Modus, den Sie selbst einschalten, versendet Freera Apply nur ab der von Ihnen gewählten Passung und mit Tageslimit. Jeden Abend bekommen Sie eine E-Mail-Zusammenfassung des Tages.": ["Only if you want it. By default every application needs your approval. In auto mode, which you switch on yourself, Freera Apply only sends from the match level you chose and with a daily limit. Every evening you get an email summary of the day.", "Yalnızca siz isterseniz. Varsayılan olarak her başvuru onayınızı gerektirir. Kendiniz açtığınız otomatik modda Freera Apply yalnızca seçtiğiniz uyum düzeyinden itibaren ve günlük limitle gönderir. Her akşam günün e-posta özetini alırsınız.", "Yalnız siz istəsəniz. Standart olaraq hər müraciət sizin təsdiqinizi tələb edir. Özünüz yandırdığınız avtomatik rejimdə Freera Apply yalnız seçdiyiniz uyğunluqdan yuxarı və gündəlik limitlə göndərir. Hər axşam günün e-poçt xülasəsini alırsınız.", "Только если вы этого хотите. По умолчанию каждый отклик требует вашего одобрения. В автоматическом режиме, который вы включаете сами, Freera Apply отправляет только от выбранного вами уровня совпадения и с дневным лимитом. Каждый вечер вы получаете e-mail со сводкой за день."],
// Titel
'Freera Apply – Ihr Bewerbungsprogramm für Mac und Windows': ['Freera Apply – your job application app for Mac and Windows', 'Freera Apply – Mac ve Windows için başvuru programınız', 'Freera Apply – Mac və Windows üçün müraciət proqramınız', 'Freera Apply – программа для откликов на Mac и Windows'],
'Freera Apply herunterladen': ['Download Freera Apply', 'Freera Apply’ı indirin', 'Freera Apply-ı yükləyin', 'Скачать Freera Apply'],
'Freera Apply – Ihr Lizenzschlüssel': ['Freera Apply – your licence key', 'Freera Apply – lisans anahtarınız', 'Freera Apply – lisenziya açarınız', 'Freera Apply – ваш лицензионный ключ'],
// Handy-Hinweis
'Sie sind am Handy?': ['On your phone?', 'Telefondan mı bakıyorsunuz?', 'Telefondasınız?', 'Вы с телефона?'],
'Freera Apply läuft auf Ihrem Computer (Mac oder Windows). Kaufen können Sie auch hier am Handy – den Download-Link schicken wir Ihnen per E-Mail.': ['Freera Apply runs on your computer (Mac or Windows). You can still buy it here on your phone – we will email you the download link.', 'Freera Apply bilgisayarınızda çalışır (Mac veya Windows). Satın almayı telefondan da yapabilirsiniz – indirme bağlantısını e-postayla göndeririz.', 'Freera Apply kompüterinizdə işləyir (Mac və ya Windows). Almağı telefondan da edə bilərsiniz – yükləmə linkini e-poçtla göndəririk.', 'Freera Apply работает на компьютере (Mac или Windows). Купить можно и с телефона – ссылку для скачивания пришлём по e-mail.'],
'Ihre E-Mail-Adresse': ['Your email address', 'E-posta adresiniz', 'E-poçt ünvanınız', 'Ваш e-mail'],
'Link senden': ['Send link', 'Bağlantıyı gönder', 'Linki göndər', 'Отправить ссылку'],
'Wird gesendet …': ['Sending …', 'Gönderiliyor …', 'Göndərilir …', 'Отправляем …'],
'Gesendet. Öffnen Sie die E-Mail später auf Ihrem Computer.': ['Sent. Open the email later on your computer.', 'Gönderildi. E-postayı daha sonra bilgisayarınızda açın.', 'Göndərildi. E-poçtu sonra kompüterinizdə açın.', 'Отправлено. Откройте письмо позже на компьютере.'],
'Bitte prüfen Sie die E-Mail-Adresse.': ['Please check the email address.', 'Lütfen e-posta adresini kontrol edin.', 'Zəhmət olmasa e-poçt ünvanını yoxlayın.', 'Проверьте адрес e-mail.'],
'Senden hat nicht geklappt. Schreiben Sie uns: contact@freeraconsulting.com': ['Sending failed. Write to us: contact@freeraconsulting.com', 'Gönderilemedi. Bize yazın: contact@freeraconsulting.com', 'Göndərmək alınmadı. Bizə yazın: contact@freeraconsulting.com', 'Не удалось отправить. Напишите нам: contact@freeraconsulting.com'],
// Navigation und Hero
'Funktionen': ['Features', 'Özellikler', 'İmkanlar', 'Функции'],
'Rundgang': ['Tour', 'Tur', 'Tanışlıq', 'Обзор'],
'Preise': ['Pricing', 'Fiyatlar', 'Qiymətlər', 'Цены'],
'Fragen': ['FAQ', 'SSS', 'Suallar', 'Вопросы'],
'Jetzt starten': ['Get started', 'Hemen başla', 'İndi başla', 'Начать'],
'Bewerben.': ['Apply.', 'Başvur.', 'Müraciət et.', 'Откликайтесь.'],
'Automatisch.': ['Automatically.', 'Otomatik.', 'Avtomatik.', 'Автоматически.'],
'Mit Ihrer Freigabe.': ['With your approval.', 'Sizin onayınızla.', 'Sizin təsdiqinizlə.', 'С вашего одобрения.'],
'Freera Apply findet jeden Tag passende Stellen in Deutschland, schreibt zu jeder ein eigenes Anschreiben und füllt das Formular aus. Abgeschickt wird erst, wenn Sie zustimmen.': ['Every day Freera Apply finds matching jobs in Germany, writes a cover letter for each one and fills in the form. Nothing is sent until you agree.', 'Freera Apply her gün Almanya’da size uygun ilanları bulur, her biri için ayrı bir ön yazı yazar ve formu doldurur. Siz onaylamadan hiçbir şey gönderilmez.', 'Freera Apply hər gün Almaniyada sizə uyğun vakansiyaları tapır, hər biri üçün ayrıca motivasiya məktubu yazır və formu doldurur. Siz razılıq verməyincə heç nə göndərilmir.', 'Freera Apply каждый день находит подходящие вакансии в Германии, пишет к каждой сопроводительное письмо и заполняет форму. Ничего не отправляется без вашего согласия.'],
'Pakete ansehen': ['See plans', 'Paketleri gör', 'Paketlərə bax', 'Тарифы'],
'Programm ansehen': ['See the app', 'Programı gör', 'Proqrama bax', 'Посмотреть программу'],
'Für Mac und Windows · ab 29 € im Monat · monatlich kündbar': ['For Mac and Windows · from €29 a month · cancel monthly', 'Mac ve Windows için · ayda 29 €’dan başlayan fiyatlarla · aylık iptal', 'Mac və Windows üçün · ayda 29 €-dan · aylıq ləğv', 'Для Mac и Windows · от 29 € в месяц · отмена помесячно'],
'Freera Apply: Bewerbungsentwurf mit 92 % Passung und fertigem Anschreiben': ['Freera Apply: application draft with a 92% match and a finished cover letter', 'Freera Apply: %92 uyumlu başvuru taslağı ve hazır ön yazı', 'Freera Apply: 92 % uyğunluqla müraciət layihəsi və hazır məktub', 'Freera Apply: черновик отклика с совпадением 92 % и готовым письмом'],
'3 Bewerbungen warten auf Sie': ['3 applications are waiting for you', '3 başvuru sizi bekliyor', '3 müraciət sizi gözləyir', '3 отклика ждут вас'],
'Heute, 8:00 · bereit zur Freigabe': ['Today, 8:00 · ready for approval', 'Bugün, 8:00 · onaya hazır', 'Bu gün, 8:00 · təsdiqə hazır', 'Сегодня, 8:00 · готовы к одобрению'],
'Echte Programmoberfläche mit Beispieldaten': ['Real app screen with sample data', 'Örnek verilerle gerçek program ekranı', 'Nümunə məlumatlarla real proqram ekranı', 'Настоящий экран программы с примерными данными'],
// Vorteile
'Nichts ohne Ihre Freigabe': ['Nothing without your approval', 'Onayınız olmadan hiçbir şey', 'Təsdiqiniz olmadan heç nə', 'Ничего без вашего одобрения'],
'Jeden Entwurf sehen, ändern oder ablehnen.': ['See, edit or reject every draft.', 'Her taslağı görün, değiştirin veya reddedin.', 'Hər layihəni görün, dəyişin və ya rədd edin.', 'Каждый черновик можно посмотреть, изменить или отклонить.'],
'Daten auf Ihrem Rechner': ['Data on your computer', 'Veriler bilgisayarınızda', 'Məlumatlar kompüterinizdə', 'Данные на вашем компьютере'],
'Profil, Lebenslauf und Anmeldungen verschlüsselt bei Ihnen.': ['Profile, CV and logins stay encrypted with you.', 'Profil, özgeçmiş ve oturumlar şifreli olarak sizde.', 'Profil, CV və girişlər şifrəli şəkildə sizdə qalır.', 'Профиль, резюме и входы хранятся у вас в зашифрованном виде.'],
'Anschreiben nach DIN 5008': ['Cover letters to German DIN 5008', 'DIN 5008 standardında ön yazı', 'DIN 5008 standartında məktub', 'Письма по немецкому стандарту DIN 5008'],
'Für jede Stelle neu – aus Ihren echten Erfahrungen.': ['New for every job – from your real experience.', 'Her ilan için yeniden – gerçek deneyimlerinizden.', 'Hər vakansiya üçün yenidən – real təcrübənizdən.', 'Новое для каждой вакансии – на основе вашего опыта.'],
'In vielen Sprachen': ['In many languages', 'Birçok dilde', 'Bir çox dildə', 'На многих языках'],
'Deutsch, Englisch, Türkisch, Aserbaidschanisch, Russisch – weitere Sprachen per KI.': ['German, English, Turkish, Azerbaijani, Russian – more languages via AI.', 'Almanca, İngilizce, Türkçe, Azerbaycanca, Rusça – diğer diller yapay zekâ ile.', 'Alman, ingilis, türk, Azərbaycan, rus – digər dillər süni intellektlə.', 'Немецкий, английский, турецкий, азербайджанский, русский – другие языки через ИИ.'],
// Funktionen
'Was Freera Apply': ['What Freera Apply', 'Freera Apply', 'Freera Apply', 'Что Freera Apply'],
'für Sie erledigt': ['does for you', 'sizin için neler yapar', 'sizin üçün nə edir', 'делает за вас'],
'Von der Stellensuche bis zur Gesprächsvorbereitung – in einem Programm.': ['From job search to interview prep – in one app.', 'İş aramasından mülakat hazırlığına – tek programda.', 'İş axtarışından müsahibəyə hazırlığa qədər – bir proqramda.', 'От поиска вакансий до подготовки к собеседованию – в одной программе.'],
'Stellen finden und Anschreiben schreiben': ['Find jobs and write cover letters', 'İlan bul ve ön yazı yaz', 'Vakansiya tap və məktub yaz', 'Поиск вакансий и письма'],
'Jeden Morgen bewertete Stellen mit fertigem Anschreiben. Sie lesen, ändern und geben frei.': ['Every morning: rated jobs with a finished cover letter. You read, edit and approve.', 'Her sabah puanlanmış ilanlar ve hazır ön yazılar. Okur, değiştirir ve onaylarsınız.', 'Hər səhər qiymətləndirilmiş vakansiyalar və hazır məktub. Oxuyur, dəyişir və təsdiqləyirsiniz.', 'Каждое утро – оценённые вакансии с готовым письмом. Вы читаете, правите и одобряете.'],
'Ansehen': ['View', 'Gör', 'Bax', 'Смотреть'],
'KI-Assistent': ['AI assistant', 'Yapay zekâ asistanı', 'Süni intellekt köməkçisi', 'ИИ-ассистент'],
'Gesprächsvorbereitung, Nachfass-E-Mails, Gehaltsverhandlung.': ['Interview prep, follow-up emails, salary negotiation.', 'Mülakat hazırlığı, takip e-postaları, maaş pazarlığı.', 'Müsahibəyə hazırlıq, xatırlatma məktubları, maaş danışığı.', 'Подготовка к собеседованию, письма-напоминания, переговоры о зарплате.'],
'Formulare ausfüllen': ['Fill in forms', 'Form doldurma', 'Formları doldurmaq', 'Заполнение форм'],
'Einmal beantwortet, immer ausgefüllt.': ['Answer once, filled in every time.', 'Bir kez yanıtla, hep doldurulsun.', 'Bir dəfə cavabla, həmişə doldurulsun.', 'Ответили один раз – заполняется всегда.'],
'Bewerbungen verfolgen': ['Track applications', 'Başvuruları takip et', 'Müraciətləri izlə', 'Отслеживание откликов'],
'Status, Einladungen, Erinnerung zum Nachfassen.': ['Status, interviews, follow-up reminders.', 'Durum, davetler, takip hatırlatmaları.', 'Status, dəvətlər, xatırlatmalar.', 'Статус, приглашения, напоминания.'],
'In 10 Minuten startklar': ['Ready in 10 minutes', '10 dakikada hazır', '10 dəqiqəyə hazır', 'Готово за 10 минут'],
'Lebenslauf einlesen, kurzes KI-Interview, fertig.': ['Import your CV, short AI interview, done.', 'Özgeçmişi yükle, kısa yapay zekâ görüşmesi, bitti.', 'CV-ni yüklə, qısa süni intellekt müsahibəsi, hazırdır.', 'Загрузите резюме, короткое интервью с ИИ – готово.'],
// Rundgang
'Rundgang durch das Programm': ['A tour of the app', 'Program turu', 'Proqramla tanışlıq', 'Обзор программы'],
'Alle Bilder zeigen das echte Programm mit Beispieldaten.': ['All images show the real app with sample data.', 'Tüm görseller gerçek programı örnek verilerle gösterir.', 'Bütün şəkillər real proqramı nümunə məlumatlarla göstərir.', 'Все изображения – настоящая программа с примерными данными.'],
'Vorheriges Bild': ['Previous image', 'Önceki görsel', 'Əvvəlki şəkil', 'Предыдущее изображение'],
'Nächstes Bild': ['Next image', 'Sonraki görsel', 'Növbəti şəkil', 'Следующее изображение'],
'Freigabe': ['Approval', 'Onay', 'Təsdiq', 'Одобрение'],
'Jeden Morgen fertige Entwürfe': ['Finished drafts every morning', 'Her sabah hazır taslaklar', 'Hər səhər hazır layihələr', 'Готовые черновики каждое утро'],
'Freera Apply bewertet jede Stelle und schreibt ein eigenes Anschreiben. Sie sehen sofort, warum die Stelle passt – und wo nicht.': ['Freera Apply rates every job and writes its own cover letter. You see at once why the job fits – and where it does not.', 'Freera Apply her ilanı puanlar ve ayrı bir ön yazı yazar. İlanın neden uyduğunu – ve nerede uymadığını – hemen görürsünüz.', 'Freera Apply hər vakansiyanı qiymətləndirir və ayrıca məktub yazır. Vakansiyanın niyə uyğun olduğunu – və harada olmadığını – dərhal görürsünüz.', 'Freera Apply оценивает каждую вакансию и пишет отдельное письмо. Вы сразу видите, почему вакансия подходит – и где нет.'],
'Passung in Prozent mit Begründung': ['Match in percent, with reasons', 'Gerekçeli yüzde uyum', 'Səbəbi ilə faizlə uyğunluq', 'Совпадение в процентах с пояснением'],
'Anschreiben lesen, bearbeiten oder ablehnen': ['Read, edit or reject the cover letter', 'Ön yazıyı oku, düzenle veya reddet', 'Məktubu oxu, redaktə et və ya rədd et', 'Прочитать, изменить или отклонить письмо'],
'Mit einem Klick freigeben und bewerben': ['Approve and apply with one click', 'Tek tıkla onayla ve başvur', 'Bir kliklə təsdiqlə və müraciət et', 'Одобрить и откликнуться в один клик'],
'Übersicht': ['Overview', 'Genel bakış', 'İcmal', 'Обзор'],
'Alles auf einen Blick': ['Everything at a glance', 'Her şey bir bakışta', 'Hər şey bir baxışda', 'Всё с первого взгляда'],
'Wie viele Bewerbungen sind raus, wie viele warten, wo kamen Einladungen? Die Übersicht zeigt auch, was als Nächstes zu tun ist.': ['How many applications went out, how many are waiting, where did invitations come from? The overview also shows what to do next.', 'Kaç başvuru gitti, kaçı bekliyor, davetler nereden geldi? Genel bakış sıradaki adımı da gösterir.', 'Neçə müraciət göndərilib, neçəsi gözləyir, dəvətlər haradan gəlib? İcmal növbəti addımı da göstərir.', 'Сколько откликов отправлено, сколько ждут, откуда пришли приглашения? Обзор показывает и следующие шаги.'],
'Versendet, offen, Einladungen, Quote': ['Sent, open, invitations, rate', 'Gönderilen, bekleyen, davetler, oran', 'Göndərilən, açıq, dəvətlər, nisbət', 'Отправлено, открыто, приглашения, доля'],
'Nächste Schritte mit einem Klick': ['Next steps in one click', 'Tek tıkla sonraki adımlar', 'Bir kliklə növbəti addımlar', 'Следующие шаги в один клик'],
'Bewerbungstrichter zeigt, was wirkt': ['Application funnel shows what works', 'Başvuru hunisi neyin işe yaradığını gösterir', 'Müraciət qıfı nəyin işlədiyini göstərir', 'Воронка откликов показывает, что работает'],
'Vorbereitet ins Gespräch': ['Go into interviews prepared', 'Mülakata hazırlıklı girin', 'Müsahibəyə hazır gedin', 'На собеседование – подготовленным'],
'Wählen Sie eine Stelle und lassen Sie sich vorbereiten: wahrscheinliche Fragen, Antworten aus Ihrem Profil, kluge Rückfragen.': ['Pick a job and get prepared: likely questions, answers from your profile, smart questions to ask.', 'Bir ilan seçin ve hazırlanın: olası sorular, profilinizden yanıtlar, akıllıca sorulacak sorular.', 'Vakansiya seçin və hazırlaşın: ehtimal olunan suallar, profilinizdən cavablar, ağıllı əks-suallar.', 'Выберите вакансию и подготовьтесь: вероятные вопросы, ответы из вашего профиля, умные встречные вопросы.'],
'Gesprächsvorbereitung nach STAR-Methode': ['Interview prep with the STAR method', 'STAR yöntemiyle mülakat hazırlığı', 'STAR metodu ilə müsahibəyə hazırlıq', 'Подготовка по методу STAR'],
'Nachfass-E-Mails und Gehaltsverhandlung': ['Follow-up emails and salary negotiation', 'Takip e-postaları ve maaş pazarlığı', 'Xatırlatma məktubları və maaş danışığı', 'Письма-напоминания и переговоры о зарплате'],
'Antwortet in Ihrer Sprache': ['Answers in your language', 'Sizin dilinizde yanıt verir', 'Sizin dilinizdə cavab verir', 'Отвечает на вашем языке'],
'Bewerbungen': ['Applications', 'Başvurular', 'Müraciətlər', 'Отклики'],
'Den Überblick behalten': ['Keep track', 'Takipte kalın', 'Nəzarəti saxlayın', 'Держите всё под контролем'],
'Jede Bewerbung mit Datum, Firma, Passung und Status. Tragen Sie Einladungen und Absagen ein – Freera Apply erinnert ans Nachfassen.': ['Every application with date, company, match and status. Log invitations and rejections – Freera Apply reminds you to follow up.', 'Her başvuru tarih, şirket, uyum ve durumla. Davet ve retleri girin – Freera Apply takip etmeyi hatırlatır.', 'Hər müraciət tarix, şirkət, uyğunluq və statusla. Dəvət və imtinaları qeyd edin – Freera Apply xatırlatma vaxtını yada salır.', 'Каждый отклик с датой, компанией, совпадением и статусом. Отмечайте приглашения и отказы – Freera Apply напомнит написать повторно.'],
'Filter: versendet, Einladungen, Absagen': ['Filter: sent, invitations, rejections', 'Filtre: gönderilen, davetler, retler', 'Filtr: göndərilən, dəvətlər, imtinalar', 'Фильтр: отправлено, приглашения, отказы'],
'Nachfassen nach 10 Tagen ohne Antwort': ['Follow up after 10 days without a reply', '10 gün yanıt gelmezse takip', '10 gün cavab gəlməsə xatırlatma', 'Напоминание через 10 дней без ответа'],
'Unterlagen-Ordner mit allen PDFs': ['Document folder with all PDFs', 'Tüm PDF’lerle belge klasörü', 'Bütün PDF-lərlə sənəd qovluğu', 'Папка со всеми PDF'],
'Formularfragen': ['Form questions', 'Form soruları', 'Form sualları', 'Вопросы форм'],
'Fragen aus Formularen': ['Questions from forms', 'Formlardan gelen sorular', 'Formlardan gələn suallar', 'Вопросы из форм'],
'Einmal beantworten, immer ausgefüllt': ['Answer once, filled in every time', 'Bir kez yanıtla, hep doldurulsun', 'Bir dəfə cavabla, həmişə doldurulsun', 'Ответили один раз – заполняется всегда'],
'Fragt ein Bewerbungsformular etwas Neues, landet die Frage hier. Einmal beantwortet, füllt Freera Apply sie künftig selbst aus.': ['If an application form asks something new, the question lands here. Answer it once and Freera Apply fills it in from then on.', 'Bir başvuru formu yeni bir şey sorarsa soru buraya düşer. Bir kez yanıtlayın, Freera Apply sonra kendisi doldurur.', 'Müraciət formu yeni bir şey soruşsa, sual bura düşür. Bir dəfə cavablayın, sonra Freera Apply özü doldurur.', 'Если форма спрашивает что-то новое, вопрос попадает сюда. Ответьте один раз – дальше Freera Apply заполнит сам.'],
'Gehalt, Starttermin, Führerschein …': ['Salary, start date, driving licence …', 'Maaş, başlangıç tarihi, ehliyet …', 'Maaş, başlama tarixi, sürücülük vəsiqəsi …', 'Зарплата, дата начала, права …'],
'KI-Vorschlag aus Ihrem Profil': ['AI suggestion from your profile', 'Profilinizden yapay zekâ önerisi', 'Profilinizdən süni intellekt təklifi', 'Подсказка ИИ из вашего профиля'],
'Blockierte Bewerbungen laufen danach weiter': ['Blocked applications then continue', 'Takılan başvurular sonra devam eder', 'Dayanmış müraciətlər sonra davam edir', 'Застрявшие отклики продолжаются'],
'Einrichtung': ['Setup', 'Kurulum', 'Quraşdırma', 'Настройка'],
'Ein Assistent führt Sie durch Lizenz, Lebenslauf und Kontaktdaten. Danach fragt die KI Sie kurz aus – statt langer Formulare.': ['A wizard guides you through licence, CV and contact details. Then the AI asks you a few questions – instead of long forms.', 'Bir sihirbaz lisans, özgeçmiş ve iletişim bilgilerinde size yol gösterir. Sonra yapay zekâ uzun formlar yerine size kısaca sorular sorar.', 'Köməkçi sizi lisenziya, CV və əlaqə məlumatlarından keçirir. Sonra uzun formlar əvəzinə süni intellekt sizə qısa suallar verir.', 'Мастер проведёт через лицензию, резюме и контакты. Затем ИИ задаст пару вопросов – вместо длинных анкет.'],
'Lebenslauf als PDF einlesen': ['Import your CV as a PDF', 'Özgeçmişi PDF olarak yükle', 'CV-ni PDF kimi yüklə', 'Загрузка резюме в PDF'],
'KI-Interview baut Ihr Profil auf': ['AI interview builds your profile', 'Yapay zekâ görüşmesi profilinizi oluşturur', 'Süni intellekt müsahibəsi profilinizi qurur', 'Интервью с ИИ создаёт ваш профиль'],
'Oberfläche auf Deutsch, Englisch, Türkisch, Aserbaidschanisch, Russisch und weiteren Sprachen': ['Interface in German, English, Turkish, Azerbaijani, Russian and more', 'Arayüz Almanca, İngilizce, Türkçe, Azerbaycanca, Rusça ve diğer dillerde', 'Interfeys alman, ingilis, türk, Azərbaycan, rus və digər dillərdə', 'Интерфейс на немецком, английском, турецком, азербайджанском, русском и других языках'],
// Ablauf
'Zwei Minuten am Tag statt': ['Two minutes a day instead of', 'Başvuru başına iki saat yerine', 'Hər müraciətə iki saat əvəzinə', 'Две минуты в день вместо'],
'zwei Stunden pro Bewerbung': ['two hours per application', 'günde iki dakika', 'gündə iki dəqiqə', 'двух часов на отклик'],
'Installieren': ['Install', 'Kur', 'Quraşdır', 'Установите'],
'Programm laden, Lizenzschlüssel eingeben. Die KI fragt Sie kurz aus und baut Ihr Profil auf.': ['Download the app, enter your licence key. The AI asks you a few questions and builds your profile.', 'Programı indirin, lisans anahtarını girin. Yapay zekâ size kısaca soru sorar ve profilinizi oluşturur.', 'Proqramı yükləyin, lisenziya açarını daxil edin. Süni intellekt sizə qısa suallar verir və profilinizi qurur.', 'Скачайте программу, введите ключ. ИИ задаст пару вопросов и создаст ваш профиль.'],
'Stellen finden': ['Find jobs', 'İlan bul', 'Vakansiya tap', 'Найдите вакансии'],
'Freera Apply durchsucht täglich öffentliche Stellenangebote und bewertet, wie gut sie passen.': ['Freera Apply searches public job ads every day and rates how well they fit.', 'Freera Apply her gün açık iş ilanlarını tarar ve ne kadar uyduklarını puanlar.', 'Freera Apply hər gün açıq vakansiyaları axtarır və nə qədər uyğun olduqlarını qiymətləndirir.', 'Freera Apply ежедневно ищет открытые вакансии и оценивает, насколько они подходят.'],
'Entwürfe prüfen': ['Review drafts', 'Taslakları incele', 'Layihələri yoxla', 'Проверьте черновики'],
'Zu jeder Stelle ein eigenes Anschreiben. Ändern, ablehnen oder freigeben.': ['A separate cover letter for every job. Edit, reject or approve.', 'Her ilana ayrı bir ön yazı. Değiştirin, reddedin veya onaylayın.', 'Hər vakansiyaya ayrıca məktub. Dəyişin, rədd edin və ya təsdiqləyin.', 'Отдельное письмо к каждой вакансии. Измените, отклоните или одобрите.'],
'Freigeben': ['Approve', 'Onayla', 'Təsdiqlə', 'Одобрите'],
'Das Programm füllt das Formular aus und sendet von Ihrem Rechner ab.': ['The app fills in the form and sends it from your computer.', 'Program formu doldurur ve bilgisayarınızdan gönderir.', 'Proqram formu doldurur və kompüterinizdən göndərir.', 'Программа заполняет форму и отправляет её с вашего компьютера.'],
// Preise
'Monatlich kündbar.': ['Cancel monthly.', 'Aylık iptal.', 'Aylıq ləğv.', 'Отмена помесячно.'],
'Kein Mindestvertrag.': ['No minimum term.', 'Asgari süre yok.', 'Minimum müddət yoxdur.', 'Без минимального срока.'],
'Empfohlen': ['Recommended', 'Önerilen', 'Tövsiyə olunur', 'Рекомендуем'],
'/ Monat': ['/ month', '/ ay', '/ ay', '/ мес.'],
'{p} kaufen': ['Buy {p}', '{p} satın al', '{p} al', 'Купить {p}'],
'60 Bewerbungen pro Monat': ['60 applications a month', 'Ayda 60 başvuru', 'Ayda 60 müraciət', '60 откликов в месяц'],
'150 Bewerbungen pro Monat': ['150 applications a month', 'Ayda 150 başvuru', 'Ayda 150 müraciət', '150 откликов в месяц'],
'300 Bewerbungen pro Monat': ['300 applications a month', 'Ayda 300 başvuru', 'Ayda 300 müraciət', '300 откликов в месяц'],
'1 Suchprofil': ['1 search profile', '1 arama profili', '1 axtarış profili', '1 профиль поиска'],
'3 Suchprofile': ['3 search profiles', '3 arama profili', '3 axtarış profili', '3 профиля поиска'],
'Anschreiben für jede Stelle': ['Cover letter for every job', 'Her ilan için ön yazı', 'Hər vakansiya üçün məktub', 'Письмо к каждой вакансии'],
'KI-Assistent und Status-Übersicht': ['AI assistant and status overview', 'Yapay zekâ asistanı ve durum özeti', 'Süni intellekt köməkçisi və status icmalı', 'ИИ-ассистент и обзор статусов'],
'Lebenslauf je Stelle angepasst': ['CV tailored to each job', 'Her ilana uyarlanmış özgeçmiş', 'Hər vakansiyaya uyğunlaşdırılmış CV', 'Резюме под каждую вакансию'],
'Antworten auf Formularfragen': ['Answers to form questions', 'Form sorularına yanıtlar', 'Form suallarına cavablar', 'Ответы на вопросы форм'],
'Zusätzliche Prüfung durch einen Menschen': ['Extra review by a human', 'Bir insan tarafından ek kontrol', 'İnsan tərəfindən əlavə yoxlama', 'Дополнительная проверка человеком'],
'Überarbeitung von Lebenslauf und LinkedIn-Profil': ['CV and LinkedIn profile revision', 'Özgeçmiş ve LinkedIn profili düzenleme', 'CV və LinkedIn profilinin yenidən işlənməsi', 'Доработка резюме и профиля LinkedIn'],
'30 Minuten Beratung im Monat': ['30 minutes of advice a month', 'Ayda 30 dakika danışmanlık', 'Ayda 30 dəqiqə məsləhət', '30 минут консультации в месяц'],
'Karte': ['Card', 'Kart', 'Kart', 'Карта'],
'Preise inkl. MwSt. Lizenz für bis zu 2 eigene Geräte. Kündigung mit 2 Wochen Frist zum Monatsende. Wir garantieren keine Einladung und keinen Job – nur saubere, passende Bewerbungen.': ['Prices incl. VAT. Licence for up to 2 of your own devices. Notice period 2 weeks to the end of the month. We do not guarantee interviews or a job – only clean, matching applications. The legal texts are available in German, the binding version:', 'Fiyatlara KDV dahildir. En fazla 2 kendi cihazınız için lisans. Ay sonuna 2 hafta önceden iptal. Davet veya iş garantisi vermiyoruz – yalnızca düzgün, uygun başvurular. Hukuki metinler bağlayıcı sürüm olarak Almancadır:', 'Qiymətlərə ƏDV daxildir. Ən çox 2 öz cihazınız üçün lisenziya. Ayın sonuna 2 həftə qalmış ləğv. Dəvət və ya iş zəmanəti vermirik – yalnız səliqəli, uyğun müraciətlər. Hüquqi mətnlər əsas qüvvədə olan versiya kimi alman dilindədir:', 'Цены с НДС. Лицензия на 2 собственных устройства. Расторжение за 2 недели до конца месяца. Мы не гарантируем приглашений и работы – только аккуратные подходящие отклики. Юридические тексты доступны на немецком (обязательная версия):'],
'AGB': ['Terms (AGB)', 'Şartlar (AGB)', 'Şərtlər (AGB)', 'Условия (AGB)'],
'Widerrufsbelehrung': ['Right of withdrawal', 'Cayma hakkı', 'Geri imtina hüququ', 'Право отказа'],
// Download-Block, FAQ, Footer
'Bereits gekauft?': ['Already bought?', 'Zaten satın aldınız mı?', 'Artıq almısınız?', 'Уже купили?'],
'Laden Sie Freera Apply für Ihren Computer und geben Sie Ihren Lizenzschlüssel ein. Die Anleitung führt Sie durch die Installation.': ['Download Freera Apply for your computer and enter your licence key. The guide walks you through the installation.', 'Freera Apply’ı bilgisayarınıza indirin ve lisans anahtarınızı girin. Kılavuz kurulumda size yol gösterir.', 'Freera Apply-ı kompüterinizə yükləyin və lisenziya açarınızı daxil edin. Təlimat sizi quraşdırmadan keçirəcək.', 'Скачайте Freera Apply на компьютер и введите ключ. Инструкция проведёт через установку.'],
'Für Mac': ['For Mac', 'Mac için', 'Mac üçün', 'Для Mac'],
'Für Windows': ['For Windows', 'Windows için', 'Windows üçün', 'Для Windows'],
'Häufige Fragen': ['Frequently asked questions', 'Sık sorulan sorular', 'Tez-tez verilən suallar', 'Частые вопросы'],
'Noch Fragen? Schreiben Sie uns:': ['More questions? Write to us:', 'Başka sorunuz mu var? Bize yazın:', 'Başqa sualınız var? Bizə yazın:', 'Остались вопросы? Напишите нам:'],
'Wird etwas ohne meine Zustimmung verschickt?': ['Is anything sent without my consent?', 'Onayım olmadan bir şey gönderilir mi?', 'Razılığım olmadan nə isə göndərilir?', 'Отправляется ли что-то без моего согласия?'],
'Nein. Jede Bewerbung braucht Ihre Freigabe. Sie können jeden Entwurf vorher ändern oder ablehnen.': ['No. Every application needs your approval. You can edit or reject every draft first.', 'Hayır. Her başvuru onayınızı gerektirir. Her taslağı önceden değiştirebilir veya reddedebilirsiniz.', 'Xeyr. Hər müraciət sizin təsdiqinizi tələb edir. Hər layihəni əvvəlcədən dəyişə və ya rədd edə bilərsiniz.', 'Нет. Каждый отклик требует вашего одобрения. Любой черновик можно заранее изменить или отклонить.'],
'Brauchen Sie meine Passwörter?': ['Do you need my passwords?', 'Şifrelerime ihtiyacınız var mı?', 'Şifrələrim sizə lazımdır?', 'Нужны ли вам мои пароли?'],
'Nein. Wenn ein Portal eine Anmeldung verlangt, melden Sie sich im Programmfenster selbst an. Wir sehen und speichern keine Passwörter.': ['No. If a portal requires a login, you sign in yourself in the app window. We never see or store passwords.', 'Hayır. Bir portal giriş isterse program penceresinde kendiniz giriş yaparsınız. Şifreleri görmeyiz ve saklamayız.', 'Xeyr. Portal giriş tələb etsə, proqram pəncərəsində özünüz daxil olursunuz. Şifrələri görmürük və saxlamırıq.', 'Нет. Если портал требует вход, вы входите сами в окне программы. Мы не видим и не храним пароли.'],
'Sind Sie eine Arbeitsvermittlung?': ['Are you a recruitment agency?', 'Bir iş bulma ajansı mısınız?', 'Siz iş agentliyisiniz?', 'Вы кадровое агентство?'],
'Nein. Freera Apply ist eine Software auf Ihrem Rechner. Sie bewerben sich selbst, wir sprechen nicht mit Arbeitgebern und erhalten von ihnen kein Geld.': ['No. Freera Apply is software on your computer. You apply yourself; we do not talk to employers and receive no money from them.', 'Hayır. Freera Apply bilgisayarınızdaki bir yazılımdır. Başvuruyu siz yaparsınız; işverenlerle konuşmayız ve onlardan para almayız.', 'Xeyr. Freera Apply kompüterinizdəki proqramdır. Müraciəti özünüz edirsiniz; işəgötürənlərlə danışmırıq və onlardan pul almırıq.', 'Нет. Freera Apply – программа на вашем компьютере. Вы откликаетесь сами; мы не общаемся с работодателями и не получаем от них денег.'],
'Wo liegen meine Daten?': ['Where is my data?', 'Verilerim nerede?', 'Məlumatlarım haradadır?', 'Где хранятся мои данные?'],
'Auf Ihrem Rechner, verschlüsselt. Für das Anschreiben geht nur Ihr berufliches Profil ohne Name, Adresse, Telefon und E-Mail an die KI, und es wird nicht gespeichert.': ['On your computer, encrypted. For the cover letter only your professional profile – without name, address, phone and email – goes to the AI, and it is not stored.', 'Bilgisayarınızda, şifreli. Ön yazı için yapay zekâya yalnızca ad, adres, telefon ve e-posta olmadan mesleki profiliniz gider ve saklanmaz.', 'Kompüterinizdə, şifrəli. Məktub üçün süni intellektə yalnız ad, ünvan, telefon və e-poçt olmadan peşəkar profiliniz gedir və saxlanmır.', 'На вашем компьютере, в зашифрованном виде. Для письма в ИИ уходит только профессиональный профиль без имени, адреса, телефона и e-mail, и он не сохраняется.'],
'Läuft das Programm auch auf dem Handy?': ['Does the app run on a phone?', 'Program telefonda da çalışır mı?', 'Proqram telefonda da işləyir?', 'Работает ли программа на телефоне?'],
'Freera Apply läuft auf Mac und Windows. Kaufen können Sie auch am Handy – den Download-Link schicken wir Ihnen per E-Mail.': ['Freera Apply runs on Mac and Windows. You can buy on your phone too – we will email you the download link.', 'Freera Apply Mac ve Windows’ta çalışır. Telefondan da satın alabilirsiniz – indirme bağlantısını e-postayla göndeririz.', 'Freera Apply Mac və Windows-da işləyir. Telefondan da ala bilərsiniz – yükləmə linkini e-poçtla göndəririk.', 'Freera Apply работает на Mac и Windows. Купить можно и с телефона – ссылку пришлём по e-mail.'],
'Kann ich mich auch aus dem Ausland bewerben?': ['Can I apply from abroad?', 'Yurt dışından da başvurabilir miyim?', 'Xaricdən də müraciət edə bilərəm?', 'Можно ли откликаться из-за границы?'],
'Ja. Freera Apply sucht Stellen in Deutschland, Sie können es aber von jedem Land aus nutzen. Oberfläche und KI-Assistent sprechen Ihre Sprache, die Anschreiben schreibt das Programm auf Deutsch oder Englisch – je nach Stelle.': ['Yes. Freera Apply looks for jobs in Germany, but you can use it from any country. The interface and AI assistant speak your language; the app writes cover letters in German or English, depending on the job.', 'Evet. Freera Apply Almanya’daki ilanları arar, ama onu her ülkeden kullanabilirsiniz. Arayüz ve yapay zekâ asistanı sizin dilinizi konuşur; ön yazıları ilana göre Almanca veya İngilizce yazar.', 'Bəli. Freera Apply Almaniyadakı vakansiyaları axtarır, amma onu istənilən ölkədən istifadə edə bilərsiniz. İnterfeys və süni intellekt köməkçisi sizin dilinizdə danışır; məktubları vakansiyaya görə alman və ya ingilis dilində yazır.', 'Да. Freera Apply ищет вакансии в Германии, но пользоваться им можно из любой страны. Интерфейс и ИИ-ассистент говорят на вашем языке, а письма программа пишет на немецком или английском – в зависимости от вакансии.'],
'Wie kann ich kündigen?': ['How do I cancel?', 'Nasıl iptal ederim?', 'Necə ləğv edə bilərəm?', 'Как расторгнуть договор?'],
'Mit 2 Wochen Frist zum Ende des Abrechnungsmonats – im Programm unter Einstellungen oder über „Verträge hier kündigen“ unten auf dieser Seite.': ['With 2 weeks’ notice to the end of the billing month – in the app under Settings or via “Verträge hier kündigen” at the bottom of this page.', 'Fatura ayının sonuna 2 hafta kala – programda Ayarlar bölümünden veya bu sayfanın altındaki „Verträge hier kündigen“ düğmesiyle.', 'Hesab ayının sonuna 2 həftə qalmış – proqramda Parametrlər bölməsində və ya bu səhifənin aşağısındakı „Verträge hier kündigen“ düyməsi ilə.', 'За 2 недели до конца расчётного месяца – в программе в разделе «Настройки» или кнопкой «Verträge hier kündigen» внизу этой страницы.'],
'Freera Apply ist ein Angebot der Freera UG (haftungsbeschränkt), Mülheim an der Ruhr. Keine Arbeitsvermittlung.': ['Freera Apply is offered by Freera UG (haftungsbeschränkt), Mülheim an der Ruhr, Germany. Not a recruitment agency.', 'Freera Apply, Freera UG (haftungsbeschränkt), Mülheim an der Ruhr, Almanya’nın bir hizmetidir. İş bulma ajansı değildir.', 'Freera Apply – Freera UG (haftungsbeschränkt), Mülheim an der Ruhr, Almaniya şirkətinin xidmətidir. İş agentliyi deyil.', 'Freera Apply – продукт Freera UG (haftungsbeschränkt), Мюльхайм-на-Руре, Германия. Не кадровое агентство.'],
'Impressum': ['Legal notice', 'Künye', 'Hüquqi məlumat', 'Выходные данные'],
'Datenschutz': ['Privacy', 'Gizlilik', 'Məxfilik', 'Конфиденциальность'],
// Download-Seite
'← Freera Apply': ['← Freera Apply', '← Freera Apply', '← Freera Apply', '← Freera Apply'],
'Version 0.4 · Ihre Daten bleiben auf Ihrem Computer. Zum Starten brauchen Sie einen Lizenzschlüssel aus Ihrem Abo.': ['Version 0.4 · Your data stays on your computer. To start you need a licence key from your subscription.', 'Sürüm 0.4 · Verileriniz bilgisayarınızda kalır. Başlamak için aboneliğinizden bir lisans anahtarı gerekir.', 'Versiya 0.4 · Məlumatlarınız kompüterinizdə qalır. Başlamaq üçün abunəliyinizdən lisenziya açarı lazımdır.', 'Версия 0.4 · Данные остаются на вашем компьютере. Для запуска нужен лицензионный ключ из подписки.'],
'Mac (Apple-Chip M1–M5)': ['Mac (Apple chip M1–M5)', 'Mac (Apple çip M1–M5)', 'Mac (Apple çip M1–M5)', 'Mac (чип Apple M1–M5)'],
'macOS 12 oder neuer': ['macOS 12 or later', 'macOS 12 veya üstü', 'macOS 12 və ya daha yeni', 'macOS 12 или новее'],
'Mac (Intel-Prozessor)': ['Mac (Intel processor)', 'Mac (Intel işlemci)', 'Mac (Intel prosessor)', 'Mac (процессор Intel)'],
'ältere Macs bis 2020': ['older Macs up to 2020', '2020’ye kadar eski Mac’ler', '2020-ci ilə qədər köhnə Mac-lər', 'старые Mac до 2020 года'],
'64 Bit': ['64-bit', '64 bit', '64 bit', '64 бит'],
'Welcher Mac? Apple-Menü (oben links) → „Über diesen Mac“: Steht dort „Chip Apple M…“, nehmen Sie den ersten Button, steht dort „Prozessor Intel“, den zweiten.': ['Which Mac? Apple menu (top left) → “About This Mac”: if it says “Chip Apple M…”, use the first button; if it says “Processor Intel”, the second.', 'Hangi Mac? Apple menüsü (sol üst) → “Bu Mac Hakkında”: “Çip Apple M…” yazıyorsa ilk düğmeyi, “İşlemci Intel” yazıyorsa ikincisini seçin.', 'Hansı Mac? Apple menyusu (yuxarı solda) → “Bu Mac haqqında”: “Chip Apple M…” yazılıbsa birinci düyməni, “Prosessor Intel” yazılıbsa ikincini seçin.', 'Какой Mac? Меню Apple (слева вверху) → «Об этом Mac»: если там «Чип Apple M…» – первая кнопка, если «Процессор Intel» – вторая.'],
'Installation auf dem Mac': ['Installing on a Mac', 'Mac’e kurulum', 'Mac-də quraşdırma', 'Установка на Mac'],
'Öffnen Sie die heruntergeladene Datei <b>Freera-Apply-mac-….dmg</b> und ziehen Sie „Freera Apply“ in den Ordner „Programme“.': ['Open the downloaded file <b>Freera-Apply-mac-….dmg</b> and drag “Freera Apply” into the “Applications” folder.', 'İndirilen <b>Freera-Apply-mac-….dmg</b> dosyasını açın ve “Freera Apply”ı “Uygulamalar” klasörüne sürükleyin.', 'Yüklənmiş <b>Freera-Apply-mac-….dmg</b> faylını açın və “Freera Apply”-ı “Proqramlar” (Applications) qovluğuna sürükləyin.', 'Откройте скачанный файл <b>Freera-Apply-mac-….dmg</b> и перетащите «Freera Apply» в папку «Программы».'],
'Öffnen Sie Freera Apply aus dem Ordner „Programme“. Beim ersten Start meldet macOS, dass der Entwickler nicht überprüft werden konnte. Klicken Sie auf „Fertig“ bzw. „OK“.': ['Open Freera Apply from the “Applications” folder. On the first start macOS says the developer could not be verified. Click “Done” or “OK”.', 'Freera Apply’ı “Uygulamalar” klasöründen açın. İlk açılışta macOS geliştiricinin doğrulanamadığını söyler. “Bitti” veya “Tamam”a tıklayın.', 'Freera Apply-ı “Proqramlar” qovluğundan açın. İlk açılışda macOS developerin yoxlanıla bilmədiyini bildirir. “Done” və ya “OK” düyməsini basın.', 'Откройте Freera Apply из папки «Программы». При первом запуске macOS сообщит, что разработчика не удалось проверить. Нажмите «Готово» или «OK».'],
'Öffnen Sie <b>Systemeinstellungen → Datenschutz &amp; Sicherheit</b>, scrollen Sie nach unten und klicken Sie bei „Freera Apply“ auf <b>„Trotzdem öffnen“</b>. Bestätigen Sie mit Ihrem Mac-Passwort. Danach startet das Programm normal.': ['Open <b>System Settings → Privacy &amp; Security</b>, scroll down and click <b>“Open Anyway”</b> next to “Freera Apply”. Confirm with your Mac password. After that the app starts normally.', '<b>Sistem Ayarları → Gizlilik ve Güvenlik</b> bölümünü açın, aşağı kaydırın ve “Freera Apply” yanında <b>“Yine de Aç”</b>a tıklayın. Mac şifrenizle onaylayın. Sonra program normal açılır.', '<b>System Settings → Privacy &amp; Security</b> bölməsini açın, aşağı sürüşdürün və “Freera Apply” yanında <b>“Open Anyway”</b> düyməsini basın. Mac şifrənizlə təsdiqləyin. Sonra proqram normal açılır.', 'Откройте <b>Системные настройки → Конфиденциальность и безопасность</b>, прокрутите вниз и нажмите <b>«Всё равно открыть»</b> рядом с «Freera Apply». Подтвердите паролем Mac. Дальше программа запускается как обычно.'],
'Installation unter Windows': ['Installing on Windows', 'Windows’a kurulum', 'Windows-da quraşdırma', 'Установка на Windows'],
'Starten Sie die heruntergeladene Datei <b>Freera-Apply-Windows-Setup.exe</b>.': ['Run the downloaded file <b>Freera-Apply-Windows-Setup.exe</b>.', 'İndirilen <b>Freera-Apply-Windows-Setup.exe</b> dosyasını çalıştırın.', 'Yüklənmiş <b>Freera-Apply-Windows-Setup.exe</b> faylını işə salın.', 'Запустите скачанный файл <b>Freera-Apply-Windows-Setup.exe</b>.'],
'Falls Windows „Der Computer wurde durch Windows geschützt“ anzeigt: Klicken Sie auf <b>„Weitere Informationen“</b> und dann auf <b>„Trotzdem ausführen“</b>.': ['If Windows shows “Windows protected your PC”: click <b>“More info”</b> and then <b>“Run anyway”</b>.', 'Windows “Windows bilgisayarınızı korudu” gösterirse: <b>“Ek bilgi”</b>ye, sonra <b>“Yine de çalıştır”</b>a tıklayın.', 'Windows “Windows protected your PC” göstərsə: <b>“More info”</b>, sonra <b>“Run anyway”</b> düyməsini basın.', 'Если Windows показывает «Система Windows защитила ваш компьютер»: нажмите <b>«Подробнее»</b>, затем <b>«Выполнить в любом случае»</b>.'],
'Folgen Sie dem Installationsassistenten. Freera Apply erscheint danach im Startmenü und auf dem Desktop.': ['Follow the installer. Freera Apply then appears in the Start menu and on the desktop.', 'Kurulum sihirbazını izleyin. Freera Apply ardından Başlat menüsünde ve masaüstünde görünür.', 'Quraşdırma köməkçisini izləyin. Sonra Freera Apply Start menyusunda və iş masasında görünəcək.', 'Следуйте мастеру установки. Затем Freera Apply появится в меню «Пуск» и на рабочем столе.'],
'Nach der Installation': ['After installation', 'Kurulumdan sonra', 'Quraşdırmadan sonra', 'После установки'],
'Fügen Sie Ihren Lizenzschlüssel unter „Lizenz“ ein. Sie finden ihn auf der Bestätigungsseite nach dem Kauf.': ['Paste your licence key under “Licence”. You find it on the confirmation page after purchase and in the confirmation email.', 'Lisans anahtarınızı “Lisans” bölümüne yapıştırın. Satın alma sonrası onay sayfasında ve onay e-postasında bulunur.', 'Lisenziya açarınızı “Lisenziya” bölməsinə yapışdırın. Onu alışdan sonra təsdiq səhifəsində və təsdiq e-poçtunda tapa bilərsiniz.', 'Вставьте ключ в разделе «Лицензия». Он есть на странице подтверждения после покупки и в письме-подтверждении.'],
'Neue Versionen zeigt das Programm beim Start automatisch an.': ['The app shows new versions automatically at start.', 'Program yeni sürümleri açılışta otomatik gösterir.', 'Proqram yeni versiyaları açılışda avtomatik göstərir.', 'Программа сама сообщает о новых версиях при запуске.'],
'Die Hinweise beim ersten Start erscheinen, weil das Programm (noch) nicht bei Apple bzw. Microsoft signiert ist. Fragen?': ['The warnings on first start appear because the app is not (yet) signed with Apple or Microsoft. Questions?', 'İlk açılıştaki uyarılar, programın (henüz) Apple veya Microsoft’ta imzalı olmamasından kaynaklanır. Sorunuz mu var?', 'İlk açılışdakı xəbərdarlıqlar proqramın (hələ) Apple və ya Microsoft-da imzalanmadığı üçün çıxır. Sualınız var?', 'Предупреждения при первом запуске появляются, потому что программа (пока) не подписана в Apple или Microsoft. Вопросы?'],
// Bestätigungsseite
'Vielen Dank! Ihr Abonnement ist aktiv.': ['Thank you! Your subscription is active.', 'Teşekkürler! Aboneliğiniz aktif.', 'Təşəkkürlər! Abunəliyiniz aktivdir.', 'Спасибо! Ваша подписка активна.'],
'Ihr Lizenzschlüssel wird erstellt …': ['Creating your licence key …', 'Lisans anahtarınız oluşturuluyor …', 'Lisenziya açarınız yaradılır …', 'Создаём ваш лицензионный ключ …'],
'Schlüssel kopieren': ['Copy key', 'Anahtarı kopyala', 'Açarı kopyala', 'Скопировать ключ'],
'Kopiert': ['Copied', 'Kopyalandı', 'Kopyalandı', 'Скопировано'],
'Ihr Lizenzschlüssel:': ['Your licence key:', 'Lisans anahtarınız:', 'Lisenziya açarınız:', 'Ваш лицензионный ключ:'],
'Paket: {p}. Ihr Lizenzschlüssel:': ['Plan: {p}. Your licence key:', 'Paket: {p}. Lisans anahtarınız:', 'Paket: {p}. Lisenziya açarınız:', 'Тариф: {p}. Ваш лицензионный ключ:'],
'Das dauert länger als üblich. Bitte schreiben Sie an contact@freeraconsulting.com, wir senden Ihnen den Schlüssel.': ['This is taking longer than usual. Please write to contact@freeraconsulting.com and we will send you the key.', 'Bu her zamankinden uzun sürüyor. Lütfen contact@freeraconsulting.com adresine yazın, anahtarı size gönderelim.', 'Bu adi haldan uzun çəkir. Zəhmət olmasa contact@freeraconsulting.com ünvanına yazın, açarı sizə göndərək.', 'Это занимает больше времени, чем обычно. Напишите на contact@freeraconsulting.com – мы пришлём ключ.'],
'Laden Sie Freera Apply für Mac oder Windows herunter: <a href="download.html">Download und Installationsanleitung</a>.': ['Download Freera Apply for Mac or Windows: <a href="download.html">download and installation guide</a>.', 'Freera Apply’ı Mac veya Windows için indirin: <a href="download.html">indirme ve kurulum kılavuzu</a>.', 'Freera Apply-ı Mac və ya Windows üçün yükləyin: <a href="download.html">yükləmə və quraşdırma təlimatı</a>.', 'Скачайте Freera Apply для Mac или Windows: <a href="download.html">скачивание и инструкция</a>.'],
'Öffnen Sie das Programm und fügen Sie den Schlüssel unter „Lizenz“ ein.': ['Open the app and paste the key under “Licence”.', 'Programı açın ve anahtarı “Lisans” bölümüne yapıştırın.', 'Proqramı açın və açarı “Lisenziya” bölməsinə yapışdırın.', 'Откройте программу и вставьте ключ в разделе «Лицензия».'],
'Bewahren Sie den Schlüssel auf. Ihr Abo verwalten oder kündigen können Sie im Programm unter „Lizenz → Abo verwalten / kündigen“.': ['Keep the key safe. You can manage or cancel your subscription in the app under “Licence → Manage / cancel subscription”.', 'Anahtarı saklayın. Aboneliğinizi programda “Lisans → Aboneliği yönet / iptal et” bölümünden yönetebilir veya iptal edebilirsiniz.', 'Açarı saxlayın. Abunəliyi proqramda “Lisenziya → Abunəliyi idarə et / ləğv et” bölməsindən idarə edə və ya ləğv edə bilərsiniz.', 'Сохраните ключ. Управлять подпиской или расторгнуть её можно в программе: «Лицензия → Управление / отмена подписки».'],
};

const norm = s => s.replace(/\s+/g, ' ').trim();
const builtIn = l => LANGS.some(x => x[0] === l);
const ok = l => builtIn(l) || MORE.some(x => x[0] === l);
function pick() {
  const q = new URLSearchParams(location.search).get('lang');
  if (q && ok(q)) return q;
  try { const s = localStorage.getItem('fa-lang'); if (s && ok(s)) return s; } catch (e) {}
  for (const l of navigator.languages || [navigator.language || 'de']) {
    const full = String(l).toLowerCase().split('-')[0], p = ALIAS[full] || full;
    if (ok(p)) return p;
  }
  return 'en';
}
let lang = pick();
const listeners = [];
let remote = null; // Übersetzung einer weiteren Sprache (deutscher Text -> Übersetzung)
function t(s, v) {
  let r = s;
  if (lang !== 'de') {
    const k = norm(s), row = T[k];
    if (builtIn(lang)) { if (row) r = row[COL[lang]]; }
    else if (remote && remote[k]) r = remote[k];
    else if (row) r = row[COL.en];
  }
  if (v) for (const k in v) r = r.split('{' + k + '}').join(v[k]);
  return r;
}
const ATTRS = ['placeholder', 'alt', 'aria-label'];
function apply() {
  document.documentElement.lang = lang; document.documentElement.dir = RTL.includes(lang) ? 'rtl' : 'ltr';
  const titleEl = document.querySelector('title');
  if (titleEl) { titleEl.dataset.de ??= titleEl.textContent; document.title = t(titleEl.dataset.de); }
  for (const el of document.querySelectorAll('[data-t]')) { el.dataset.de ??= norm(el.innerHTML); el.innerHTML = t(el.dataset.de); }
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest('script,style,[data-t],[data-no-t]') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT });
  for (let n; (n = w.nextNode());) {
    if (n.__de === undefined) { if (!norm(n.nodeValue) || !T[norm(n.nodeValue)]) continue; n.__de = n.nodeValue; }
    const m = n.__de.match(/^(\s*)([\s\S]*?)(\s*)$/);
    n.nodeValue = m[1] + t(m[2]) + m[3];
  }
  for (const el of document.querySelectorAll(ATTRS.map(a => `[${a}]:not(meta)`).join(','))) {
    for (const a of ATTRS) if (el.hasAttribute(a)) { const k = 'de_' + a.replace('-', '_'); el.dataset[k] ??= el.getAttribute(a); el.setAttribute(a, t(el.dataset[k])); }
  }
  const sel = document.getElementById('langSel'); if (sel) { sel.value = lang; sel.setAttribute('aria-label', 'Sprache / Language'); }
  listeners.forEach(f => f());
}
async function loadRemote(l) {
  remote = null;
  try { const c = JSON.parse(localStorage.getItem('fa-i18n-' + l) || 'null'); if (c && c.map) remote = c.map; } catch (e) {}
  apply();
  try {
    const r = await fetch(API + '/v1/site-lang?l=' + l);
    if (!r.ok || lang !== l) return;
    const j = await r.json(); remote = j.map || {};
    try { localStorage.setItem('fa-i18n-' + l, JSON.stringify({ at: Date.now(), map: remote })); } catch (e) {}
    apply();
  } catch (e) { /* bleibt Englisch */ }
}
function set(l) { if (!ok(l)) return; lang = l; try { localStorage.setItem('fa-lang', l); } catch (e) {} if (builtIn(l)) { remote = null; apply(); } else loadRemote(l); }
function picker() {
  const sel = document.createElement('select'); sel.id = 'langSel'; sel.setAttribute('aria-label', 'Sprache / Language');
  sel.setAttribute('data-no-t', ''); sel.className = 'langsel';
  // Oben nur Deutsch und Englisch, alle anderen Sprachen darunter (alphabetisch)
  for (const [v, l] of LANGS.slice(0, 2)) { const o = document.createElement('option'); o.value = v; o.textContent = l; sel.append(o); }
  const g = document.createElement('optgroup'); g.label = '────────';
  for (const [v, l] of [...LANGS.slice(2), ...MORE].sort((a, b) => a[1].localeCompare(b[1]))) { const o = document.createElement('option'); o.value = v; o.textContent = l; g.append(o); }
  sel.append(g);
  sel.value = lang; sel.onchange = () => set(sel.value);
  return sel;
}
window.siteI18n = { keys: () => Object.keys(T), pairs: () => Object.entries(T).map(([k, v]) => [k, v[0]]), t, set, picker, onChange: f => listeners.push(f), get lang() { return lang; } };
document.addEventListener('DOMContentLoaded', () => {
  const slot = document.getElementById('langSlot'); if (slot) slot.append(picker());
  if (builtIn(lang)) apply(); else loadRemote(lang);
});
})();
