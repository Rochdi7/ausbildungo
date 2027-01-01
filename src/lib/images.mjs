// What the pictures show, in each language: alt texts, captions and descriptions. Describe only what is really in the picture.
// Drawings of the trades (scripts/covers.mjs)
export const COVERS = {
  auto: { ar: 'رسم لسيارتين وشاحنة صفراء على الطريق', fr: 'Dessin de deux voitures et d’un camion jaune sur la route', de: 'Zeichnung: zwei Autos und ein gelber Lastwagen auf der Straße' },
  build: { ar: 'رسم لورشة بناء فيها رافعة وجدار من الطوب', fr: 'Dessin d’un chantier avec une grue et un mur de briques', de: 'Zeichnung: Baustelle mit Kran und Ziegelmauer' },
  care: { ar: 'رسم لدبّ لعبة ومكعبات أطفال ملوّنة', fr: 'Dessin d’un ours en peluche et de cubes pour enfants', de: 'Zeichnung: Teddybär und bunte Bauklötze' },
  city: { ar: 'رسم لأبنية مدينة مضاءة النوافذ', fr: 'Dessin d’une ville aux fenêtres éclairées', de: 'Zeichnung: Stadt mit beleuchteten Fenstern' },
  design: { ar: 'رسم لقلم ولوحة ألوان وصورة في إطار', fr: 'Dessin d’un crayon, d’une palette de couleurs et d’une image', de: 'Zeichnung: Stift, Farbpalette und gerahmtes Bild' },
  electric: { ar: 'رسم لأعمدة كهرباء وخطوط توتر عالٍ', fr: 'Dessin de pylônes et de lignes électriques', de: 'Zeichnung: Strommasten mit Hochspannungsleitungen' },
  food: { ar: 'رسم لخبز وقدر ساخن وقبعة طبّاخ', fr: 'Dessin d’un pain, d’une marmite fumante et d’une toque de cuisinier', de: 'Zeichnung: Brot, dampfender Topf und Kochmütze' },
  health: { ar: 'رسم لسماعة طبيب وصليب أحمر ودواء', fr: 'Dessin d’un stéthoscope, d’une croix rouge et d’un médicament', de: 'Zeichnung: Stethoskop, rotes Kreuz und Tablette' },
  lab: { ar: 'رسم لأنابيب اختبار ومجهر في مختبر', fr: 'Dessin d’éprouvettes et d’un microscope de laboratoire', de: 'Zeichnung: Reagenzgläser und Mikroskop im Labor' },
  logistics: { ar: 'رسم لرافعة شوكية وصناديق في مستودع', fr: 'Dessin d’un chariot élévateur et de cartons dans un entrepôt', de: 'Zeichnung: Gabelstapler und Kartons im Lager' },
  metal: { ar: 'رسم لتروس ومطرقة على سندان', fr: 'Dessin d’engrenages et d’un marteau sur une enclume', de: 'Zeichnung: Zahnräder und Hammer auf einem Amboss' },
  nature: { ar: 'رسم لأشجار وأزهار بين التلال', fr: 'Dessin d’arbres et de fleurs dans les collines', de: 'Zeichnung: Bäume und Blumen zwischen Hügeln' },
  office: { ar: 'رسم لمبنى إداري ووثائق وملفات', fr: 'Dessin d’un bâtiment administratif, de documents et de classeurs', de: 'Zeichnung: Amtsgebäude, Unterlagen und Aktenordner' },
  shop: { ar: 'رسم لمتجرين وأكياس تسوّق', fr: 'Dessin de deux magasins et de sacs de courses', de: 'Zeichnung: zwei Geschäfte und Einkaufstaschen' },
  tech: { ar: 'رسم لحاسوب محمول وخادم وشيفرة برمجية', fr: 'Dessin d’un ordinateur portable, d’un serveur et de code', de: 'Zeichnung: Laptop, Server und Programmcode' },
};

// Photos of the guides (scripts/articles.mjs): [what the photo shows, caption under it]
export const PHOTOS = {
  telc: {
    ar: ['قلم حبر يكتب على ورقة مسطّرة', 'امتحانات telc ما زالت تُنظَّم في المغرب وتونس، لكن قسم التأشيرات في الرباط لا يعتمد على الشهادة وحدها.'],
    fr: ['Stylo-plume qui écrit sur une feuille lignée', 'Les examens telc continuent au Maroc et en Tunisie, mais le service des visas de Rabat ne se fie plus au seul certificat.'],
    de: ['Füller schreibt auf liniertes Papier', 'telc-Prüfungen gibt es in Marokko und Tunesien weiter, doch die Visastelle in Rabat verlässt sich nicht allein auf das Zertifikat.'],
  },
  ausbildung: {
    ar: ['أدوات يدوية مرتّبة على جدار ورشة نجارة', 'في الأوسبيلدونغ تتعلم المهنة في شركة حقيقية وتدرس في مدرسة مهنية.'],
    fr: ['Outils à main rangés au mur d’un atelier de menuiserie', 'Pendant une Ausbildung, tu apprends le métier en entreprise et tu suis des cours à l’école professionnelle.'],
    de: ['Handwerkzeuge an der Wand einer Holzwerkstatt', 'In der Ausbildung lernst du den Beruf im Betrieb und in der Berufsschule.'],
  },
  visum: {
    ar: ['جواز سفر فوق وثائق على طاولة داكنة', 'تحتاج إلى فيزا وطنية قبل السفر: بعقد تدريب، أو للبحث عن مكان تدريب.'],
    fr: ['Passeport posé sur des documents, sur une table sombre', 'Il faut un visa national avant le départ : avec un contrat de formation, ou pour chercher une place.'],
    de: ['Reisepass auf Unterlagen auf einem dunklen Tisch', 'Vor der Reise brauchst du ein nationales Visum: mit Ausbildungsvertrag oder zur Suche.'],
  },
  verguetung: {
    ar: ['أوراق وقطع نقدية من اليورو', 'يختلف راتب الأوسبيلدونغ حسب المهنة والشركة والولاية، ويرتفع كل سنة.'],
    fr: ['Billets et pièces en euros', 'Le salaire d’une Ausbildung dépend du métier, de l’entreprise et de la région, et il augmente chaque année.'],
    de: ['Euro-Scheine und Euro-Münzen', 'Die Vergütung hängt von Beruf, Betrieb und Region ab und steigt mit jedem Ausbildungsjahr.'],
  },
  bewerbung: {
    ar: ['شخص يكتب ملاحظات في دفتر أمام حاسوب محمول', 'ملف قصير وواضح وبلا أخطاء أفضل من عشرين طلبًا متشابهًا.'],
    fr: ['Personne qui prend des notes dans un carnet devant un ordinateur portable', 'Un dossier court, clair et sans fautes vaut mieux que vingt candidatures identiques.'],
    de: ['Person schreibt vor einem Laptop in ein Notizbuch', 'Eine kurze, klare und fehlerfreie Bewerbung bringt mehr als zwanzig gleiche.'],
  },
};

export const logoOf = { ar: (x) => `شعار ${x}`, fr: (x) => `Logo ${x}`, de: (x) => `Logo ${x}` };

/** A picture for search engines (schema.org) */
export const imageObject = ({ src, width, height, caption, description, lang }, abs) =>
  ({ '@type': 'ImageObject', url: abs(src), contentUrl: abs(src), width, height, caption, description, inLanguage: lang });
