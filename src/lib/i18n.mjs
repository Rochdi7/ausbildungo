// Languages: Arabic is the default and lives at /, the others at /fr/ and /de/. The offers' own texts stay German.
import { job } from './jobs.mjs';
import { shorten } from './text.mjs';
import { germanPath, localPath } from './paths.mjs';

export const LANGS = {
  ar: { base: '', dir: 'rtl', locale: 'ar-MA', og: 'ar_AR', name: 'العربية' },
  fr: { base: '/fr', dir: 'ltr', locale: 'fr-FR', og: 'fr_FR', name: 'Français' },
  de: { base: '/de', dir: 'ltr', locale: 'de-DE', og: 'de_DE', name: 'Deutsch' },
};
export const LANG_PARAMS = [undefined, 'fr', 'de'];                 // [...lang] in src/pages
/** Values for the folders in brackets of one page: the first is named after its German word, the second is [slug] */
export function pathParams(lang, path) {
  const [first] = path.split('/').filter(Boolean), [word, slug] = first ? localPath(lang ?? 'ar', path).split('/').filter(Boolean) : [];
  return { lang, ...(word && { [first]: word }), ...(slug && { slug }) };
}
export const langPaths = (path) => LANG_PARAMS.map((lang) => ({ params: pathParams(lang, path) }));
/** The German path behind any address of the site: pages are compared and linked by it */
export function barePath(address) {
  const [, lang = 'ar', path] = decodeURI(address).match(/^(?:\/(fr|de)(?=\/|$))?(.*)$/);
  return germanPath(lang, path) || '/';
}

const MONTHS = {
  ar: 'يناير فبراير مارس أبريل مايو يونيو يوليو أغسطس سبتمبر أكتوبر نوفمبر ديسمبر'.split(' '),
  fr: 'janvier février mars avril mai juin juillet août septembre octobre novembre décembre'.split(' '),
  de: 'Januar Februar März April Mai Juni Juli August September Oktober November Dezember'.split(' '),
};
export const REGIONS = {
  'Nordrhein-Westfalen': ['شمال الراين وستفاليا', 'Rhénanie-du-Nord-Westphalie'], Bayern: ['بافاريا', 'Bavière'], Niedersachsen: ['ساكسونيا السفلى', 'Basse-Saxe'],
  'Baden-Württemberg': ['بادن فورتمبيرغ', 'Bade-Wurtemberg'], Hessen: ['هيسن', 'Hesse'], 'Rheinland-Pfalz': ['راينلاند بفالز', 'Rhénanie-Palatinat'],
  Sachsen: ['ساكسونيا', 'Saxe'], Brandenburg: ['براندنبورغ', 'Brandebourg'], 'Schleswig-Holstein': ['شليسفيغ هولشتاين', 'Schleswig-Holstein'], Berlin: ['برلين', 'Berlin'],
  'Sachsen-Anhalt': ['ساكسونيا أنهالت', 'Saxe-Anhalt'], 'Mecklenburg-Vorpommern': ['مكلنبورغ فوربومرن', 'Mecklembourg-Poméranie-Occidentale'],
  Thüringen: ['تورينغن', 'Thuringe'], Hamburg: ['هامبورغ', 'Hambourg'], Bremen: ['بريمن', 'Brême'], Saarland: ['سارلاند', 'Sarre'],
};
const arCount = (n, [one, two, few, many]) => (n === 1 ? one : n === 2 ? two : `${n.toLocaleString('ar-MA')} ${n % 100 >= 3 && n % 100 <= 10 ? few : n % 100 >= 11 ? many : one.split(' ')[0]}`);

const TEXT = {
  ar: {
    tagline: 'دليلك إلى التدريب المهني في ألمانيا', skip: 'إلى المحتوى', menu: 'القائمة الرئيسية', language: 'اللغة', legal: 'معلومات قانونية', crumbs: 'مسار التنقل', home: 'الرئيسية',
    offers: 'العروض', jobs: 'المهن', places: 'المدن', search: 'بحث', about: 'عن الموقع', imprint: 'بيانات الناشر', privacy: 'الخصوصية',
    cookies: 'إعدادات الكوكيز', consentText: 'هل تسمح لنا باستخدام كوكيز Google Analytics لنعرف كم شخصًا يزور الموقع وأي الصفحات تفيده؟ يعمل الموقع بالكامل بدونها، ويمكنك تغيير اختيارك في أي وقت من أسفل الصفحة.', consentNo: 'أرفض', consentYes: 'أوافق',
    footer: (b) => `العروض على ${b} للاطلاع: تعرّف على الراتب والمهام والشروط في كل مهنة.`,
    h1: ['الأوسبيلدونغ في ألمانيا: ', 'الرواتب والشروط'], lead: (n) => `${n} للاطلاع في التدريب المهني (Ausbildung): تعرّف على الراتب والمهام والشروط، واستعد لطلبك القادم.`,
    homeTitle: 'الأوسبيلدونغ في ألمانيا (Ausbildung): الرواتب والشروط والفيزا', homeMeta: (n) => `دليلك إلى الأوسبيلدونغ في ألمانيا بالعربية: الرواتب والشروط ومستوى اللغة والفيزا، مع ${n} من شركات ألمانية يمكنك الاطلاع عليها.`,
    allMeta: (n) => `تصفّح ${n} في التدريب المهني (Ausbildung) من كل ألمانيا: المهنة والشركة والمدينة والراتب وتاريخ البداية.`,
    blog: 'المدونة', blogTitle: 'مدونة الأوسبيلدونغ في ألمانيا', blogMeta: 'مقالات بالعربية عن الأوسبيلدونغ في ألمانيا: أخبار الفيزا، شهادات اللغة مثل telc، الرواتب وملف التقديم، للمغرب والجزائر وتونس ومصر.', blogLead: 'أخبار الفيزا وشهادات اللغة، وشروحات تساعدك قبل التقديم.', readNews: 'اقرأ المقال',
    guide: 'الدليل', guideTitle: 'دليل الأوسبيلدونغ في ألمانيا', guideMeta: 'كل ما تحتاج معرفته قبل الأوسبيلدونغ في ألمانيا: كيف يعمل التدريب، الفيزا ومستوى اللغة، الراتب، وملف التقديم خطوة بخطوة.', guideLead: 'شروحات بسيطة بالعربية لمن يريد أن يتعلم مهنة في ألمانيا.', guideHead: 'قبل أن تقدّم طلبك', faqHead: 'أسئلة شائعة عن الأوسبيلدونغ', guideMore: 'اقرأ أيضًا', read: 'اقرأ الدليل', topics: { telc: 'مستجدات', ausbildung: 'الأساسيات', visum: 'الفيزا', verguetung: 'الراتب', bewerbung: 'التقديم' }, minutes: (n) => (n === 1 ? 'دقيقة واحدة' : n === 2 ? 'دقيقتان' : `${n} ${n <= 10 ? 'دقائق' : 'دقيقة'}`), toc: 'في هذه الصفحة', checked: (d) => `آخر مراجعة: ${d}`,
    askedHead: (x) => `ما يتكرر في الإعلانات: ${x}`, askedLead: (n) => `في كم إعلانًا من أصل ${n} وردت هذه النقاط. تعلّم الكلمة الألمانية لتتعرف عليها.`, payHead: 'الراتب حسب سنة التدريب', payLead: 'الوسيط الشهري قبل الخصومات، من العروض التي ذكرته.', yearCol: 'السنة', monthCol: 'في الشهر', yearN: (y) => `السنة ${y}`,
    related: 'مهن قريبة', jobsHere: (x) => `المهن الأكثر عروضًا في ${x}`, citiesHere: (x) => `مدن في ${x}`, citiesFor: (x) => `أين يمكن تعلّم المهنة؟`, topSchool: 'الشهادة الأكثر طلبًا',
    asked: { german: 'إتقان الألمانية', maths: 'الرياضيات', english: 'الإنجليزية', licence: 'رخصة السياقة', team: 'العمل ضمن فريق', fit: 'القدرة البدنية', computer: 'استعمال الحاسوب', shift: 'العمل بالتناوب', trial: 'تدريب قصير', stay: 'التوظيف بعد التدريب', bonus: 'منحة سنوية إضافية', room: 'السكن', ticket: 'المساعدة في التنقل', saving: 'مساهمة في الادخار' },
    ask: 'مهنة أو شركة أو مدينة', go: 'ابحث', popular: 'مهن شائعة', sample: 'عرض للاطلاع', sampleNote: 'اطّلع على الراتب والمهام والشروط، واكتشف عروضًا مشابهة على موقعنا.', from: 'من', upTo: 'حتى', monthly: 'في الشهر', strip: 'هذه الشركات وغيرها بحثت عن متدربين',
    latest: ['آخر ما ', 'أُضيف'], latestLead: 'اقرأ ما طلبته الشركات واستفد منه في طلبك القادم.', all: 'كل العروض',
    paid: 'نصف العروض دفع هذا المبلغ أو أكثر في السنة الأولى', paidNote: (n) => `الوسيط من ${n} ذكرت الراتب، في الشهر.`, bars: 'عدد العروض حسب الراتب الشهري', under: 'أقل من', over: 'من',
    findJob: ['اختر ', 'مهنتك'], countNote: 'الرقم يبيّن عدد العروض التي يمكنك الاطلاع عليها.', allJobs: (n) => `كل المهن (${n})`, findPlace: ['أو ابحث حسب ', 'الولاية'], allPlaces: 'كل المدن',
    starts: 'البداية', allTitle: 'كل العروض', allLead: (n) => `${n}، الأحدث أولًا.`, page: (a, b) => `الصفحة ${a} من ${b}`, pageSuffix: (a) => `، الصفحة ${a}`, prev: 'السابقة', next: 'التالية', pages: 'الصفحات',
    jobsTitle: 'مهن التدريب في ألمانيا', jobsMeta: (n) => `${n} مهنة تدريب في ألمانيا مع الراتب والمدة وتاريخ البداية وما تطلبه الشركات.`, filterJob: 'ابحث عن مهنة بالعربية أو الألمانية',
    placesTitle: 'العروض حسب المكان', placesMeta: (n) => `عروض التدريب المهني (Ausbildung) من ${n} مدينة وبلدة ومن كل الولايات الألمانية: اختر المكان وقارن الرواتب والمهن.`, towns: 'المدن والبلدات', filterPlace: 'ابحث عن مدينة بالحروف اللاتينية', letters: 'الحروف',
    none: 'لا توجد نتائج. جرّب كلمة أقصر.', inArchive: (n) => `${n} للاطلاع.`, training: (x) => `التدريب المهني: ${x}`, trainingSeo: (x) => `${x} في ألمانيا`, trainingIn: (x) => `التدريب المهني في ${x}`, earlier: 'الراتب والشروط',
    pay1: 'الراتب في السنة الأولى', median: (n) => `الوسيط من ${n}`, topDuration: 'المدة الأكثر شيوعًا', topStart: 'البداية الأكثر شيوعًا', topRegion: 'أكثر العروض في', ofN: (a, b) => `${a} من أصل ${b}`,
    searchTitle: 'ابحث في العروض', searchMeta: 'ابحث في أمثلة عروض التدريب المهني حسب المهنة أو الشركة أو المدينة.', state: 'الولاية', any: 'الكل', onlyPaid: 'مع ذكر الراتب فقط', found: 'عدد النتائج: {n}',
    searchFail: 'تعذّر تحميل البحث. حاول مرة أخرى.', noScript: 'يحتاج البحث إلى JavaScript. يمكنك التصفح من خلال صفحتي المهن والمدن.',
    german: 'نص الإعلان كما نشرته الشركة بالألمانية.', description: 'وصف العرض', Aufgaben: 'المهام', Anforderungen: 'الشروط', Leistungen: 'المزايا', similar: 'عروض مشابهة',
    company: 'الشركة', city: 'المدينة', job: 'المهنة', duration: 'المدة', pay: 'الراتب', year: (y, v) => `السنة ${y}: ${v}`, school: 'الشهادة المدرسية', vacancies: 'عدد الأماكن', posted: 'تاريخ النشر', deadline: 'آخر أجل للتقديم',
    browse: 'تصفّح', states: 'الولايات', placesHead: ['أين تدرّب ', 'الشركات؟'], placesLead: 'كل مربع ولاية ألمانية في موقعها التقريبي. كلما كان اللون أقوى، زاد عدد العروض.', topCities: 'مدن فيها أكثر العروض',
    searchLead: 'بالعربية أو الفرنسية أو الألمانية: اكتب مهنة أو شركة أو مدينة.', allStates: 'كل الولايات', sort: 'الترتيب', newest: 'الأحدث أولًا', highest: 'أعلى راتب أولًا', trades: 'تصفّح حسب المجال', reset: 'مسح الاختيارات', more: 'عرض المزيد',
    trade: { health: "الصحة", care: "الأطفال والمنزل", nature: "الطبيعة والبيئة", food: "المطبخ والضيافة", tech: "المعلوماتية", logistics: "اللوجستيك", auto: "السيارات والنقل", electric: "الكهرباء", lab: "المختبر", design: "التصميم والإبداع", build: "البناء", metal: "الميكانيك والمعادن", shop: "التجارة", office: "المكتب والإدارة", city: "مجالات أخرى" },
    see: 'التفاصيل', noPay: 'الراتب غير مذكور',
    offerMeta: 'عرض تدريب مهني للاطلاع', missing: 'الصفحة غير موجودة', missingLead: 'الرابط غير صحيح، أو لم تعد الصفحة موجودة.', toHome: 'إلى الصفحة الرئيسية', notStated: 'غير محدد', partTime: 'يمكن بدوام جزئي', shorter: 'يمكن تقصيرها', schoolYears: (n) => `ما يعادل نحو ${n} سنوات دراسة`, abitur: 'ما يعادل البكالوريا أو الثانوية العامة', fachabi: 'ما يعادل نحو 12 سنة دراسة',
  },
  fr: {
    tagline: "Ton guide de l'apprentissage en Allemagne", skip: 'Aller au contenu', menu: 'Menu principal', language: 'Langue', legal: 'Informations légales', crumbs: "Fil d'Ariane", home: 'Accueil',
    offers: 'Offres', jobs: 'Métiers', places: 'Villes', search: 'Recherche', about: "À propos du site", imprint: 'Mentions légales', privacy: 'Confidentialité',
    cookies: 'Réglages des cookies', consentText: "Acceptes-tu les cookies de Google Analytics ? Ils nous montrent combien de personnes visitent le site et quelles pages les aident. Le site fonctionne entièrement sans eux, et tu peux changer d'avis à tout moment en bas de page.", consentNo: 'Refuser', consentYes: 'Accepter',
    footer: (b) => `Les offres sur ${b} sont là pour t'informer : découvre salaires, missions et conditions dans chaque métier.`,
    h1: ['Ausbildung en Allemagne : ', 'salaires et conditions'], lead: (n) => `${n} d'apprentissage (Ausbildung) à découvrir : salaire, missions et conditions, pour préparer ta prochaine candidature.`,
    homeTitle: 'Ausbildung en Allemagne : salaires, conditions et visa', homeMeta: (n) => `Le guide de l'Ausbildung en Allemagne en français : salaires, conditions, niveau d'allemand et visa, avec ${n} d'entreprises à découvrir.`,
    allMeta: (n) => `Parcours ${n} d'apprentissage (Ausbildung) dans toute l'Allemagne : métier, entreprise, ville, salaire et date de début.`,
    blog: 'Blog', blogTitle: "Blog de l'Ausbildung en Allemagne", blogMeta: "Articles sur l'Ausbildung en Allemagne : actualités du visa, certificats d'allemand comme le telc, salaires et candidature, pour le Maroc, l'Algérie et la Tunisie.", blogLead: "L'actualité du visa et des certificats d'allemand, et des guides pour bien te préparer.", readNews: "Lire l'article",
    guide: 'Guide', guideTitle: "Guide de l'Ausbildung en Allemagne", guideMeta: "Tout savoir avant une Ausbildung en Allemagne : fonctionnement, visa et niveau d'allemand, salaire, dossier de candidature étape par étape.", guideLead: 'Des explications simples pour apprendre un métier en Allemagne.', guideHead: 'Avant de postuler', faqHead: "Questions fréquentes sur l'Ausbildung", guideMore: 'À lire aussi', read: 'Lire le guide', topics: { telc: 'Actualité', ausbildung: 'Les bases', visum: 'Visa', verguetung: 'Salaire', bewerbung: 'Candidature' }, minutes: (n) => `${n} min de lecture`, toc: 'Sur cette page', checked: (d) => `Dernière vérification : ${d}`,
    askedHead: (x) => `Ce qui revient dans les annonces : ${x}`, askedLead: (n) => `Nombre d'annonces, sur ${n}, qui citent ce point. Retiens le mot allemand pour le reconnaître.`, payHead: "Salaire par année d'apprentissage", payLead: 'Médiane mensuelle brute des offres qui l’indiquent.', yearCol: 'Année', monthCol: 'Par mois', yearN: (y) => `${y === '1' ? '1re' : `${y}e`} année`,
    related: 'Métiers proches', jobsHere: (x) => `Métiers les plus proposés : ${x}`, citiesHere: (x) => `Villes : ${x}`, citiesFor: () => 'Où apprendre ce métier ?', topSchool: 'Diplôme le plus demandé',
    asked: { german: 'Bon niveau d’allemand', maths: 'Mathématiques', english: 'Anglais', licence: 'Permis de conduire', team: "Esprit d'équipe", fit: 'Bonne condition physique', computer: 'Informatique de bureau', shift: 'Travail posté', trial: 'Stage', stay: "Embauche après l'apprentissage", bonus: 'Prime annuelle', room: 'Logement', ticket: 'Aide au transport', saving: "Aide à l'épargne" },
    ask: 'Métier, entreprise ou ville', go: 'Rechercher', popular: 'Métiers fréquents', sample: 'Offre à découvrir', sampleNote: 'Découvre ici le salaire, les missions et les conditions. Explore aussi les offres similaires sur notre site.', from: 'dès', upTo: "jusqu'à", monthly: 'par mois', strip: "Ces entreprises et bien d'autres ont cherché des apprentis",
    latest: ['Derniers ', 'ajouts'], latestLead: 'Lis ce qui était demandé et sers-t’en pour ta prochaine candidature.', all: 'Voir toutes les offres',
    paid: 'La moitié des offres payait au moins ce montant la 1re année', paidNote: (n) => `Médiane de ${n} indiquant le salaire, par mois.`, bars: "Nombre d'offres selon le salaire mensuel", under: 'moins de', over: 'dès',
    findJob: ['Trouve ', 'ton métier'], countNote: "Le chiffre indique le nombre d'offres à découvrir.", allJobs: (n) => `Les ${n} métiers`, findPlace: ['Ou cherche dans ', 'ta région'], allPlaces: 'Toutes les villes',
    starts: 'Début', allTitle: 'Toutes les offres', allLead: (n) => `${n}, les plus récentes d'abord.`, page: (a, b) => `Page ${a} sur ${b}`, pageSuffix: (a) => `, page ${a}`, prev: 'Page précédente', next: 'Page suivante', pages: 'Pages',
    jobsTitle: "Métiers de l'apprentissage en Allemagne", jobsMeta: (n) => `${n} métiers en apprentissage en Allemagne avec salaire, durée, date de début et ce que demandent les entreprises.`, filterJob: 'Chercher un métier en français ou en allemand',
    placesTitle: 'Offres par lieu', placesMeta: (n) => `Offres d'apprentissage (Ausbildung) dans ${n} villes et tous les Länder allemands : choisis un lieu, compare salaires et métiers.`, towns: 'Villes et communes', filterPlace: 'Chercher une ville', letters: 'Lettres',
    none: 'Aucun résultat. Essaie un mot plus court.', inArchive: (n) => `${n} à découvrir.`, training: (x) => `Apprentissage : ${x}`, trainingSeo: (x) => `${x} en Allemagne`, trainingIn: (x) => `Apprentissage : ${x}`, earlier: 'salaire et conditions',
    pay1: 'Salaire en 1re année', median: (n) => `Médiane de ${n}`, topDuration: 'Durée la plus fréquente', topStart: 'Début le plus fréquent', topRegion: "Le plus d'offres", ofN: (a, b) => `${a} offres sur ${b}`,
    searchTitle: 'Rechercher une offre', searchMeta: "Rechercher des exemples d'offres d'apprentissage par métier, entreprise ou ville.", state: 'Land', any: 'Tous', onlyPaid: 'Seulement avec salaire', found: 'Résultats : {n}',
    searchFail: "La recherche n'a pas pu être chargée. Réessaie.", noScript: 'La recherche a besoin de JavaScript. Tu peux aussi parcourir les pages Métiers et Villes.',
    german: "Texte original de l'annonce, en allemand.", description: 'Description', Aufgaben: 'Missions', Anforderungen: 'Conditions', Leistungen: 'Avantages', similar: 'Offres similaires',
    company: 'Entreprise', city: 'Ville', job: 'Métier', duration: 'Durée', pay: 'Salaire', year: (y, v) => `${y === '1' ? '1re' : `${y}e`} année : ${v}`, school: 'Diplôme scolaire', vacancies: 'Nombre de places', posted: 'Publiée le', deadline: 'Date limite',
    browse: 'Explorer', states: 'Länder', placesHead: ['Où les entreprises ', 'forment-elles ?'], placesLead: "Chaque case est un Land allemand, à peu près à sa place. Plus la couleur est forte, plus il y a d'exemples.", topCities: "Les villes avec le plus d'offres",
    searchLead: 'En français, en arabe ou en allemand : écris un métier, une entreprise ou une ville.', allStates: 'Tous les Länder', sort: 'Tri', newest: "Plus récentes d'abord", highest: "Meilleur salaire d'abord", trades: 'Explorer par domaine', reset: 'Tout effacer', more: 'Afficher plus',
    trade: { health: "Santé", care: "Enfance et maison", nature: "Nature et environnement", food: "Cuisine et accueil", tech: "Informatique", logistics: "Logistique", auto: "Auto et transport", electric: "Électricité", lab: "Laboratoire", design: "Design et création", build: "Bâtiment", metal: "Mécanique et métal", shop: "Commerce", office: "Bureau et administration", city: "Autres domaines" },
    see: 'Voir plus', noPay: 'Salaire non précisé',
    offerMeta: "Offre d'apprentissage à découvrir", missing: 'Page introuvable', missingLead: "L'adresse est incorrecte ou la page n'existe plus.", toHome: "Vers l'accueil", notStated: 'Non précisé', partTime: 'temps partiel possible', shorter: 'durée réductible', schoolYears: (n) => `équivaut à environ ${n} ans de scolarité`, abitur: 'équivaut au baccalauréat', fachabi: 'équivaut à environ 12 ans de scolarité',
  },
  de: {
    tagline: 'Dein Wegweiser zur Ausbildung in Deutschland', skip: 'Zum Inhalt', menu: 'Hauptmenü', language: 'Sprache', legal: 'Rechtliches', crumbs: 'Brotkrümel', home: 'Startseite',
    offers: 'Angebote', jobs: 'Berufe', places: 'Orte', search: 'Suche', about: 'Über die Website', imprint: 'Impressum', privacy: 'Datenschutz',
    cookies: 'Cookie-Einstellungen', consentText: 'Erlaubst du Cookies von Google Analytics? Sie zeigen uns, wie viele Menschen die Website besuchen und welche Seiten ihnen helfen. Die Website funktioniert vollständig ohne sie, und du kannst deine Wahl jederzeit unten auf der Seite ändern.', consentNo: 'Ablehnen', consentYes: 'Zustimmen',
    footer: (b) => `Die Angebote auf ${b} dienen der Information: Vergütung, Aufgaben und Anforderungen in jedem Beruf.`,
    h1: ['Ausbildung in Deutschland: ', 'Vergütung und Voraussetzungen'], lead: (n) => `${n} zum Nachlesen: Vergütung, Aufgaben und Anforderungen im Original.`,
    homeTitle: 'Ausbildung in Deutschland: Vergütung, Voraussetzungen, Visum', homeMeta: (n) => `Ausbildung in Deutschland verständlich erklärt: Vergütung, Voraussetzungen, Deutschniveau und Visum, dazu ${n} von Betrieben zum Vergleichen.`,
    allMeta: (n) => `${n} aus ganz Deutschland durchsehen: Ausbildungsberuf, Betrieb, Ort, Vergütung und Beginn auf einen Blick.`,
    blog: 'Blog', blogTitle: 'Blog zur Ausbildung in Deutschland', blogMeta: 'Artikel zur Ausbildung in Deutschland: Neues zum Visum, zu Sprachzertifikaten wie telc, zu Vergütung und Bewerbung, für Marokko, Algerien, Tunesien und Ägypten.', blogLead: 'Neues zu Visum und Sprachzertifikaten, dazu Ratgeber für deine Vorbereitung.', readNews: 'Artikel lesen',
    guide: 'Ratgeber', guideTitle: 'Ratgeber zur Ausbildung in Deutschland', guideMeta: 'Was du vor einer Ausbildung in Deutschland wissen solltest: Ablauf, Visum und Deutschniveau, Vergütung und Bewerbung Schritt für Schritt.', guideLead: 'Einfach erklärt für alle, die in Deutschland einen Beruf lernen wollen.', guideHead: 'Bevor du dich bewirbst', faqHead: 'Häufige Fragen zur Ausbildung', guideMore: 'Auch interessant', read: 'Ratgeber lesen', topics: { telc: 'Aktuell', ausbildung: 'Grundlagen', visum: 'Visum', verguetung: 'Vergütung', bewerbung: 'Bewerbung' }, minutes: (n) => `${n} Min. Lesezeit`, toc: 'Auf dieser Seite', checked: (d) => `Zuletzt geprüft: ${d}`,
    askedHead: (x) => `Was in den Anzeigen oft steht: ${x}`, askedLead: (n) => `So viele von ${n} Anzeigen nennen diesen Punkt.`, payHead: 'Vergütung nach Ausbildungsjahr', payLead: 'Median brutto im Monat aus den Angeboten, die ihn nennen.', yearCol: 'Jahr', monthCol: 'Im Monat', yearN: (y) => `${y}. Jahr`,
    related: 'Verwandte Berufe', jobsHere: (x) => `Häufigste Berufe in ${x}`, citiesHere: (x) => `Orte in ${x}`, citiesFor: () => 'Wo wird ausgebildet?', topSchool: 'Häufigster Schulabschluss',
    asked: { german: 'Deutschkenntnisse', maths: 'Mathematik', english: 'Englisch', licence: 'Führerschein', team: 'Teamfähigkeit', fit: 'Körperliche Belastbarkeit', computer: 'PC-Kenntnisse', shift: 'Schichtdienst', trial: 'Praktikum', stay: 'Übernahme', bonus: 'Weihnachtsgeld oder Sonderzahlung', room: 'Unterkunft', ticket: 'Jobticket oder Fahrtkosten', saving: 'Vermögenswirksame Leistungen' },
    ask: 'Beruf, Betrieb oder Ort', go: 'Suchen', popular: 'Häufige Berufe', sample: 'Zur Information', sampleNote: 'Hier siehst du Vergütung, Aufgaben und Anforderungen. Entdecke auch ähnliche Angebote auf unserer Seite.', from: 'ab', upTo: 'bis', monthly: 'im Monat', strip: 'Diese und viele weitere Betriebe haben Azubis gesucht',
    latest: ['Zuletzt ', 'hinzugefügt'], latestLead: 'Lies nach, was gefragt war, und nutze es für deine nächste Bewerbung.', all: 'Alle Angebote ansehen',
    paid: 'Mindestens so viel zahlte die Hälfte der Angebote im 1. Jahr', paidNote: (n) => `Median aus ${n}n mit Angabe zur Vergütung, pro Monat.`, bars: 'Zahl der Angebote nach Vergütung im Monat', under: 'unter', over: 'ab',
    findJob: ['Finde ', 'deinen Beruf'], countNote: 'Die Zahl zeigt, wie viele Angebote du ansehen kannst.', allJobs: (n) => `Alle ${n} Berufe`, findPlace: ['Oder such in ', 'deiner Region'], allPlaces: 'Alle Orte',
    starts: 'Beginn', allTitle: 'Alle Angebote', allLead: (n) => `${n}, neueste Einträge zuerst.`, page: (a, b) => `Seite ${a} von ${b}`, pageSuffix: (a) => `, Seite ${a}`, prev: 'Vorherige Seite', next: 'Nächste Seite', pages: 'Seiten',
    jobsTitle: 'Ausbildungsberufe von A bis Z', jobsMeta: (n) => `${n} Ausbildungsberufe im Vergleich: Vergütung, Dauer, Beginn und was Betriebe erwarten.`, filterJob: 'Beruf eingrenzen',
    placesTitle: 'Angebote nach Ort', placesMeta: (n) => `Ausbildungsangebote aus ${n} Orten und allen Bundesländern: Ort wählen, Vergütung und Berufe vergleichen.`, towns: 'Städte und Gemeinden', filterPlace: 'Ort eingrenzen', letters: 'Buchstaben',
    none: 'Nichts gefunden. Versuch es mit einem kürzeren Begriff.', inArchive: (n) => `${n} zum Ansehen.`, training: (x) => `Ausbildung: ${x}`, trainingSeo: (x) => `Ausbildung: ${x}`, trainingIn: (x) => `Ausbildung in ${x}`, earlier: 'Vergütung und Anforderungen',
    pay1: 'Vergütung im 1. Jahr', median: (n) => `Median aus ${n}n`, topDuration: 'Häufigste Dauer', topStart: 'Häufigster Beginn', topRegion: 'Meiste Angebote', ofN: (a, b) => `${a} von ${b} Angeboten`,
    searchTitle: 'Angebote durchsuchen', searchMeta: 'Beispiele für Ausbildungsangebote nach Beruf, Betrieb oder Ort durchsuchen.', state: 'Bundesland', any: 'Alle', onlyPaid: 'Nur mit Vergütung', found: 'Treffer: {n}',
    searchFail: 'Die Suche konnte nicht geladen werden. Bitte versuch es noch einmal.', noScript: 'Die Suche braucht JavaScript. Ohne JavaScript findest du alles über die Seiten Berufe und Orte.',
    german: '', description: 'Beschreibung', Aufgaben: 'Aufgaben', Anforderungen: 'Anforderungen', Leistungen: 'Leistungen', similar: 'Ähnliche Angebote',
    company: 'Betrieb', city: 'Ort', job: 'Beruf', duration: 'Dauer', pay: 'Vergütung', year: (y, v) => `${y}. Jahr ${v}`, school: 'Schulabschluss', vacancies: 'Zahl der Plätze', posted: 'Veröffentlicht', deadline: 'Bewerbungsfrist',
    browse: 'Entdecken', states: 'Bundesländer', placesHead: ['Wo Betriebe ', 'ausbilden'], placesLead: 'Jedes Feld ist ein Bundesland, ungefähr an seinem Platz. Je kräftiger die Farbe, desto mehr Angebote.', topCities: 'Orte mit den meisten Angeboten',
    searchLead: 'Beruf, Betrieb oder Ort eingeben, auch auf Arabisch oder Französisch.', allStates: 'Alle Bundesländer', sort: 'Sortierung', newest: 'Neueste zuerst', highest: 'Höchste Vergütung zuerst', trades: 'Nach Bereich stöbern', reset: 'Auswahl löschen', more: 'Mehr anzeigen',
    trade: { health: "Gesundheit", care: "Kinder und Haushalt", nature: "Natur und Umwelt", food: "Küche und Gastgewerbe", tech: "Informatik", logistics: "Logistik", auto: "Auto und Verkehr", electric: "Elektro", lab: "Labor", design: "Gestaltung", build: "Bau", metal: "Mechanik und Metall", shop: "Handel", office: "Büro und Verwaltung", city: "Weitere Bereiche" },
    see: 'Ansehen', noPay: 'Vergütung nicht genannt',
    offerMeta: 'Ausbildungsangebot zur Information', missing: 'Seite nicht gefunden', missingLead: 'Die Adresse ist falsch, oder die Seite gibt es nicht mehr.', toHome: 'Zur Startseite',
  },
};

function build(lang) {
  const { base, dir, locale, og } = LANGS[lang], t = TEXT[lang], ar = lang === 'ar', de = lang === 'de';
  const n = (x) => x.toLocaleString(locale);
  const iso = (s) => (ar ? `\u2066${s}\u2069` : s);               // keeps amounts left-to-right inside Arabic
  const euro = (x) => iso(`${n(Math.round(x))} €`);
  const date = (s) => {                                            // from the German form made by formatDate()
    const m = s?.match(/^(?:(\d+)\. )?(\S+) (\d{4})$/);
    if (!m || de) return s;
    return `${m[1] ? `${m[1] === '1' && lang === 'fr' ? '1er' : m[1]} ` : ''}${MONTHS[lang][MONTHS.de.indexOf(m[2])]} ${m[3]}`;
  };
  const duration = (s) => {
    if (!s || de) return s;
    if (/^keine angabe/i.test(s)) return t.notStated;
    const m = s.replace(/^drei\b/i, '3').replace(/\s*(1\/2|½)/, ',5').replace(/(\d)\.(\d)/g, '$1,$2')
      .match(/^(\d+(?:,\d)?)(?:\s*[–-]\s*(\d+(?:,\d)?))?\s*(jahre?n?|monate?)?\s*(\(.*\))?$/i);
    if (!m || (m[4] && !/^\((Teilzeit und Verkürzung|Teilzeit|Verkürzung) möglich\)$/.test(m[4]))) return s;   // unusual wording: leave the original
    const last = parseFloat((m[2] ?? m[1]).replace(',', '.')), months = /^mon/i.test(m[3] ?? '') || (!m[3] && last > 10);
    const num = m[2] ? iso(`${m[1]} – ${m[2]}`) : m[1];
    const text = ar ? (!m[2] && last <= 2 && Number.isInteger(last) ? (months ? ['شهر واحد', 'شهران'] : ['سنة واحدة', 'سنتان'])[last - 1] : `${num} ${months ? (last > 10 ? 'شهرًا' : 'أشهر') : 'سنوات'}`)
      : `${num} ${months ? 'mois' : last < 2 ? 'an' : 'ans'}`;
    const notes = [/Teilzeit/.test(m[4]) && t.partTime, /Verkürzung/.test(m[4]) && t.shorter].filter(Boolean);
    return notes.length ? `${text} (${notes.join(ar ? '، ' : ', ')})` : text;
  };
  /** Meaning of a German school certificate; the offer page shows it below the original wording. */
  const school = (s) => {
    if (!s || de) return '';
    if (/^keine angabe/i.test(s)) return t.notStated;
    if (/^abitur|^allgemeine hochschulreife/i.test(s)) return t.abitur;
    if (/^fach(abitur|hochschulreife)/i.test(s)) return t.fachabi;
    if (/^(realschul|mittlere|fachoberschulreife)|^hauptschulabschluss nach klasse 10/i.test(s)) return t.schoolYears(10);
    if (/^(hauptschul|berufsbildungsreife|qualifizierender|mittelschul)/i.test(s)) return t.schoolYears(9);
    return '';
  };
  const region = (name) => (de ? name : REGIONS[name]?.[ar ? 0 : 1] ?? name);
  const gloss = (name) => (de ? null : job(name)?.[lang] ?? null);
  return {
    lang, dir, og, locale, t, n, euro, date, duration, school, region, gloss,
    url: (path) => base + localPath(lang, path),
    count: (x) => (ar ? arCount(x, ['عرض واحد', 'عرضان', 'عروض', 'عرضًا']) : lang === 'fr' ? `${n(x)} ${x === 1 ? 'offre' : 'offres'}` : `${n(x)} ${x === 1 ? 'Angebot' : 'Angebote'}`),
    range: (a, b) => iso(`${n(a)} – ${n(b)} €`),
    pay: (o) => (!o.pay ? null : o.pay.max_salary > o.pay.min_salary ? iso(`${n(Math.round(o.pay.min_salary))} – ${n(Math.round(o.pay.max_salary))} €`) : `${t.from} ${euro(o.pay.min_salary)}`),
    /** Name of a profession / region / city as [main, German original or null] */
    names: (g) => (g.url.startsWith('/beruf/') ? (gloss(g.name) ? [gloss(g.name), g.name] : [g.name, null]) : g.url.startsWith('/bundesland/') && region(g.name) !== g.name ? [region(g.name), g.name] : [g.name, null]),
    offerMeta(o) {
      const parts = [`${t.offerMeta}: ${shorten(o.title, 60)}`, gloss(o.profession) ?? o.profession, o.company, o.city, o.start && `${t.starts}: ${date(o.start)}`, o.duration && `${t.duration}: ${duration(o.duration)}`, o.pay && `${this.pay(o)} ${t.monthly}`].filter(Boolean).join(ar ? '، ' : ', ');
      return shorten(de ? `${parts}. ${o.summary}` : `${parts}.`, 155);
    },
  };
}
const ALL = Object.fromEntries(Object.keys(LANGS).map((l) => [l, build(l)]));
export const inLang = (lang) => ALL[lang] ?? ALL.ar;
/** Texts and formats for the page at this address */
export const useLang = (url) => inLang(url.pathname.match(/^\/(fr|de)(?=\/|$)/)?.[1]);
/** Everything a region or profession may be searched by, in all languages */
export const findWords = (o) => [o.region, ...(REGIONS[o.region] ?? []), o.profession, job(o.profession)?.find].filter(Boolean).join(' ');
