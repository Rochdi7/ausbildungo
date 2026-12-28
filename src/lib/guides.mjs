// Guides, in all languages. Facts checked in December 2026 against the Aufenthaltsgesetz (§§ 2, 16a, 17, 18c, 20) and BIBB (minimum pay).
// CHECKED is shown on the page: change it only after checking the facts again. Every January: the minimum pay table.
// Blocks: 'text' = paragraph, [..] = list, {steps}, {note}, {head, rows} = table, {sectors} = pay table from our own offers. Links: [text](/path/), bold: **text**
export const CHECKED = '2026-12-28';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const inline = (s, url) => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\[([^\]]+)\]\((\/[^)]*)\)/g, (_, text, path) => `<a href="${url(path)}">${text}</a>`)
  .replace(/_([^_]+)_/g, '<bdi lang="de">$1</bdi>');
const guide = (slug, cover, texts) => ({ slug, cover, url: `/ratgeber/${slug}/`, ...texts });

export const GUIDES = [
  guide('ausbildung-in-deutschland', 'build', {
    ar: {
      title: 'ما هو الأوسبيلدونغ وكيف يعمل؟', seo: 'ما هو الأوسبيلدونغ (Ausbildung) في ألمانيا وكيف يعمل؟', short: 'تعلّم مهنة في شركة ومدرسة مع راتب شهري: المدة والأنواع والمراحل.',
      meta: 'شرح الأوسبيلدونغ في ألمانيا: تدريب مهني في الشركة والمدرسة مع راتب. المدة، الأنواع، فترة التجربة، العطلة، وموعد التقديم.',
      intro: 'الأوسبيلدونغ (_Ausbildung_) هو التدريب المهني الألماني. تتعلم مهنة في شركة حقيقية وتدرس في مدرسة مهنية، وفي النهاية تحصل على شهادة معترف بها.',
      parts: [
        ['النوعان الأساسيان', ['**التدريب المزدوج** (_duale Ausbildung_): تعمل في شركة وتدرس في المدرسة المهنية (_Berufsschule_). توقّع عقدًا مع الشركة وتتقاضى راتبًا من الشهر الأول.', '**التدريب المدرسي** (_schulische Ausbildung_): تدرس في مدرسة متخصصة مع فترات تطبيقية، وهو شائع في بعض مهن الصحة والتربية. لا يُدفع راتب دائمًا، فاسأل المدرسة قبل التسجيل.'], 'التمريض (_Pflegefachmann/-frau_) حالة خاصة: الدراسة في مدرسة، ومع ذلك تحصل على راتب من المستشفى أو دار الرعاية.'],
        ['المدة والبداية', 'تدوم معظم المهن من سنتين إلى ثلاث سنوات ونصف. تبدأ أغلب التدريبات في أغسطس أو سبتمبر، وكثير من الشركات يختار المتدربين قبل ذلك بأشهر طويلة، وأحيانًا قبل سنة. لذلك ابدأ مبكرًا، خصوصًا أنك تحتاج وقتًا للغة والفيزا.'],
        ['حقوقك أثناء التدريب', ['عقد مكتوب فيه المهنة والمدة والراتب والعطلة.', 'فترة تجربة من شهر إلى أربعة أشهر في التدريب المزدوج.', 'عطلة سنوية مدفوعة.', 'راتب لا يقل عن الحد الأدنى القانوني في التدريب المزدوج. راجع [دليل الراتب](/ratgeber/verguetung/).']],
        ['خطوات الطريق', { steps: ['اختر المهنة: قارن [المهن](/berufe/) من حيث الراتب والمدة وما تطلبه الشركات.', 'تعلّم الألمانية حتى مستوى B1 على الأقل.', 'جهّز [ملف التقديم](/ratgeber/bewerbung/) بالألمانية.', 'أرسل الطلبات واستعد للمقابلة، وغالبًا تكون عبر الفيديو.', 'بعد توقيع العقد اطلب [الفيزا](/ratgeber/visum/).'] }],
        ['ماذا بعد التدريب؟', 'بعد النجاح في الامتحان النهائي تصبح عاملًا مؤهلًا (_Fachkraft_). كثير من الشركات يوظّف متدربيه بعد التخرج، وتسمى هذه الخطوة _Übernahme_. ابحث عن هذه الكلمة في الإعلانات.'],
      ] },
    fr: {
      title: "C'est quoi une Ausbildung et comment ça marche ?", seo: "Ausbildung en Allemagne : c'est quoi, comment ça marche ?", short: 'Apprendre un métier en entreprise et à l’école, avec un salaire : durée, types, étapes.',
      meta: "L'Ausbildung expliquée : apprentissage en entreprise et à l'école avec salaire. Durée, types, période d'essai, congés et calendrier de candidature.",
      intro: "L'Ausbildung est la formation professionnelle allemande. Tu apprends un métier dans une vraie entreprise, tu suis des cours dans une école professionnelle et tu obtiens un diplôme reconnu.",
      parts: [
        ['Les deux formes', ["**En alternance** (_duale Ausbildung_) : tu travailles en entreprise et tu suis les cours de l'école professionnelle (_Berufsschule_). Tu signes un contrat avec l'entreprise et tu es payé dès le premier mois.", "**À l'école** (_schulische Ausbildung_) : tu étudies dans une école spécialisée avec des stages, surtout dans certains métiers de la santé et de l'éducation. Elle n'est pas toujours rémunérée : demande à l'école avant de t'inscrire."], "Les soins infirmiers (_Pflegefachmann/-frau_) sont un cas à part : les cours ont lieu à l'école, mais l'hôpital ou la maison de soins verse un salaire."],
        ['Durée et début', "La plupart des formations durent de deux ans à trois ans et demi. Elles commencent le plus souvent en août ou en septembre. Beaucoup d'entreprises choisissent leurs apprentis des mois à l'avance, parfois un an. Commence tôt : la langue et le visa prennent du temps."],
        ['Tes droits', ["Un contrat écrit avec le métier, la durée, le salaire et les congés.", "Une période d'essai d'un à quatre mois en alternance.", 'Des congés payés chaque année.', 'En alternance, un salaire au moins égal au minimum légal : voir le [guide du salaire](/ratgeber/verguetung/).']],
        ['Les étapes', { steps: ['Choisis un métier : compare les [métiers](/berufe/) selon le salaire, la durée et les attentes des entreprises.', "Apprends l'allemand jusqu'au niveau B1 au moins.", 'Prépare ton [dossier de candidature](/ratgeber/bewerbung/) en allemand.', "Envoie tes candidatures et prépare l'entretien, souvent en vidéo.", 'Une fois le contrat signé, demande le [visa](/ratgeber/visum/).'] }],
        ['Et après ?', "Après l'examen final, tu es un professionnel qualifié (_Fachkraft_). Beaucoup d'entreprises gardent leurs apprentis : c'est l'_Übernahme_. Cherche ce mot dans les annonces."],
      ] },
    de: {
      title: 'Was ist eine Ausbildung und wie läuft sie ab?', seo: 'Ausbildung in Deutschland: Ablauf, Dauer und Arten', short: 'Einen Beruf im Betrieb und in der Schule lernen, mit Gehalt: Dauer, Arten, Schritte.',
      meta: 'So funktioniert eine Ausbildung in Deutschland: dual oder schulisch, Dauer, Probezeit, Urlaub, Beginn und die Schritte bis zum Vertrag.',
      intro: 'In einer Ausbildung lernst du einen Beruf in einem Betrieb und in der Berufsschule. Am Ende steht ein anerkannter Abschluss.',
      parts: [
        ['Die zwei Formen', ['**Duale Ausbildung:** Du arbeitest im Betrieb und besuchst die Berufsschule. Du hast einen Vertrag mit dem Betrieb und bekommst ab dem ersten Monat Geld.', '**Schulische Ausbildung:** Du lernst an einer Fachschule mit Praxisphasen, zum Beispiel in manchen Gesundheits- und Erziehungsberufen. Sie wird nicht immer bezahlt. Frag vorher bei der Schule nach.'], 'Die Pflege ist ein Sonderfall: Der Unterricht findet an einer Schule statt, trotzdem zahlt die Klinik oder das Heim eine Vergütung.'],
        ['Dauer und Beginn', 'Die meisten Ausbildungen dauern zwei bis dreieinhalb Jahre und beginnen im August oder September. Viele Betriebe wählen ihre Azubis Monate vorher aus, manche schon ein Jahr früher. Wer aus dem Ausland kommt, braucht zusätzlich Zeit für Sprache und Visum.'],
        ['Deine Rechte', ['Ein schriftlicher Vertrag mit Beruf, Dauer, Vergütung und Urlaub.', 'Eine Probezeit von einem bis vier Monaten in der dualen Ausbildung.', 'Bezahlter Urlaub in jedem Jahr.', 'In der dualen Ausbildung mindestens die gesetzliche Mindestvergütung, siehe [Ratgeber Vergütung](/ratgeber/verguetung/).']],
        ['Schritt für Schritt', { steps: ['Beruf auswählen: [Berufe](/berufe/) nach Vergütung, Dauer und Anforderungen vergleichen.', 'Deutsch lernen, mindestens bis B1.', 'Die [Bewerbung](/ratgeber/bewerbung/) auf Deutsch vorbereiten.', 'Bewerbungen verschicken und das Gespräch üben, oft findet es per Video statt.', 'Nach der Unterschrift das [Visum](/ratgeber/visum/) beantragen.'] }],
        ['Und danach?', 'Nach der Abschlussprüfung bist du Fachkraft. Viele Betriebe behalten ihre Azubis, in Anzeigen steht dafür das Wort Übernahme.'],
      ] },
  }),
  guide('visum', 'auto', {
    ar: {
      title: 'فيزا الأوسبيلدونغ من المغرب والجزائر وتونس ومصر', seo: 'فيزا الأوسبيلدونغ: الشروط ومستوى اللغة والعمر', short: 'فيزا بعقد أو فيزا للبحث: مستوى اللغة والعمر والشهادة والعمل الإضافي.',
      meta: 'شروط فيزا الأوسبيلدونغ في ألمانيا للمغرب والجزائر وتونس ومصر: مستوى B1، العمر، الشهادة، العقد، العمل الإضافي، والإقامة بعد التدريب.',
      intro: 'من يأتي من المغرب أو الجزائر أو تونس أو مصر يحتاج إلى فيزا وطنية قبل السفر. هناك طريقان: فيزا بعقد تدريب جاهز، أو فيزا للبحث عن مكان تدريب.',
      parts: [
        ['مقارنة سريعة', { head: ['الشرط', 'بعقد تدريب', 'للبحث عن تدريب'], rows: [['المادة القانونية', '_§ 16a AufenthG_', '_§ 17 AufenthG_'], ['العقد', 'مطلوب', 'غير مطلوب'], ['اللغة الألمانية', 'B1 في العادة', 'B1'], ['العمر', 'حد 35 سنة خاص بفيزا البحث', 'أقل من 35 سنة'], ['الشهادة المدرسية', 'حسب المهنة والشركة', 'شهادة تفتح باب الجامعة، مثل البكالوريا أو الثانوية العامة'], ['المدة', 'مدة التدريب', 'حتى 9 أشهر'], ['العمل الإضافي', 'حتى 20 ساعة في الأسبوع', 'حتى 20 ساعة في الأسبوع، وعمل تجريبي مجموعه أسبوعان']] }],
        ['مستوى اللغة', 'يطلب القانون في التدريب المؤهل إثبات «معرفة كافية بالألمانية»، أي مستوى B1. لا يُطلب الإثبات إذا تحققت الجهة المدرِّبة من مستواك بنفسها، أو إذا كنت ستتعلم اللغة في دورة تحضيرية قبل التدريب. بعض المهن والمدارس يطلب B2، وخصوصًا في الصحة.', 'اسأل السفارة عن شهادات اللغة المقبولة وعن المدة المسموح بها منذ الامتحان.'],
        ['المال اللازم للمعيشة', 'يجب أن تثبت أن معيشتك مضمونة. راتب التدريب يُحتسب، وإذا لم يكفِ تحتاج إلى إثبات الفرق، مثلًا بحساب مغلق (_Sperrkonto_). في فيزا البحث لا يوجد راتب، فعليك إثبات المبلغ كاملًا.', { note: 'يتغير المبلغ المطلوب بانتظام ويختلف حسب نوع التدريب. لذلك لا نذكر رقمًا هنا: خذ الرقم الحالي من موقع السفارة الألمانية في بلدك.' }],
        ['الوثائق المعتادة', ['جواز سفر صالح وصور بيومترية.', 'عقد التدريب الموقّع (في فيزا البحث: ما يبيّن خطتك وطلباتك).', 'شهادة اللغة الألمانية.', 'الشهادات المدرسية مع ترجمة معتمدة إلى الألمانية.', 'السيرة الذاتية ورسالة الدافع.', 'إثبات المال والتأمين الصحي.'], 'هذه قائمة عامة. القائمة الملزمة هي قائمة السفارة المسؤولة عن مكان إقامتك، وقد تختلف من بلد إلى آخر.'],
        ['بعد التدريب', 'بعد النجاح يمكنك الحصول على إقامة للبحث عن عمل حتى 18 شهرًا. وعندما تجد عملًا مناسبًا تنتقل إلى إقامة العامل المؤهل. ومن أنهى تدريبًا في ألمانيا يمكنه طلب الإقامة الدائمة بعد سنتين من هذه الإقامة، مع 24 شهرًا من اشتراكات التقاعد ومستوى B1 وشروط أخرى.'],
        ['احذر من الوعود', 'لا أحد يستطيع أن يضمن لك الفيزا. القرار للسلطات الألمانية وحدها. لا تدفع لمن يعدك بفيزا مضمونة أو يبيعك عقد تدريب. اقرأ أيضًا [علامات الاحتيال](/ratgeber/bewerbung/).', 'هذا شرح عام وليس استشارة قانونية.'],
      ] },
    fr: {
      title: 'Visa Ausbildung depuis le Maroc, l’Algérie, la Tunisie et l’Égypte', seo: 'Visa Ausbildung : conditions, niveau d’allemand, âge', short: 'Visa avec contrat ou visa de recherche : langue, âge, diplôme, travail à côté.',
      meta: "Visa pour une Ausbildung en Allemagne depuis le Maroc, l'Algérie, la Tunisie ou l'Égypte : niveau B1, âge, diplôme, contrat, séjour après la formation.",
      intro: "Depuis le Maroc, l'Algérie, la Tunisie ou l'Égypte, il faut un visa national avant le départ. Il y a deux voies : le visa avec un contrat de formation, ou le visa pour chercher une place.",
      parts: [
        ['En bref', { head: ['Condition', 'Avec contrat', 'Pour chercher'], rows: [['Base légale', '_§ 16a AufenthG_', '_§ 17 AufenthG_'], ['Contrat', 'Exigé', 'Non exigé'], ['Allemand', 'B1 en règle générale', 'B1'], ['Âge', 'La limite de 35 ans vise le visa de recherche', 'Moins de 35 ans'], ['Diplôme scolaire', "Selon le métier et l'entreprise", "Un diplôme qui ouvre l'accès à l'université, comme le baccalauréat"], ['Durée', 'Celle de la formation', "Jusqu'à 9 mois"], ['Travail à côté', "Jusqu'à 20 heures par semaine", "Jusqu'à 20 heures par semaine, plus deux semaines d'essai au total"]] }],
        ["Le niveau d'allemand", "Pour une formation qualifiante, la loi demande des « connaissances suffisantes », c'est-à-dire le niveau B1. La preuve n'est pas demandée si l'établissement de formation a vérifié ton niveau lui-même, ou si tu apprends la langue dans un cours préparatoire. Certains métiers et écoles exigent B2, surtout dans la santé.", "Demande à l'ambassade quels certificats elle accepte et de quand ils peuvent dater."],
        ["L'argent pour vivre", "Tu dois prouver que tes dépenses sont couvertes. Le salaire de l'apprentissage compte. S'il ne suffit pas, il faut prouver la différence, par exemple avec un compte bloqué (_Sperrkonto_). Avec le visa de recherche, sans salaire, tu dois prouver le montant entier.", { note: "Le montant change régulièrement et dépend du type de formation. Nous n'indiquons donc pas de chiffre : prends le montant actuel sur le site de l'ambassade d'Allemagne de ton pays." }],
        ['Les documents habituels', ["Passeport valide et photos biométriques.", 'Contrat de formation signé (visa de recherche : ton projet et tes candidatures).', "Certificat d'allemand.", 'Diplômes scolaires avec traduction assermentée en allemand.', 'CV et lettre de motivation.', "Preuve des moyens financiers et de l'assurance maladie."], "Cette liste est générale. Seule compte la liste de l'ambassade responsable de ton lieu de résidence ; elle peut changer d'un pays à l'autre."],
        ['Après la formation', "Une fois diplômé, tu peux obtenir un titre de séjour de 18 mois au plus pour chercher un emploi. Avec un emploi adapté, tu passes au titre de professionnel qualifié. Avec une formation réussie en Allemagne, tu peux demander la résidence permanente après deux ans de ce titre, avec 24 mois de cotisations retraite, le niveau B1 et d'autres conditions."],
        ['Attention aux promesses', "Personne ne peut garantir un visa : seules les autorités allemandes décident. Ne paie jamais quelqu'un qui promet un visa ou vend un contrat. Lis aussi les [signes d'arnaque](/ratgeber/bewerbung/).", "Ces explications sont générales et ne remplacent pas un conseil juridique."],
      ] },
    de: {
      title: 'Visum für die Ausbildung: Voraussetzungen', seo: 'Ausbildungsvisum: Voraussetzungen, Deutschniveau, Alter', short: 'Visum mit Vertrag oder zur Suche: Sprache, Alter, Schulabschluss, Nebenjob.',
      meta: 'Visum für eine Ausbildung in Deutschland aus Marokko, Algerien, Tunesien oder Ägypten: B1, Alter, Schulabschluss, Vertrag und Aufenthalt danach.',
      intro: 'Wer aus Marokko, Algerien, Tunesien oder Ägypten kommt, braucht vor der Reise ein nationales Visum. Es gibt zwei Wege: mit einem Ausbildungsvertrag oder zur Suche nach einem Ausbildungsplatz.',
      parts: [
        ['Beide Wege im Vergleich', { head: ['Voraussetzung', 'Mit Vertrag', 'Zur Suche'], rows: [['Gesetz', '§ 16a AufenthG', '§ 17 AufenthG'], ['Vertrag', 'nötig', 'nicht nötig'], ['Deutsch', 'in der Regel B1', 'B1'], ['Alter', 'Die Grenze von 35 Jahren gilt für das Suchvisum', 'unter 35 Jahre'], ['Schulabschluss', 'je nach Beruf und Betrieb', 'Abschluss, der zum Studium berechtigt'], ['Dauer', 'so lange wie die Ausbildung', 'bis zu 9 Monate'], ['Nebenjob', 'bis zu 20 Stunden pro Woche', 'bis zu 20 Stunden pro Woche, dazu insgesamt zwei Wochen Probearbeit']] }],
        ['Deutschkenntnisse', 'Für eine qualifizierte Ausbildung verlangt das Gesetz ausreichende Deutschkenntnisse, also B1. Der Nachweis entfällt, wenn die Bildungseinrichtung das Niveau selbst geprüft hat oder ein vorbereitender Deutschkurs geplant ist. Manche Berufe und Schulen verlangen B2, vor allem im Gesundheitsbereich.', 'Welche Zertifikate gelten und wie alt sie sein dürfen, sagt die Botschaft.'],
        ['Geld zum Leben', 'Der Lebensunterhalt muss gesichert sein. Die Ausbildungsvergütung zählt mit. Reicht sie nicht, muss der Rest nachgewiesen werden, etwa mit einem Sperrkonto. Beim Suchvisum gibt es keine Vergütung, dort ist der volle Betrag nachzuweisen.', { note: 'Der Betrag ändert sich regelmäßig und hängt von der Art der Ausbildung ab. Darum steht hier keine Zahl: Den aktuellen Wert nennt die deutsche Botschaft in deinem Land.' }],
        ['Übliche Unterlagen', ['Gültiger Pass und biometrische Fotos.', 'Unterschriebener Ausbildungsvertrag (Suchvisum: dein Plan und deine Bewerbungen).', 'Sprachzertifikat.', 'Schulzeugnisse mit beglaubigter Übersetzung.', 'Lebenslauf und Motivationsschreiben.', 'Nachweis über Geld und Krankenversicherung.'], 'Das ist eine allgemeine Liste. Verbindlich ist die Liste der Botschaft, die für deinen Wohnort zuständig ist.'],
        ['Nach der Ausbildung', 'Mit dem Abschluss kannst du eine Aufenthaltserlaubnis zur Arbeitssuche für bis zu 18 Monate bekommen. Mit einer passenden Stelle folgt der Aufenthalt als Fachkraft. Wer die Ausbildung in Deutschland abgeschlossen hat, kann nach zwei Jahren mit diesem Titel eine Niederlassungserlaubnis beantragen, unter anderem mit 24 Monaten Rentenbeiträgen und B1.'],
        ['Vorsicht bei Versprechen', 'Niemand kann ein Visum garantieren, darüber entscheiden nur die deutschen Behörden. Zahle niemandem Geld, der ein sicheres Visum verspricht oder Verträge verkauft. Mehr dazu bei den [Warnzeichen](/ratgeber/bewerbung/).', 'Dieser Text ist eine allgemeine Erklärung und keine Rechtsberatung.'],
      ] },
  }),
  guide('verguetung', 'office', {
    ar: {
      title: 'كم راتب الأوسبيلدونغ في ألمانيا؟', seo: 'راتب الأوسبيلدونغ في ألمانيا 2027 حسب المجال', short: 'الحد الأدنى في 2027 ورواتب السنة الأولى حسب المجال من عروض حقيقية.',
      meta: 'راتب الأوسبيلدونغ في ألمانيا: الحد الأدنى القانوني لسنة 2027، ورواتب السنة الأولى حسب المجال من عروض حقيقية، وما يبقى بعد الخصومات.',
      intro: 'يختلف الراتب حسب المهنة والشركة والولاية، ويرتفع كل سنة من سنوات التدريب. هنا الحد الأدنى القانوني، ثم أرقام من العروض المنشورة على موقعنا.',
      parts: [
        ['الحد الأدنى القانوني', 'في التدريب المزدوج يحدد القانون أقل راتب شهري قبل الخصومات. الرقم المهم هو سنة بداية التدريب:', { head: ['سنة التدريب', 'لمن يبدأ في 2027'], rows: [['الأولى', '764 €'], ['الثانية', '902 €'], ['الثالثة', '1.031 €'], ['الرابعة', '1.070 €']] }, 'لمن بدأ في 2026 كان الحد الأدنى في السنة الأولى 724 €. قد تسمح الاتفاقيات الجماعية في بعض القطاعات بأرقام مختلفة، ولا يسري هذا الحد على التدريب المدرسي.'],
        ['الراتب في السنة الأولى حسب المجال', 'الوسيط من العروض التي ذكرت الراتب على موقعنا: نصف العروض يدفع هذا المبلغ أو أكثر.', { sectors: ['المجال', 'في الشهر', 'عدد العروض'] }, { note: 'كثير من هذه العروض من البلديات والمؤسسات العمومية، وهي تدفع غالبًا أكثر من الورشات الصغيرة. لذلك قد تجد عروضًا بأقل من ذلك.' }],
        ['ما يبقى لك: من الإجمالي إلى الصافي', 'الأرقام في الإعلانات إجمالية (_brutto_). تُخصم منها اشتراكات التأمين الصحي والتقاعد والبطالة والرعاية، أي نحو الخمس. ضريبة الدخل تكون في الغالب صغيرة أو صفرًا مع رواتب التدريب. ما يصل إلى حسابك هو الصافي (_netto_).'],
        ['مزايا تستحق الانتباه', ['منحة سنوية: _Weihnachtsgeld_ أو _Jahressonderzahlung_.', 'المساعدة في التنقل: _Jobticket_ أو _Fahrtkostenzuschuss_.', 'سكن للمتدربين: _Wohnheim_ أو _Unterkunft_.', 'مساهمة في الادخار: _vermögenswirksame Leistungen_.']],
        ['كيف تقارن بين عرضين؟', 'لا تنظر إلى الراتب وحده. إيجار الغرفة في ميونخ أعلى بكثير منه في بلدة صغيرة، وقد يبقى لك أكثر من راتب أقل. قارن [المدن](/orte/) و[المهن](/berufe/)، أو [رتّب العروض حسب الراتب](/suche/?sort=pay).'],
      ] },
    fr: {
      title: 'Quel salaire pendant une Ausbildung en Allemagne ?', seo: 'Salaire Ausbildung en Allemagne 2027 par domaine', short: 'Le minimum légal 2027 et les salaires de 1re année par domaine, tirés de vraies offres.',
      meta: "Salaire d'une Ausbildung en Allemagne : minimum légal 2027, salaires de 1re année par domaine tirés de vraies offres, et ce qui reste en net.",
      intro: "Le salaire dépend du métier, de l'entreprise et de la région, et il augmente chaque année. Voici le minimum légal, puis les chiffres des offres publiées sur notre site.",
      parts: [
        ['Le minimum légal', "En alternance, la loi fixe un salaire mensuel brut minimum. C'est l'année de début de la formation qui compte :", { head: ['Année de formation', 'Début en 2027'], rows: [['1re', '764 €'], ['2e', '902 €'], ['3e', '1 031 €'], ['4e', '1 070 €']] }, "Pour un début en 2026, le minimum de la 1re année était de 724 €. Des conventions collectives peuvent prévoir d'autres montants, et ce minimum ne s'applique pas aux formations scolaires."],
        ['Salaire de 1re année par domaine', "Médiane des offres de notre site qui indiquent le salaire : la moitié paie ce montant ou plus.", { sectors: ['Domaine', 'Par mois', "Nombre d'offres"] }, { note: "Beaucoup de ces offres viennent de communes et d'organismes publics, qui paient souvent mieux que les petits ateliers. Tu verras donc aussi des salaires plus bas." }],
        ['Du brut au net', "Les annonces indiquent le brut (_brutto_). On en retire les cotisations santé, retraite, chômage et dépendance, soit environ un cinquième. L'impôt est le plus souvent faible ou nul avec un salaire d'apprenti. Ce qui arrive sur ton compte est le net (_netto_)."],
        ['Les avantages à repérer', ['Prime annuelle : _Weihnachtsgeld_ ou _Jahressonderzahlung_.', 'Aide au transport : _Jobticket_ ou _Fahrtkostenzuschuss_.', 'Logement pour apprentis : _Wohnheim_ ou _Unterkunft_.', "Aide à l'épargne : _vermögenswirksame Leistungen_."]],
        ['Comparer deux offres', "Ne regarde pas que le salaire. Une chambre coûte bien plus cher à Munich que dans une petite ville : avec un salaire plus bas, il peut te rester plus. Compare les [villes](/orte/) et les [métiers](/berufe/), ou [trie les offres par salaire](/suche/?sort=pay)."],
      ] },
    de: {
      title: 'Wie viel verdient man in der Ausbildung?', seo: 'Ausbildungsvergütung 2027: Minimum und Bereiche', short: 'Mindestvergütung 2027 und Vergütung im 1. Jahr nach Bereich, aus echten Angeboten.',
      meta: 'Ausbildungsvergütung: gesetzliches Minimum 2027, Vergütung im 1. Jahr nach Bereich aus echten Angeboten und was netto übrig bleibt.',
      intro: 'Die Vergütung hängt von Beruf, Betrieb und Region ab und steigt mit jedem Ausbildungsjahr. Hier stehen das gesetzliche Minimum und Zahlen aus den Angeboten auf unserer Seite.',
      parts: [
        ['Die Mindestvergütung', 'In der dualen Ausbildung gilt ein gesetzliches Minimum, brutto im Monat. Entscheidend ist, wann die Ausbildung beginnt:', { head: ['Ausbildungsjahr', 'Beginn 2027'], rows: [['1. Jahr', '764 €'], ['2. Jahr', '902 €'], ['3. Jahr', '1.031 €'], ['4. Jahr', '1.070 €']] }, 'Bei Beginn 2026 lag das Minimum im ersten Jahr bei 724 €. Tarifverträge können andere Beträge vorsehen, und für schulische Ausbildungen gilt es nicht.'],
        ['Vergütung im 1. Jahr nach Bereich', 'Median der Angebote auf unserer Seite, die eine Vergütung nennen: Die Hälfte zahlt so viel oder mehr.', { sectors: ['Bereich', 'Im Monat', 'Angebote'] }, { note: 'Viele dieser Angebote kommen von Kommunen und öffentlichen Einrichtungen, die oft mehr zahlen als kleine Betriebe. Es gibt also auch niedrigere Vergütungen.' }],
        ['Brutto und netto', 'In Anzeigen steht der Bruttobetrag. Davon gehen Beiträge für Kranken-, Renten-, Arbeitslosen- und Pflegeversicherung ab, zusammen etwa ein Fünftel. Lohnsteuer fällt bei Ausbildungsvergütungen meist kaum oder gar nicht an.'],
        ['Darauf lohnt es sich zu achten', ['Weihnachtsgeld oder Jahressonderzahlung', 'Jobticket oder Fahrtkostenzuschuss', 'Wohnheim oder Unterkunft', 'Vermögenswirksame Leistungen']],
        ['Zwei Angebote vergleichen', 'Schau nicht nur auf die Vergütung. Ein Zimmer in München kostet weit mehr als in einer Kleinstadt, dort kann am Ende mehr übrig bleiben. Vergleiche [Orte](/orte/) und [Berufe](/berufe/) oder [sortiere die Angebote nach Vergütung](/suche/?sort=pay).'],
      ] },
  }),
  guide('bewerbung', 'design', {
    ar: {
      title: 'ملف التقديم على الأوسبيلدونغ خطوة بخطوة', seo: 'التقديم على الأوسبيلدونغ: السيرة والرسالة والوثائق', short: 'السيرة الذاتية ورسالة التقديم والوثائق، وكلمات الإعلانات، وعلامات الاحتيال.',
      meta: 'كيف تقدّم على الأوسبيلدونغ في ألمانيا: السيرة الذاتية، رسالة التقديم، الوثائق، معنى كلمات الإعلانات الألمانية، وعلامات الاحتيال.',
      intro: 'الشركات الألمانية تقرأ الملف قبل أن تتحدث إليك. ملف قصير وواضح وبلا أخطاء أفضل من عشرين طلبًا متشابهًا.',
      parts: [
        ['ما يحتويه الملف', ['**رسالة التقديم** (_Anschreiben_): صفحة واحدة موجهة إلى هذه الشركة بالذات.', '**السيرة الذاتية** (_Lebenslauf_): صفحة أو صفحتان، جدول مرتب من الأحدث إلى الأقدم.', '**الشهادات** (_Zeugnisse_): المدرسة والتدريبات القصيرة، مع ترجمة إلى الألمانية.', '**شهادة اللغة** (_Sprachzertifikat_).'], 'اجمع كل شيء في ملف PDF واحد، وسمّه باسمك واسم المهنة.'],
        ['رسالة التقديم: ثلاث فقرات تكفي', { steps: ['لماذا هذه المهنة وهذه الشركة؟ اذكر شيئًا محددًا من الإعلان.', 'ماذا تعرف وماذا جربت؟ تدريب، عمل، مشروع، هواية قريبة من المهنة.', 'متى تستطيع أن تبدأ، وما مستواك في الألمانية، وأنك تتطلع إلى مقابلة.'] }, 'جملة بداية بسيطة: _„Sehr geehrte Damen und Herren, ich möchte den Beruf Mechatroniker lernen, weil ich gern Maschinen repariere.“_ غيّرها لتناسب مهنتك وسببك أنت، وإذا ذكر الإعلان اسم الشخص المسؤول فاكتب اسمه.'],
        ['افهم الإعلان الألماني', { head: ['الكلمة الألمانية', 'المعنى'], rows: [['_Ausbildungsbeginn_', 'بداية التدريب'], ['_Bewerbungsfrist_', 'آخر أجل للتقديم'], ['_Voraussetzungen_ / _Dein Profil_', 'الشروط'], ['_Aufgaben_', 'المهام'], ['_Wir bieten_', 'ما تقدمه الشركة'], ['_Mittlere Reife_', 'شهادة بعد نحو 10 سنوات دراسة'], ['_Hauptschulabschluss_', 'شهادة بعد نحو 9 سنوات دراسة'], ['_Übernahme_', 'التوظيف بعد التدريب'], ['_m/w/d_', 'العرض للجميع: رجل، امرأة، جنس آخر']] }, 'يمكنك التدرب على نصوص حقيقية في [عروض الموقع](/ausbildungen/).'],
        ['المقابلة', ['جهّز تعريفًا بنفسك بالألمانية في دقيقة واحدة.', 'اقرأ موقع الشركة واعرف ماذا تنتج أو تقدم.', 'حضّر سؤالين، مثلًا عن المدرسة المهنية أو المساعدة في السكن.', 'في مقابلات الفيديو جرّب الصوت والكاميرا والإنترنت قبل الموعد.']],
        ['علامات الاحتيال', ['يُطلب منك دفع مال مقابل عقد التدريب. في التدريب المزدوج، الاتفاق على أن يدفع المتدرب مقابل تدريبه باطل قانونًا.', 'وعد بفيزا مضمونة أو «عقد في أسبوع».', 'لا عنوان واضحًا للشركة، أو بريد إلكتروني لا يشبه اسمها.', 'يُطلب جواز السفر أو بيانات البنك قبل أي مقابلة.'], 'عند الشك اتصل بالشركة مباشرة على الرقم الموجود في موقعها الرسمي، لا على الرقم الذي أرسله لك الوسيط.', 'الخطوة التالية بعد العقد: [الفيزا](/ratgeber/visum/).'],
      ] },
    fr: {
      title: 'Candidature Ausbildung étape par étape', seo: 'Candidature Ausbildung : CV, lettre et documents', short: 'CV, lettre et documents, mots des annonces allemandes et signes d’arnaque.',
      meta: "Postuler à une Ausbildung en Allemagne : CV, lettre de motivation, documents, vocabulaire des annonces allemandes et signes d'arnaque.",
      intro: "Les entreprises allemandes lisent le dossier avant de te parler. Un dossier court, clair et sans fautes vaut mieux que vingt candidatures identiques.",
      parts: [
        ['Le contenu du dossier', ["**La lettre** (_Anschreiben_) : une page, écrite pour cette entreprise.", '**Le CV** (_Lebenslauf_) : une ou deux pages, du plus récent au plus ancien.', '**Les diplômes et attestations** (_Zeugnisse_) : école et stages, traduits en allemand.', "**Le certificat d'allemand** (_Sprachzertifikat_)."], 'Réunis le tout dans un seul PDF qui porte ton nom et le métier.'],
        ['La lettre en trois paragraphes', { steps: ["Pourquoi ce métier et cette entreprise ? Cite un détail de l'annonce.", 'Que sais-tu faire ? Stage, travail, projet ou loisir proche du métier.', "Quand peux-tu commencer, quel est ton niveau d'allemand, et ton envie d'un entretien."] }, "Un début simple : _„Sehr geehrte Damen und Herren, ich möchte den Beruf Mechatroniker lernen, weil ich gern Maschinen repariere.“_ Adapte-le à ton métier et à ta raison. Si l'annonce nomme une personne, écris-lui directement."],
        ["Comprendre l'annonce", { head: ['Mot allemand', 'Sens'], rows: [['_Ausbildungsbeginn_', 'Début de la formation'], ['_Bewerbungsfrist_', 'Date limite'], ['_Voraussetzungen_ / _Dein Profil_', 'Conditions'], ['_Aufgaben_', 'Missions'], ['_Wir bieten_', "Ce qu'offre l'entreprise"], ['_Mittlere Reife_', 'Diplôme après environ 10 ans de scolarité'], ['_Hauptschulabschluss_', 'Diplôme après environ 9 ans de scolarité'], ['_Übernahme_', 'Embauche après la formation'], ['_m/w/d_', 'Ouvert à tous : homme, femme, autre']] }, 'Entraîne-toi sur de vrais textes dans les [offres du site](/ausbildungen/).'],
        ["L'entretien", ['Prépare une présentation d’une minute en allemand.', "Lis le site de l'entreprise : que fait-elle ?", "Prépare deux questions, par exemple sur l'école professionnelle ou l'aide au logement.", 'En vidéo, teste le son, la caméra et la connexion avant.']],
        ["Signes d'arnaque", ["On te demande de l'argent pour un contrat. En alternance, un accord qui fait payer l'apprenti pour sa formation est nul selon la loi.", 'On te promet un visa garanti ou « un contrat en une semaine ».', "L'adresse de l'entreprise manque, ou l'e-mail ne correspond pas à son nom.", 'On te demande passeport ou données bancaires avant tout entretien.'], "En cas de doute, appelle l'entreprise au numéro de son site officiel, pas à celui donné par l'intermédiaire.", 'Étape suivante, une fois le contrat signé : le [visa](/ratgeber/visum/).'],
      ] },
    de: {
      title: 'Bewerbung um eine Ausbildung Schritt für Schritt', seo: 'Bewerbung Ausbildung: Anschreiben, Lebenslauf, Tipps', short: 'Anschreiben, Lebenslauf, Unterlagen, Gespräch und Warnzeichen für Betrug.',
      meta: 'Bewerbung um einen Ausbildungsplatz: Anschreiben, Lebenslauf, Zeugnisse, Vorstellungsgespräch und Warnzeichen für unseriöse Angebote.',
      intro: 'Betriebe lesen zuerst die Unterlagen. Eine kurze, klare und fehlerfreie Bewerbung bringt mehr als zwanzig gleiche.',
      parts: [
        ['Das gehört hinein', ['**Anschreiben:** eine Seite, genau für diesen Betrieb.', '**Lebenslauf:** ein bis zwei Seiten, das Neueste zuerst.', '**Zeugnisse:** Schule und Praktika, bei Bedarf mit Übersetzung.', '**Sprachzertifikat,** wenn Deutsch nicht deine Muttersprache ist.'], 'Fasse alles in einer PDF-Datei mit deinem Namen und dem Beruf zusammen.'],
        ['Das Anschreiben in drei Absätzen', { steps: ['Warum dieser Beruf und dieser Betrieb? Nenne etwas Konkretes aus der Anzeige.', 'Was kannst du schon? Praktikum, Job, Projekt oder Hobby mit Bezug zum Beruf.', 'Wann kannst du anfangen? Schließe mit dem Wunsch nach einem Gespräch.'] }, 'Ein einfacher Anfang: „Sehr geehrte Damen und Herren, ich möchte den Beruf Mechatroniker lernen, weil ich gern Maschinen repariere.“ Passe ihn an deinen Beruf und deinen Grund an. Nennt die Anzeige eine Ansprechperson, sprich sie mit Namen an.'],
        ['Die Anzeige richtig lesen', { head: ['Begriff', 'Bedeutung'], rows: [['Bewerbungsfrist', 'Bis dahin muss die Bewerbung da sein'], ['Mittlere Reife', 'Abschluss nach etwa 10 Schuljahren'], ['Hauptschulabschluss', 'Abschluss nach etwa 9 Schuljahren'], ['Übernahme', 'Weiterbeschäftigung nach der Ausbildung'], ['m/w/d', 'männlich, weiblich, divers']] }, 'Echte Texte zum Üben findest du bei den [Angeboten](/ausbildungen/).'],
        ['Das Gespräch', ['Übe eine Vorstellung von einer Minute.', 'Lies die Website des Betriebs: Was macht er?', 'Überlege dir zwei Fragen, zum Beispiel zur Berufsschule oder zur Wohnungssuche.', 'Teste bei Videogesprächen vorher Ton, Kamera und Verbindung.']],
        ['Warnzeichen', ['Du sollst für einen Vertrag Geld zahlen. In der dualen Ausbildung ist eine Vereinbarung nichtig, nach der Azubis für ihre Ausbildung zahlen.', 'Jemand verspricht ein sicheres Visum oder einen Vertrag in einer Woche.', 'Die Adresse des Betriebs fehlt oder die E-Mail passt nicht zum Namen.', 'Pass oder Bankdaten werden vor jedem Gespräch verlangt.'], 'Ruf im Zweifel den Betrieb unter der Nummer von seiner eigenen Website an.', 'Nach dem Vertrag kommt für viele das [Visum](/ratgeber/visum/).'],
      ] },
  }),
];

/** Short answers for the home page. The facts come from the guides above: check and change them together. */
export const FAQ = {
  ar: [
    ['ما هو الأوسبيلدونغ؟', 'الأوسبيلدونغ (_Ausbildung_) هو التدريب المهني الألماني: تتعلم مهنة في شركة وفي مدرسة مهنية، وتحصل في النهاية على شهادة معترف بها. تدوم معظم المهن من سنتين إلى ثلاث سنوات ونصف. [كيف يعمل الأوسبيلدونغ](/ratgeber/ausbildung-in-deutschland/)'],
    ['ما الحد الأدنى لراتب الأوسبيلدونغ؟', 'في التدريب المزدوج لا يقل الراتب في السنة الأولى عن 764 € في الشهر قبل الخصومات لمن يبدأ في 2027. كثير من الشركات تدفع أكثر، ويرتفع الراتب كل سنة. [الرواتب حسب المجال](/ratgeber/verguetung/)'],
    ['ما مستوى اللغة الألمانية المطلوب؟', 'مستوى B1 في العادة. بعض المهن والمدارس يطلب B2، وخصوصًا في الصحة. [شروط اللغة والفيزا](/ratgeber/visum/)'],
    ['هل أحتاج إلى فيزا من المغرب أو الجزائر أو تونس أو مصر؟', 'نعم، تحتاج إلى فيزا وطنية قبل السفر. هناك فيزا لمن لديه عقد تدريب، وفيزا للبحث عن مكان تدريب لمن هو أقل من 35 سنة. [فيزا الأوسبيلدونغ](/ratgeber/visum/)'],
    ['متى أقدّم طلبي؟', 'تبدأ أغلب التدريبات في أغسطس أو سبتمبر، وكثير من الشركات يختار المتدربين قبل ذلك بأشهر، وأحيانًا قبل سنة. ابدأ مبكرًا لأن اللغة والفيزا تحتاجان وقتًا. [ملف التقديم](/ratgeber/bewerbung/)'],
    ['هل أدفع مقابل عقد التدريب؟', 'لا. في التدريب المزدوج، الاتفاق على أن يدفع المتدرب مقابل تدريبه باطل قانونًا، ولا أحد يستطيع أن يضمن لك الفيزا. [علامات الاحتيال](/ratgeber/bewerbung/)'],
  ],
  fr: [
    ["C'est quoi une Ausbildung ?", "C'est la formation professionnelle allemande : tu apprends un métier en entreprise et à l'école professionnelle, et tu obtiens un diplôme reconnu. La plupart durent de deux ans à trois ans et demi. [Comment ça marche](/ratgeber/ausbildung-in-deutschland/)"],
    ['Quel est le salaire minimum pendant une Ausbildung ?', "En alternance, au moins 764 € brut par mois la première année pour un début en 2027. Beaucoup d'entreprises paient plus, et le salaire augmente chaque année. [Salaires par domaine](/ratgeber/verguetung/)"],
    ["Quel niveau d'allemand faut-il ?", 'En règle générale B1. Certains métiers et écoles exigent B2, surtout dans la santé. [Langue et visa](/ratgeber/visum/)'],
    ["Faut-il un visa depuis le Maroc, l'Algérie, la Tunisie ou l'Égypte ?", "Oui, un visa national avant le départ. Il existe un visa avec contrat de formation et un visa pour chercher une place, réservé aux moins de 35 ans. [Visa Ausbildung](/ratgeber/visum/)"],
    ['Quand postuler ?', "La plupart des formations commencent en août ou en septembre, et beaucoup d'entreprises choisissent leurs apprentis des mois à l'avance, parfois un an. Commence tôt : la langue et le visa prennent du temps. [Dossier de candidature](/ratgeber/bewerbung/)"],
    ['Faut-il payer pour un contrat ?', "Non. En alternance, un accord qui fait payer l'apprenti pour sa formation est nul selon la loi, et personne ne peut garantir un visa. [Signes d'arnaque](/ratgeber/bewerbung/)"],
  ],
  de: [
    ['Was ist eine Ausbildung?', 'Du lernst einen Beruf im Betrieb und in der Berufsschule und machst am Ende einen anerkannten Abschluss. Die meisten Ausbildungen dauern zwei bis dreieinhalb Jahre. [Ablauf und Arten](/ratgeber/ausbildung-in-deutschland/)'],
    ['Wie hoch ist die Ausbildungsvergütung mindestens?', 'In der dualen Ausbildung mindestens 764 € brutto im Monat im ersten Jahr, wenn sie 2027 beginnt. Viele Betriebe zahlen mehr, und die Vergütung steigt jedes Jahr. [Vergütung nach Bereich](/ratgeber/verguetung/)'],
    ['Welches Deutschniveau brauche ich?', 'In der Regel B1. Manche Berufe und Schulen verlangen B2, vor allem im Gesundheitsbereich. [Sprache und Visum](/ratgeber/visum/)'],
    ['Brauche ich ein Visum aus Marokko, Algerien, Tunesien oder Ägypten?', 'Ja, ein nationales Visum vor der Reise. Es gibt eines mit Ausbildungsvertrag und eines zur Suche nach einem Ausbildungsplatz, das nur für Menschen unter 35 Jahren gilt. [Ausbildungsvisum](/ratgeber/visum/)'],
    ['Wann soll ich mich bewerben?', 'Die meisten Ausbildungen beginnen im August oder September. Viele Betriebe wählen ihre Azubis Monate vorher aus, manche schon ein Jahr früher. [Bewerbung Schritt für Schritt](/ratgeber/bewerbung/)'],
    ['Muss ich für einen Vertrag bezahlen?', 'Nein. In der dualen Ausbildung ist eine Vereinbarung nichtig, nach der Azubis für ihre Ausbildung zahlen, und niemand kann ein Visum garantieren. [Warnzeichen](/ratgeber/bewerbung/)'],
  ],
};
