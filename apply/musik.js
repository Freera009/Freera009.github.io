'use strict';
// Musik auf der Startseite: Player mit Titelliste. Jeder Besuch beginnt mit dem nächsten Stück, Start erst nach dem ersten Klick (Browser erlauben Ton nicht früher).
// Wer stoppt, hört beim nächsten Besuch nichts mehr, bis er selbst wieder startet. Die MP3 liegen nur im Website-Repository unter apply/musik/.
(() => {
  const K = 'Kevin MacLeod', BY = 'CC BY 4.0', L4 = 'https://creativecommons.org/licenses/by/4.0/';
  // Datei | Titel | Genre (Buchstabe siehe KIND, zugleich Name der Szene in apply/musik/szene/) | Sekunden | Lautstärkeverlauf für die Welle (80 Werte, 0–z)
  const T = `backbay-lounge|Backbay Lounge|j|180|8icwgqegnmnqidi89qe44q8luqdazehpq8iatkvgtjmefiw9hoypcor7xrkguhjilanci7ijigujif33
cuencos-tibetanos|Cuencos tibetanos|m|180|ag5goiedcqhcade9hcb755pjdcddpmfbcchd86ztmgbcanicba8c9754lwnicdblebaa9975vnfchrd5
lobby-time|Lobby Time|b|180|cqhpcsnipcggpaceii4bflkhozhnepdolhjkfijkjutomnnmkpiggdde5fmdaffeluj8ajnjkapqlka3
gymnopedie-no-1|Gymnopedie No. 1|p|180|8fibzjsgjklioiickb76b8ikigfivfadhd9hj7p87978alfhenjnhaab4sf7a8gtnh8rphi6kgbmjb63
late-night-radio|Late Night Radio|w|180|gwunuumspmrqrvtovunsplsswusnvtmungvplvrmxtmtohwxnyukzsksmiwqnxqoyoqulkup4aaa8833
eternity|Eternity|f|175|3etltocvnfbwgmnglhrfljha4rflnqstbpncomhjoirmmjloppjlzlhuohmhlk7xhihfhljlhaql9k33
bossa-antigua|Bossa Antigua|l|180|djgrjcljisnfijngl9hkzyogdetcoebamxgfjejl6bkgewfefihdjbcceuheojehw4ghfvqeeeicat53
carpe-diem|Carpe Diem|u|180|94a4iosrqosrspwwvvytunuwtumqsorntrpnvrrpzutorvwumnqosonpppqpulorqshprmplspnmtre3
night-in-venice|Night in Venice|j|180|gupnsylggcsnrqo9rxptvqlrqoaioo4enyoorvpxq7mrwhqofurknskdpntknzptywvmwaiapqiputd3
himalayan-atmosphere|Himalayan Atmosphere|m|180|9ubrkukh8kbqjseibkegiamck7k6k8k4l7l5lbkijplyok4kcobl6l9mamdildpcndqbn6mcrbn9nci3
study-and-relax|Study And Relax|b|180|aqjjhknmljjnrtthkumlohoniinjbkroh4klquojkslslhpprmoljpmmldggjlililk9chfmrorhdzd3
gymnopedie-no-2|Gymnopedie No. 2|p|159|a6bbac9dd97aab9bhjlipgzhimi8abafkllnnpcdkd87a99ieb78jfa74dmsnwmmm88c887a779c6333
nouvelle-noel|Nouvelle Noel|w|175|3348hflibbmsrowtnnixruvbhebcbjmlmtjeosonwwitprmusllsmicfkegacielrsxomhoovzpdfg33
digital-lemonade|Digital Lemonade|f|175|ikmoeekhnlkfoorjniimkykopjdooprkmmsltmkijslz7ka5ge4jf8jigimjfinqjswmkqjlqppjnea3
bossabossa|BossaBossa|l|167|bkmfsqhjndtdhoqloahozmqjsrpgocnmjgp4dfnenpjqmipcmkpkiblkqkkmnfroijukglibcccelh33
newer-wave|Newer Wave|u|175|3rlljomnjrqqopqpolddbheebwuyytwxu964fmlngnmmltrsnsrqqxwyzuuxuwxwyxvwwmedcffec333
cool-vibes|Cool Vibes|j|180|6gopcmfhikkel59ji88ilmbpfgcjkhiihj7crrenmqseclufsfjvg8dgpejh9edb47zdjmdpbaf8bg43
that-zen-moment|That Zen Moment|m|180|flagqskaeewznfdgpjcskjpe57fglgfamiia7kkg8ckohkgfidbghisv6fipgd7bbbib47ch8ahjcc43
on-hold-for-you|On Hold for You|b|180|9igcefe97gfbkohb8fbausgeiylafd47ej9fmqdgg5aba8fb77kbcbfegwtgprggefb9ncacchlrvg53
prelude-in-c-bwv-846|Prelude in C (BWV 846)|p|179|gklepjfegabdajmhkifzkhoolgeliljgi69bpdlimdbc9jssed94bb7njrsisehqgkrhhrobgk8i3333
mining-by-moonlight|Mining by Moonlight|w|140|jqspsjsjhqkkhfmnkqmommopohji4m6qmhrmlhiraflklhe6cbetgzppqjlnngfihjipkhrihpjqje33
tranquility|Tranquility|f|138|4445767978eigehlmmmkihgjfdhccorttommhfeflqqnnmqxzroljihfhknprmqfbf9cfffiehgdjhb7
cuban-sandwich|Cuban Sandwich|l|175|tqtpultqxtptrtrwlsqvtqrrsotlsqwsprtsrumurzsqlsonnimnsimjrnlmkh6fj677574nrusrspi3
cipher|Cipher|u|180|355565kfelkpjistvmjnvyllltstoioxonmnrnogtrlklhn9555555564jhlxrlhkwnopozrtostpqh3
vibing-over-venus|Vibing Over Venus|j|180|3krfokjmcsemgdoeo7snnwgnoqdufkkglhlfoigodo7mzsovnjpbqfhgij4hcieirkobnpogepkp5l33
water-lily|Water Lily|m|144|4fdeffeefeghhecefffdacdnuyqhhjfcegebiddcbaiqzkgccdjiegccacccbbbaa887665444444444
deuces|Deuces|b|180|cghfcovwsfhlmvmkofhertnplwghpkrzivsr9ehdeovwviennuhljdhiotnolqkejotxevpu48jcim83
cello-suite-1-in-g-prelude|Cello Suite #1 in G - Prelude|p|129|kjihoqoqllqupunipglljmkhjssiihntniwzrqpxmfhemnlppjqknqotnmsqqmmnurnohknukle43333
adeste-fideles-waltz|Adeste Fideles Waltz|w|140|388pegnodcaldaaoqrgkhzpsinkqmqoxjqjrjupqllmglsqnixuovurlb8qdhnneccld9apmia483333
airship-serenity|Airship Serenity|f|175|nstpvqnsrpvrqwurxsrwsswtnnkmiekllhf8llekjcll9llgvvpzunwvpyvotsrwqrutvssb66544433
modern-jazz-samba|Modern Jazz Samba|l|180|89bagpothlrnqrnjnmlprvooqrjpjrsoupwyqrmpsa6j48d7ihoqqmgqixtkprsmlyuqokznyunostc3
neon-laser-horizon|Neon Laser Horizon|u|179|mplutuwysxtnrtptmzwsxpsssrrusllkloqqrstvwovrutuuxourtsnlmjlmjqpqrptnhsre45443333
airport-lounge|Airport Lounge|j|180|7rcppjhhnbkspjfhiovfcr8gofkp4bthj8snijcqkl9kzlhocnijigtenveqjdmjkeioilwhrhksko73
frozen-star|Frozen Star|m|180|bobg98njmbjlgjgsmah9ulgdazlqkhveifrh68aeebkagbbkdhfafcnhadgbeca96c45a9ge8c7infc3
hep-cats|Hep Cats|b|180|ja8aj9caaxhe9jjcgdjeb8ajebaapec8kqbeckbe9azegbfngeajkb4bhfca9ubf9djcd9gh98blec33
canon-in-d-for-two-harps|Canon in D for Two Harps|p|180|bb7aab567a6746798779bca99bb9djhfbkliglilhgaishelkb9epdnnpuljfgefgdnggnkzspihlkd6
oh-holy-night|Oh Holy Night|w|139|577a9b6aab865469cbgaddhcd999deffabddbreznjwgicbcce8bldafb8dcdosljfa986ajgkxgqpj8
perspectives|Perspectives|f|140|3dikpqiehqilvrtjnmc4hls6gmnspimgtnqzqtmrqb7npu7cklvkgfjpfpyqsmrpecnoo7fikvjfef73
no-frills-salsa|No Frills Salsa|l|167|cfefbebc4a9d59c8al4nsruqpg79cdgbaxzysccfchbdjhflrpjnynmvolhjwybbhflrppluxkovses3
how-it-begins|How it Begins|u|180|3hlikjfsnqttppfjpitittntuqsnzntmtpkogjcki4f88ifn9hnwnhlvtvjqpvmupumj9mfgoklllv33
jazz-brunch|Jazz Brunch|j|180|glmophiintnvwniornjmimijnloospoipkpdejhhfghokrrnkrooilnpgjrmylrtojpkf47bea77aj33
ripples|Ripples|m|180|bondrpk7qgvmokalollend4ikeiik5mkoqnhffnppqmliejjkliplhlkmecfiozqpdypmtlqeinlfhb7
george-street-shuffle|George Street Shuffle|b|180|98fnlcmfokfqdcubtmqt9shiitbzshn7ijh4jgfkxyhskmdlesnsvhmgodkekkusqgtinkkrurefcc33
thinking-of-you|Thinking of You|p|110|sigkqkdherlkclgfkhkib9nkd9mhbdrofawtpdzymptgkmpgeftpigrrkdmjlkighjbbd9ic86544443
winter-chimes|Winter Chimes|w|158|9aaa97ffdfigyvrutqzulmpk98878rvxtuuinokkefhekrtlnsi898b7mvsrqsppnmnnptstqoc43333
infinite-perspective|Infinite Perspective|f|175|dcgb8a69ieakgblbb64ehcoqlnfgdjpjclfpopfgkjg7nspijfimtrltmtsonhmrrbplmhfmhnzpvu53
samba-isobel|Samba Isobel|l|180|8hic4a6ecmromenagtlc9feceh7fhli7i8dsmsmqlfelj9idi5dfegjrsrgodkzehej98iba6kie8a33
shiny-tech|Shiny Tech|u|180|544lllmmjmlijmmmmmonmmmnnnmmnnf976aaakjijjmollmnmlllnnmrwxxvyy756776jjgkihhg7jd4
apero-hour|Apero Hour|j|180|6dbopejnztinnvqpugih9iggjjojcfddgijfuvtsmtmivmoorcpncri4hliqxjkmgpifqmlxpksprvb3
ethereal-relaxation|Ethereal Relaxation|m|180|9oihe6khk6coh679eg9hif67mbrll58bxplm68hwne79599cdhn64znlfbomk7659768ga8acjd7l493
crinoline-dreams|Crinoline Dreams|b|175|d8i5gl4klcglkb8jpfnjqmnjegajpviz8r6llipdq5ogc9j9cia6gmcpd95ioekfolpbjchgtkgu9o33
morning|Morning|p|153|jjkbljeeegnoiiiu9khjdngcizkoisglhhiinficsfkjkdmkeaxqsphsjmh8bh4j9b68jdmigesq3333
frost-waltz|Frost Waltz|w|135|467785a797987678769bac8cab9a7858997blgijdmcjiheebefgiprntpwtzkmiihlgda5455555433
chill-wave|Chill Wave|f|175|svsttxsuxuvrwuuruwyvtyuxuvxutuutupvvwuvwyuuxrvrtturus55566747bedcedde7qxtxxxwsm6
laid-back-guitars|Laid Back Guitars|l|180|ngfp8gbb7hkdqe8feggciikjighg4abeaewfmlkeaschheffijciagcjkfqikmfkfzornjrgcfehbjc3
life-of-riley|Life of Riley|u|175|fkgjnkojznmlkklunjihgoiqhxb78979id47a9i9n5mab6a68icgkpjrjuoqtkpfqkvlqejfmkonkt43
smooth-lovin|Smooth Lovin|j|180|6kjkkpgnwikjnhjkhenhkhpcomhplgqnnmgmqsrnjqrmnrgruvamxtjomnohchihzpsoiljkl4uyqgb3
meditation-impromptu-01|Meditation Impromptu 01|m|180|kafabd5iigv4gp6ej9ekihupg6ya7ogkl5fuapj7cf7ehdecmdnhcnndgke9fadme9labf9bwfas9ic3
zazie|Zazie|b|175|twusfuuvpixywvwuvswtswsttvvutnqst7rtxs4swusxwxxxttvvogwwsmnwzwvtvvtvuuuutttxvpf3
reminiscing|Reminiscing|p|137|dbf6cfeb6kbq8hfc6qvlhaamog899nethfshkdabnip8olrhypkndlgjhi754digl7qdlfyhxlqjif84
in-your-arms|In Your Arms|w|169|37anj5ibe97amr6fja948fm9ajbe68aui6kcc5c7db7dah7bbgc7eedk7afrh9ncf78czq6mgac74353
inner-light|Inner Light|f|140|hsvunvpnjslvhwij9rewcmghpolshulcpkupjqm9mfqlgjj4ogzgqql7jab8h6f5rjlcogiqsqrgtf33
verano-sensual|Verano Sensual|l|140|c5hdgf9hc5rljqrqepmjwdah97paa8bniujlqqmifvrb9b4k88cagjrkdwqmejmz88f9mc7e99nlik33
inspired|Inspired|u|175|pilm6cginkhaahmdjkhe6clgjk9ggomkmf4fpzyvqlcvwwvsholrjlj89dboljg4climjdbagpjth633
ultralounge|Ultralounge|j|180|37mjg4fhzfmqrgilpffonjemkldikndgjneejkhdhgsjinldfiqgdlijcjmpdgnnbhlngbjjkcjkm333
river-fire|River Fire|m|180|3egffha9glfgghbagms79gqkcpqgapknerigdpdla7778567bgrd9ol4pokievd6qttdcznbehja6md3
sidewalk-shade-slower|Sidewalk Shade - slower|b|180|molklqvpfdobjfldgnsoblln4hftbfkpzppmwrmrnpdrqwqjjsibikhgkusjjmmxqlkvrmrpocqptp33
eternal-hope|Eternal Hope|p|137|8ababaaaaabbba999aab8974ccccd9ahcaa99ec9edcc9b77dvnnnflrhnkrzwuntyntshqrsphqple6
winter-reflections|Winter Reflections|w|138|3754iruxwytttsooijmjkompqikomnmkoompsqniffeeigehghlhhljjjikkiikhjlmrzq5675454333
deliberate-thought|Deliberate Thought|f|137|667867b69ca9dda7afdjvzfeg9edb8eadcgdcefhdeedgfgfa78886b48ac99dc9abghimthda9aba33
beachfront-celebration|Beachfront Celebration|l|140|yyxwszxvuxvwysyyuuc594fxxxxtyvwrwwvvswwuu9897guuttwxxytwxvvuwvvqxvvvtwxuswwuwma3
montauk-point|Montauk Point|u|140|ch8fdfa89gmjmljohcksgnhmrhlhglfsmljgqlmhingpk6rzssrottnohmgiljd48pwpqqqqnfxvyq83
dream-culture|Dream Culture|m|180|dghbcdc9aqpuoqnmumkoxsqknsnsvwutwn4rqxprsqpmkmvprmorkdaadbaoutttui65puyzvvvvsun7
opportunity-walks|Opportunity Walks|b|162|334ejcbkcdjbghckkorjhgfghkamlojjjlpllkpdormmiwmnpqziejgek9gcdelemmpqnlsfcflfkod3
evening|Evening|p|180|bfeceghhgb4entzvoqrqpjlhkolpgirktonnjmginoprfhoptrookokihcjtltjcrops6plnhfijrre3
what-child-is-this|What Child is This|w|137|66557666a554475576ecccfhciljnfgdjwfa76hhfiknmed5ptkgefjhbbmpvghrnpktzyoklnckh643
beauty-flow|Beauty Flow|f|140|tieo9ufegawhlthrsfrkzngqdnmbj5qm4tkprbqnqm7pmjqedelqcjmhpbktluejodsfdfbxljshnj33
arroz-con-pollo|Arroz Con Pollo|l|162|tmoomuprusmsoohlkkwtruovossryrlrn6dd6hm4jfmmrutpjonyoqonkpmmtlsnvqkbce8abea53333
motivator|Motivator|u|180|ce4dcikoltmikkjovgrqna9cbfrhhvqphgjekzgjjkljujhgbic9fidqdenmrtmmppqkcihc7dekin33
enchanted-journey|Enchanted Journey|m|180|8jrjfetznie6gncoahkpugquc9ejss8gqfe5geifbjnlnrmlhbbc6bgldkqhd4bjilmpkadca7c4bc44
space-jazz|Space Jazz|b|180|h9mee48hneihjmroppnosontpozstgdink8fjfrkhkrortmngiojkmjkoq8becl7afdbgg9jijkkgl33
valse-gymnopedie|Valse Gymnopedie|p|180|7hghdrlnnprspypihkigeg9gieleizfabkgaggbqb6b7acnedfunpqb7a4lf679fvkgbptfh7ikdnh53
angel-share|Angel Share|w|175|obpi4uekh5vmjtepm9sdoj8pbfp9nfipcsmgr9hfavnpnfsomsiyncnhlpiuheperkgykvsgqgjmesh3
pamgaea|Pamgaea|f|140|qusrstqvtqusttvutuurttpkdcddbddcdda89989999a874psqsstsrsspvxtzxtytswrnqwuswwqn33
notanico-merengue|Notanico Merengue|l|180|f9jnh9omhksjcpjmksohommfrielqumztmvv649cb6eqfsojkrb99697bnjqokfoqfqrkeqwrtytpwh3
soaring|Soaring|u|175|3898697alfgkzd74aaf6oedhibdbanoobndjbfhedaf7nvgfjggsqhjxenldbkcpbefdefabpmvrpf93
nightdreams|Nightdreams|m|180|9cbddabcbbcabcaglvitbqb9szpdiltwntmqfncf7b995b8lgpdsfllr998fhe4jfkflkg8e6gd5juf9
poppers-and-prosecco|Poppers and Prosecco|b|175|tufdblngdpnefkhedehwq4ztufhdljimoic8hyulikicqjdro6bgomjjccgjnbbcmffib8pgmdhil633
relaxing-piano-music|Relaxing Piano Music|p|180|334abbbbbbabbbbbbcbcbbbaadcbbedbcccbaccbbcdhglihfgggdbbcbbaabcdfgkhkijpihvzoge95
carefree|Carefree|u|175|hhgnbgk8lmhijfep6lkpkjcmhegkikmohwgovofpmmnlprplgjko9gpigjhhengznikkgjqfrw54f533
silver-flame|Silver Flame|m|180|g548f54ie54hb55ljggqhffuihfqfigmjgfnhedolhgrihhzighygjmvhhhsgiirhgjohgpqmkmrmkgc
local-forecast-slower|Local Forecast - Slower|b|140|urqtrrp664ajhkstvpntvrrtsrquztputsqnvvrpstqqxrorsvsqurqtkwrrtrpyrwrprsutrwpnsp53
clear-air|Clear Air|m|180|ci5dg5dgdhkemvncmfdcobkj9cagjf8db9ffigppcde9fnamg6tzeilcjfhgnnior7ad69ci8jg4b333
bass-vibes|Bass Vibes|b|137|rnpmgjhpkitc9qtsnvrtqphlgumgmhmokdmo4oolrsxqjqpogrpishmnholpehnpwuzmkuprclunt933
fresh-air|Fresh Air|m|180|infjicnlclncrnekvjdce94g9ikholpvtn7h6lh5c5986el8emgphekaghdi7mihofhazykvvgk7gg63
backed-vibes-clean|Backed Vibes (clean)|b|136|tnohnslgqpdrnqepoacy8uknsbprncsoqfnshkq6eyfxenrlgrqgqoscpqmfq4qqexenqnctnohnse73
reawakening|Reawakening|m|180|iik86hlubaigphtrn97k6ch4g7d6sfsit8n8ca6yltjcd6p9whhjh9aecczktefhnpnlh9ea7g9cc793
windswept|Windswept|m|180|hlqssnqmrrkpqpnlxgccfeg4rnltrmonxdiddeickmnnjsprvsvowrulsornyngeedkabzmktpmoqr63
water-droplets-on-the-river|Water Droplets on the River|m|104|cimrnmvppnsqvyqnhpmpqtpjmvqkunmkvmhowmigsnhmisuuqnijrjipmrsmlb6mmuyqkggc89844333
cherry-blossom|Cherry Blossom|m|129|7rjhjjrupljmopmjikyokrliwlkokqzohnqoyrinrpvngknrvpjkosskhjlck7eg4kjdkgbgfdf9ca33
truth-in-the-stones|Truth in the Stones|m|180|m8x6u6z5s7x5x8umqsjpprm8h6t4q5uep5w8tavjnkgrtmhegjglgpfodudrivblrrhxqgor6y4t5r33
living-voyage|Living Voyage|m|180|btxqmpttuvzsqypmvvqtqvnspmqvpmthd7c89f9a9d9ne854665fmnmnmnosvtrttluvurvrstwusse3
finding-movement|Finding Movement|m|116|3ggrkonivnjkhmcpmqkcikuzpqmtjimfkhjiithbqolnplpsuunkjb9ad4f89cxf7ihhlcljga6f3333`.split('\n').map(l => { const [file, title, mood, sec, wave] = l.split('|'); return { file, title, mood, sec: +sec, wave, by: K, site: 'https://incompetech.com', lic: BY, url: L4 }; });
  Object.assign(T.find(x => x.file === 'cuencos-tibetanos'), { by: 'Luis Alvaz', site: 'https://commons.wikimedia.org/wiki/File:Cuencos_tibetanos_al_ser_percutidos.wav', lic: 'CC BY-SA 4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0/' });
  Object.assign(T.find(x => x.file === 'himalayan-atmosphere'), { lic: 'CC BY 3.0', url: 'https://creativecommons.org/licenses/by/3.0/us/' });
  const box = document.getElementById('musik'); if (!box) return;
  const $ = s => box.querySelector(s), t = s => window.siteI18n ? siteI18n.t(s) : s, get = k => { try { return localStorage.getItem(k); } catch { return null; } }, put = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; }, time = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  const ICON = { play: 'M7 4.5v15l12.5-7.5z', pause: 'M6.5 4.5h4v15h-4zM13.5 4.5h4v15h-4z', next: 'M5 5v14l10-7zM16.5 5H19v14h-2.5z', prev: 'M19 5v14L9 12zM5 5h2.5v14H5z', loud: 'M4 9v6h4l5 4.5v-15L8 9z', mute: 'M4 9v6h4l5 4.5v-15L8 9z' };
  const LINE = { shuffle: 'M3 6h3.5c6 0 5 12 11 12H21M18 15l3 3-3 3M3 18h3.5c2 0 3.2-1.3 4.2-3M13.3 9c1-1.700 2.2-3 4.2-3H21M18 3l3 3-3 3', repeat: 'M4 11V9a3 3 0 0 1 3-3h12M16 3l3 3-3 3M20 13v2a3 3 0 0 1-3 3H5M8 21l-3-3 3-3', loud: 'M16 9a4.2 4.2 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11', mute: 'm16.5 9.5 5 5M21.5 9.5l-5 5' };
  const icon = k => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k] ? `<path d="${ICON[k]}"/>` : ''}${LINE[k] ? `<path class="l" d="${LINE[k]}"/>` : ''}</svg>`;

  const KIND = { j: 'Jazz Lounge', b: 'Jazz im Büro', w: 'Winterjazz', p: 'Klassik & Piano', f: 'Fokus', l: 'Bossa & Latin', u: 'Motivation', m: 'Meditation' };
  // Eigene Cover, aus dem Titel berechnet: Jazz und Rhythmus = Schallplatte und Tasten, Ruhe = Mond, Berge und Wasser
  const PAL = [['#0f3d44', '#ff7a45', '#ffd2b0'], ['#241b3a', '#ff8f6b', '#c9b6ff'], ['#0b2a30', '#3fb8a8', '#ffe1c4'], ['#3a1c22', '#ffb347', '#ffe8cf'], ['#12305a', '#ff9e7a', '#bfe3ff'], ['#1c3b2c', '#f2c14e', '#d8f3dc'], ['#3b2146', '#f277a0', '#ffdce8']];
  T.forEach((x, i) => {
    let h = 7; for (const c of x.file) h = (h * 31 + c.charCodeAt(0)) >>> 0; const r = (n, k) => (h >>> k) % n, [a, b, c] = PAL[(i * 3 + r(2, 5)) % PAL.length], g = [];
    if ('jblu'.includes(x.mood)) {
      const cx = 40 + r(120, 3), cy = 60 + r(70, 9); for (let k = 5; k > 0; k--) g.push(`<circle cx="${cx}" cy="${cy}" r="${k * 19}" fill="${k % 2 ? b : a}" stroke="${c}" stroke-opacity=".35"/>`); g.push(`<circle cx="${cx}" cy="${cy}" r="9" fill="${c}"/>`);
      const w = 14 + r(3, 12) * 4; for (let k = 0; k * w < 200; k++) g.push(`<rect x="${k * w}" y="${150 + ((h >>> (k % 20)) & 3) * 9}" width="${w - 3}" height="60" fill="${k % 3 ? c : b}"/>`);
    } else {
      g.push(`<circle cx="${50 + r(100, 4)}" cy="${56 + r(26, 8)}" r="${26 + r(16, 11)}" fill="${c}"/>`);
      for (let k = 0; k < 3; k++) { const y = 104 + k * 26, p = r(40, k * 4) - 20; g.push(`<path d="M-10 ${y + 20}Q${40 + p} ${y - 34 + k * 6} ${92 + p} ${y + 6}T210 ${y - 6}V210H-10z" fill="${k === 1 ? a : b}" fill-opacity="${[0.5, 0.75, 0.95][k]}"/>`); }
      for (let k = 0; k < 3; k++) g.push(`<path d="M${30 + k * 12} ${176 + k * 8}h${130 - k * 26}" stroke="${c}" stroke-opacity=".6" stroke-width="2"/>`);
    }
    x.cover = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="${a}"/>${g.join('')}</svg>`); x.color = b; x.dark = a;
  });

  const audio = new Audio(); audio.preload = 'none';
  let mood = '', fails = 0, fade = 0, vol = Math.min(1, Math.max(0, +(get('fa-musik-laut') ?? 0.25) || 0)), resume = false, jump = 0, shuffle = get('fa-musik-misch') === '1', repeat = get('fa-musik-wdh') === '1', trail = [];
  let at = ((+get('fa-musik-nr') || 0) % T.length + T.length) % T.length; put('fa-musik-nr', at + 1); // nächster Besuch, nächstes Stück

  // ---------- Aufbau ----------
  const key = (k, cls = '') => el('button', { type: 'button', className: cls, innerHTML: icon(k) }), keys = {};
  for (const [name, k, cls] of [['shuffle', 'shuffle', 'soft'], ['prev', 'prev', ''], ['play', 'play', 'big'], ['next', 'next', ''], ['repeat', 'repeat', 'soft']]) { const b = keys[name] = key(k, cls); b.dataset.m = name; $('.keys').append(b); }
  const seek = $('.seek input'), loud = $('.vol input'), mute = $('.vol button'), list = $('.tracks');
  T.forEach((x, i) => {
    const b = el('button', { type: 'button' }, el('i', {}, el('em', { textContent: i + 1 }), el('span', { innerHTML: icon('play') }), el('u', {}, el('s'), el('s'), el('s'))), el('img', { src: x.cover, alt: '', width: 46, height: 46 }), el('span', { className: 'name' }, el('b', { textContent: x.title }), el('small', { textContent: x.by })), el('small', { className: 'kind' }), el('small', { textContent: time(x.sec) }));
    b.dataset.track = i; x.row = el('li', {}, b); list.append(x.row);
  });
  // Kleiner Player, der beim Scrollen unten sichtbar bleibt
  const mini = el('div', { id: 'fa-musik', hidden: true }), mk = {}; mini.append(el('a', { href: '#musik' }, el('img', { alt: '', width: 42, height: 42 }), el('b')));
  for (const k of ['prev', 'play', 'next']) { mk[k] = key(k); mk[k].dataset.m = k; mini.append(mk[k]); } mini.append(el('u')); document.body.append(mini);
  let seen = false; const place = () => { mini.hidden = seen || !audio.src; };
  if (window.IntersectionObserver) new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; place(); }, { threshold: 0.35 }).observe($('.player'));

  // Landschaft hinter dem Player, passend zum Genre des laufenden Stücks. Video erst, wenn der Bereich in der Nähe ist; bei Datensparen oder wenig Bewegung nur das Standbild
  const calm = navigator.connection?.saveData || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches, layers = [...box.querySelectorAll('.scene video')]; let near = false, top = 0, shown = '';
  const film = v => { if (calm || !v.dataset.src) return; if (near && !document.hidden) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else if (!v.paused) v.pause(); };
  function scene() {
    if (!near) return layers.forEach(film); const k = T[at].mood;
    if (k !== shown) { shown = k; top ^= 1; const v = layers[top], old = layers[top ^ 1]; v.removeAttribute('src'); v.poster = `/apply/musik/szene/${k}.webp`; v.dataset.src = `/apply/musik/szene/${k}.mp4`; v.classList.add('show'); old.classList.remove('show'); setTimeout(() => { if (!old.classList.contains('show')) old.pause(); }, 1600); }
    film(layers[top]);
  }
  if (window.IntersectionObserver) new IntersectionObserver(e => { near = e[e.length - 1].isIntersecting; scene(); }, { rootMargin: '300px' }).observe(box);

  // ---------- Anzeige ----------
  function tick() {
    const x = T[at], now = audio.readyState ? audio.currentTime : jump, p = Math.min(100, now / x.sec * 100);
    box.style.setProperty('--p', p + '%'); mini.style.setProperty('--p', p + '%'); if (document.activeElement !== seek || !audio.paused) seek.value = now; seek.setAttribute('aria-valuetext', time(now) + ' / ' + time(x.sec)); $('.t0').textContent = time(now); $('.t1').textContent = '-' + time(Math.max(0, x.sec - now));
  }
  function paint() {
    const x = T[at], on = !audio.paused; box.classList.toggle('on', on); mini.classList.toggle('on', on); $('.player').style.setProperty('--c', x.color); $('.player').style.setProperty('--d', x.dark);
    for (const i of [$('.mcover img'), mini.querySelector('img')]) if (i.src !== x.cover) i.src = x.cover;
    $('.now b').textContent = mini.querySelector('b').textContent = x.title;
    $('.now small').replaceChildren(el('a', { href: x.site, target: '_blank', rel: 'noopener', textContent: x.by }), ' · ', el('a', { href: x.url, target: '_blank', rel: 'noopener license', textContent: x.lic }));
    if ($('.wave').dataset.of !== x.file) { $('.wave').dataset.of = x.file; const bars = [...x.wave].map((c, i) => { const h = 3 + parseInt(c, 36) / 35 * 37; return `<rect x="${i * 5}" y="${(40 - h) / 2}" width="3" height="${h.toFixed(1)}" rx="1.5"/>`; }).join(''); $('.wave').innerHTML = ['', ' class="done"'].map(c => `<svg${c} viewBox="0 0 398 40" preserveAspectRatio="none">${bars}</svg>`).join(''); }
    seek.max = x.sec;
    const label = { shuffle: 'Zufällige Reihenfolge', prev: 'Vorheriges Stück', play: on ? 'Musik anhalten' : 'Musik abspielen', next: 'Nächstes Stück', repeat: 'Stück wiederholen' };
    for (const set of [keys, mk]) for (const [k, b] of Object.entries(set)) { b.setAttribute('aria-label', t(label[k])); b.title = t(label[k]); if (k === 'play') b.innerHTML = icon(on ? 'pause' : 'play'); }
    keys.shuffle.setAttribute('aria-pressed', String(shuffle)); keys.repeat.setAttribute('aria-pressed', String(repeat));
    loud.value = vol * 100; loud.style.setProperty('--v', vol * 100 + '%'); mute.innerHTML = icon(vol ? 'loud' : 'mute'); mute.setAttribute('aria-label', t('Ton an oder aus'));
    for (const b of box.querySelectorAll('[data-mood]')) b.setAttribute('aria-pressed', String(b.dataset.mood === mood));
    let n = 0, sum = 0; T.forEach((y, i) => { const show = !mood || y.mood === mood, b = y.row.firstChild; y.row.hidden = !show; if (show) { b.querySelector('em').textContent = ++n; sum += y.sec; } b.querySelector('.kind').textContent = t(KIND[y.mood]); if (i === at) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    $('.sum').textContent = `${n} ${t('Stücke')} · ${Math.round(sum / 60)} min`;
    if (navigator.mediaSession && window.MediaMetadata && audio.src) { navigator.mediaSession.metadata = new MediaMetadata({ title: x.title, artist: x.by, album: 'Freera Apply' }); navigator.mediaSession.playbackState = on ? 'playing' : 'paused'; }
    place(); tick(); scene();
  }
  const reveal = () => { const r = T[at].row; if (r.hidden) return; const a = r.offsetTop - list.offsetTop; if (a < list.scrollTop || a + r.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTo({ top: a - list.clientHeight / 3, behavior: 'smooth' }); };

  // ---------- Steuerung ----------
  const rise = () => { clearInterval(fade); audio.volume = 0; fade = setInterval(() => { audio.volume = Math.min(vol, audio.volume + vol / 15 + 0.001); if (audio.volume >= vol) clearInterval(fade); }, 80); };
  const load = () => { const src = '/apply/musik/' + T[at].file + '.mp3'; if (!audio.src.endsWith(src)) audio.src = src; };
  async function play() { load(); rise(); try { await audio.play(); fails = 0; } catch (e) { if (e.name === 'NotAllowedError') arm(); } paint(); }
  function go(i, back) { if (!back && i !== at) trail = [...trail, at].slice(-60); at = i; jump = 0; put('fa-musik-nr', at + 1); const p = play(); reveal(); return p; }
  const pool = () => T.map((_, i) => i).filter(i => !mood || T[i].mood === mood);
  function next() { const l = pool(); if (shuffle) { const rest = l.filter(i => i !== at && !trail.slice(-Math.floor(l.length / 2)).includes(i)); return go(rest[Math.floor(Math.random() * rest.length)] ?? l[0]); } return go(l.find(i => i > at) ?? l[0]); }
  function prev() { if ((audio.readyState ? audio.currentTime : jump) > 3) { move(0); return audio.paused ? play() : 0; } const l = pool(); return trail.length ? go(trail.pop(), true) : go([...l].reverse().find(i => i < at) ?? l[l.length - 1], true); }
  function move(s) { s = Math.max(0, Math.min(T[at].sec - 0.5, s)); if (audio.readyState) audio.currentTime = s; else jump = s; tick(); }
  const setVol = v => { clearInterval(fade); vol = v; audio.volume = v; put('fa-musik-laut', v); loud.value = v * 100; loud.style.setProperty('--v', v * 100 + '%'); mute.innerHTML = icon(v ? 'loud' : 'mute'); };
  audio.onloadedmetadata = () => { if (jump) { audio.currentTime = jump; jump = 0; } }; audio.ontimeupdate = tick; audio.onplay = audio.onpause = paint;
  audio.onended = () => repeat ? (move(0), play()) : next(); audio.onerror = () => { if (audio.src && ++fails < 4) next(); else paint(); };
  const act = e => {
    const b = e.target.closest('[data-m],[data-mood],[data-track]'); if (!b) return; const m = b.dataset.m; disarm();
    if (m === 'shuffle') { shuffle = !shuffle; put('fa-musik-misch', shuffle ? '1' : '0'); return paint(); }
    if (m === 'repeat') { repeat = !repeat; put('fa-musik-wdh', repeat ? '1' : '0'); return paint(); }
    if (b.dataset.mood !== undefined) { mood = b.dataset.mood; list.scrollTop = 0; const l = pool(); if (!mood || (T[at].mood === mood && !audio.paused)) return paint(); put('fa-musik', 'an'); trail = [...trail, at].slice(-60); at = l[Math.floor(Math.random() * l.length)]; paint(); return go(at); } // Genre gewählt: ein Stück daraus läuft sofort
    const same = b.dataset.track !== undefined && +b.dataset.track === at;
    if ((m === 'play' || same) && !audio.paused) { put('fa-musik', 'aus'); return audio.pause(); }
    put('fa-musik', 'an'); if (m === 'next') next(); else if (m === 'prev') prev(); else if (m === 'play' || same) play(); else go(+b.dataset.track);
  };
  box.addEventListener('click', act); mini.addEventListener('click', act);
  seek.oninput = () => move(+seek.value); loud.oninput = () => setVol(loud.value / 100); let before = 0.25; mute.onclick = () => { if (vol) { before = vol; setVol(0); } else setVol(before); };
  if (navigator.mediaSession) for (const [k, f] of [['play', play], ['pause', () => audio.pause()], ['nexttrack', next], ['previoustrack', prev], ['seekto', d => move(d.seekTime)]]) try { navigator.mediaSession.setActionHandler(k, f); } catch {}
  // Im Hintergrund-Tab Pause, danach weiter
  document.addEventListener('visibilitychange', () => { scene(); if (document.hidden) { resume = !audio.paused; if (resume) audio.pause(); } else if (resume) play(); });
  // Start beim ersten Klick, aber nicht bei Links, die von der Seite wegführen
  const first = e => { if (box.contains(e.target) || mini.contains(e.target)) return; const a = e.target.closest?.('a[href]'); if (a && !(a.getAttribute('href') || '').startsWith('#')) return; disarm(); play(); };
  const arm = () => document.addEventListener('click', first), disarm = () => document.removeEventListener('click', first);
  if (get('fa-musik') !== 'aus' && !navigator.connection?.saveData) arm();
  for (const x of T) $('.credits ul').append(el('li', { textContent: `„${x.title}“ – ${x.by}, ${x.lic}` }));
  if (window.siteI18n) siteI18n.onChange(paint); paint(); list.scrollTop = Math.max(0, T[at].row.offsetTop - list.offsetTop - 60);
})();
