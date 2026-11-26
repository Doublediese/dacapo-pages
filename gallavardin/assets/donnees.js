// Données de la démonstration Leggio Tour pour Jodyline Gallavardin, pianiste.
// Programmes, lieux, disques et presse : sources publiques (site de l'artiste, label Scala Music, festivals, presse), à valider avec elle.
// Programmateurs, structures, campagnes et statistiques : entièrement fictifs.
// Textes de présentation et clés d'écoute : brouillons de Double Dièse.
window.DC = window.DC || {};
DC.NOM = "Leggio Tour";

DC.ensemble = {
  nom: "Jodyline Gallavardin",
  nomHtml: "Jodyline<br>Gallavardin",
  prenom: "Jodyline",
  ligne: { fr: "Pianiste · artiste Scala Music et Yamaha", en: "Pianist · Scala Music and Yamaha artist" },
  presentation: {
    fr: "Elle se dit conteuse. Ses récitals tracent un chemin, d'une pièce à l'autre, entre grand répertoire et œuvres que l'on n'entend presque jamais : Lourié, Liapounov, Séverac, Amy Beach, Vasks. Formée au Conservatoire de Lyon auprès de Marie-Josèphe Jude, elle a mûri son premier disque en Suède, en résidence à l'Ingesund Piano Center. Le Syndicat de la critique l'a sacrée Révélation musicale en 2023.",
    en: "She calls herself a storyteller. Her recitals trace a path from one piece to the next, between the great repertoire and works almost never heard: Lourié, Lyapunov, Séverac, Amy Beach, Vasks. Trained at the Lyon Conservatoire with Marie-Josèphe Jude, she matured her first album in Sweden, as artist in residence at the Ingesund Piano Center. The French critics' association named her Musical Revelation of 2023.",
  },
  faits: {
    fr: [["2023", "Révélation musicale, Syndicat de la critique"], ["2", "disques chez Scala Music, 5 Diapasons chacun"], ["Yamaha", "artiste officielle"], ["3", "continents : Brésil, Angola, Europe"]],
    en: [["2023", "Musical Revelation, French critics' association"], ["2", "albums on Scala Music, both 5 Diapasons"], ["Yamaha", "official artist"], ["3", "continents: Brazil, Angola, Europe"]],
  },
  scenes: "La Folle Journée de Nantes · Festival Radio France Occitanie Montpellier · La Roque d'Anthéron · Biarritz Piano Festival · Festival de Menton · Pianomania, Auditorium de Radio France · Opéra de Lyon · Sainte-Chapelle",
  disque: {
    fr: { titre: "Nuit Blanche", texte: "Son deuxième disque, paru chez Scala Music en novembre 2025 : 5 Diapasons, disque du jour sur France Musique." },
    en: { titre: "Nuit Blanche", texte: "Her second album, released on Scala Music in November 2025: 5 Diapasons, France Musique album of the day." },
  },
  equipe: [
    { nom: "Jodyline Gallavardin", role: { fr: "Piano", en: "Piano" }, texte: { fr: "Née dans l'Ain en 1992. Deux masters du CNSMD de Lyon, piano et musique de chambre. Lauréate des fondations Banque Populaire, Safran et Société Générale.", en: "Born in 1992. Two master's degrees from the Lyon Conservatoire, in piano and chamber music. Supported by the Banque Populaire, Safran and Société Générale foundations." } },
    { nom: "Denis Podalydès", role: { fr: "Comédien, sociétaire de la Comédie-Française", en: "Actor, member of the Comédie-Française" }, texte: { fr: "Son partenaire de Mes lectures de chevet.", en: "Her partner in Mes lectures de chevet." } },
    { nom: "Ses partenaires de musique de chambre", role: { fr: "Musique de chambre", en: "Chamber music" }, texte: { fr: "Manon Lamaison, Faustine de Monès, Cyrielle Golin, Camille Théveneau, Hector Burgan, Ninon Hannecart-Ségal.", en: "Manon Lamaison, Faustine de Monès, Cyrielle Golin, Camille Théveneau, Hector Burgan, Ninon Hannecart-Ségal." } },
  ],
  presse: [
    { q: "Une poésie qui sourd de chaque note.", qen: "A poetry that wells up from every note.", s: "Diapason" },
    { q: "Envoûtant et fabuleusement abouti.", qen: "Spellbinding and wonderfully accomplished.", s: "Concertclassic, sur Nuit Blanche" },
    { q: "Un disque exceptionnel.", qen: "An exceptional disc.", s: "Classical Explorer, sur Nuit Blanche" },
  ],
  contact: { nom: "Jodyline Gallavardin", role: { fr: "Elle vous répond elle-même", en: "She answers you herself" } },
  don: "",
  site: "https://www.jodylinegallavardin.com",
};

// Les programmes. « teinte » colore la vignette ; « equipe » : la page spectateur existe.
DC.programmes = [
  {
    id: "nuitblanche", base: ["liapreverie", "vasks", "lourielullaby", "louriepreludes", "scriabine19", "severacnaiades", "liapnocturne", "louriephoenix", "scriabine28"], titre: "Nuit Blanche", sous: { fr: "Du crépuscule à l'aube : Liapounov, Vasks, Lourié, Scriabine, Séverac", en: "From dusk to dawn: Lyapunov, Vasks, Lourié, Scriabin, Séverac" },
    direction: "", effectif: { fr: "Piano seul", en: "Solo piano" }, duree: "1 h 05", accomp: { fr: "D'un seul tenant ou en deux parties", en: "In one span or two halves" },
    badge: { fr: "Disque Scala Music · clés d'écoute prêtes", en: "Scala Music album · listening guide ready" }, teinte: ["#0f1626", "#3d4a6b"], equipe: true, phare: true,
    pitch: {
      fr: "Entrer dans la nuit comme on monte dans un train de nuit : des paysages passent à la fenêtre, des rêveries naissent et s'effacent, et quand le jour se lève on n'a pas dormi. La Rêverie du soir de Liapounov ouvre le voyage en si mineur, la Fantaisie de Scriabine le referme dans la même tonalité avant de s'ouvrir à la lumière de si majeur. Entre les deux, chaque pièce s'enchaîne à la suivante par une note, une couleur, une tonalité.",
      en: "Entering the night like boarding a night train: landscapes pass by the window, reveries appear and fade, and when day breaks we have not slept. Lyapunov's Rêverie du soir opens the journey in B minor; Scriabin's Fantaisie closes it in the same key before opening into the light of B major. In between, each piece leads into the next through a note, a colour, a key.",
    },
    oeuvres: ["Sergueï Liapounov, Rêverie du soir", "Pēteris Vasks, Musique pour un soir d'été", "Arthur Lourié, Berceuse", "Arthur Lourié, Cinq préludes fragiles", "Alexandre Scriabine, Sonate-fantaisie op. 19", "Déodat de Séverac, Les Naïades et le faune indiscret", "Sergueï Liapounov, Nocturne op. 8", "Arthur Lourié, A Phoenix Park Nocturne", "Alexandre Scriabine, Fantaisie op. 28"],
    pratique: { fr: ["Piano de concert, de préférence un grand queue", "Une pianiste en tournée", "Disque en vente à l'issue du concert"], en: ["Concert grand piano", "One pianist on tour", "Album on sale after the concert"] },
    deja: ["La Scala Paris", "La Scala Provence, Avignon"],
    video: { mode: "youtube", duree: "5:04" }, episode: "8 min",
  },
  {
    id: "lostparadises", base: ["cowell", "sibelius75", "beach", "schubertliszt", "granados", "severacmuletiers", "ravelvalse"], titre: "Lost Paradises", sous: { fr: "Cowell, Sibelius, Beach, Granados, Séverac, Ravel", en: "Cowell, Sibelius, Beach, Granados, Séverac, Ravel" },
    direction: "", effectif: { fr: "Piano seul", en: "Solo piano" }, duree: "1 h 10", accomp: { fr: "Deux parties, entracte", en: "Two halves, interval" },
    badge: { fr: "Premier disque · Choc Classica, Qobuzissime", en: "Debut album · Choc Classica, Qobuzissime" }, teinte: ["#1a2a22", "#6b7d55"],
    pitch: {
      fr: "Un voyage de paradis perdus : les légendes irlandaises d'Henry Cowell, les arbres de Sibelius, la grive solitaire d'Amy Beach, la plainte de la Maja de Granados, les muletiers de Séverac en Cerdagne. Au bout du chemin, La Valse de Ravel, un monde qui tourne jusqu'à se briser. Le programme du premier disque, préparé en Suède, salué par Le Monde, Télérama et Diapason.",
      en: "A journey through lost paradises: Henry Cowell's Irish legends, Sibelius's trees, Amy Beach's hermit thrush, Granados's lament of the Maja, Séverac's muleteers in Cerdanya. At the end of the road, Ravel's La Valse, a world that whirls until it shatters. The programme of her debut album, prepared in Sweden and praised by Le Monde, Télérama and Diapason.",
    },
    oeuvres: ["Henry Cowell, Three Irish Legends", "Jean Sibelius, Les Arbres, op. 75", "Amy Beach, Hermit Thrush at Eve, op. 92 n° 1", "Franz Schubert et Franz Liszt, Auf dem Wasser zu singen", "Enrique Granados, Quejas o la Maja y el ruiseñor", "Déodat de Séverac, Les Muletiers devant le Christ de Llivia", "Maurice Ravel, La Valse"],
    pratique: { fr: ["Piano de concert", "Une pianiste en tournée", "Disque en vente à l'issue du concert"], en: ["Concert grand piano", "One pianist on tour", "Album on sale after the concert"] },
    deja: ["Festival Radio France Occitanie Montpellier", "La Scala Provence, Avignon"],
    video: { mode: "youtube", duree: "8:02" }, episode: null,
  },
  {
    id: "podalydes", titre: "Mes lectures de chevet", sous: { fr: "Avec Denis Podalydès, de la Comédie-Française", en: "With Denis Podalydès, of the Comédie-Française" },
    direction: "", effectif: { fr: "Un comédien et une pianiste", en: "An actor and a pianist" }, duree: "1 h 15", accomp: { fr: "Sans entracte", en: "No interval" },
    badge: { fr: "Production Festival de la Vézère", en: "Produced by Festival de la Vézère" }, teinte: ["#2a1f1a", "#8a6a4a"],
    pitch: {
      fr: "Denis Podalydès lit ses textes de chevet : Pierre Michon et son Ciel est un très grand homme, la Ballade des pendus de Villon, Booz endormi de Victor Hugo. Entre les mots, Jodyline Gallavardin fait entendre le Prélude en si mineur de Bach transcrit par Siloti, la mélodie d'Orphée de Gluck, Le Sapin de Sibelius, deux Préludes fragiles de Lourié. Une voix, un piano : une soirée pour les théâtres autant que pour les festivals.",
      en: "Denis Podalydès reads his bedside texts: Pierre Michon, Villon's Ballad of the Hanged, Victor Hugo's Booz endormi. Between the words, Jodyline Gallavardin plays Bach's B minor Prelude arranged by Siloti, the melody from Gluck's Orfeo, Sibelius's The Spruce, two of Lourié's Fragile Preludes. A voice and a piano: an evening for theatres as much as for festivals.",
    },
    oeuvres: ["Textes de Pierre Michon, François Villon, Victor Hugo", "Bach et Siloti, Prélude en si mineur", "Gluck et Sgambati, Mélodie d'Orphée et Eurydice", "Jean Sibelius, Le Sapin, op. 75 n° 5", "Arthur Lourié, Préludes fragiles n° 2 et n° 5", "Franz Schubert et Franz Liszt, Auf dem Wasser zu singen"],
    pratique: { fr: ["Théâtre ou salle de concert", "Piano de concert et lumière de lecture", "Diffusion en lien avec le Festival de la Vézère, producteur"], en: ["Theatre or concert hall", "Concert grand and reading light", "Booked together with Festival de la Vézère, the producer"] },
    deja: ["Théâtre de Brive", "Festival de la Vézère", "Châtel-Guyon", "L'Archipel, Perpignan (mai 2027)"],
    video: { mode: "privee", duree: "2:10" }, episode: null,
  },
  {
    id: "furalina", titre: "Für Alina", sous: { fr: "Pärt, Rääts, Tüür, Stephenson : la Baltique et aujourd'hui", en: "Pärt, Rääts, Tüür, Stephenson: the Baltic and today" },
    direction: "", effectif: { fr: "Piano seul", en: "Solo piano" }, duree: "1 h", accomp: { fr: "Sans entracte", en: "No interval" },
    badge: { fr: "Festival Présences 2027", en: "Présences festival 2027" }, teinte: ["#1c2230", "#7d8796"],
    pitch: {
      fr: "Arvo Pärt a écrit Für Alina en 1976 : quelques notes, beaucoup de silence, et la naissance de son style. Autour, deux autres Estoniens, Jaan Rääts et Erkki-Sven Tüür, et la compositrice Josephine Stephenson. Un récital de musique d'aujourd'hui, créé à l'Auditorium de Radio France pour le Festival Présences en février 2027.",
      en: "Arvo Pärt wrote Für Alina in 1976: a few notes, a great deal of silence, and the birth of his style. Around it, two other Estonians, Jaan Rääts and Erkki-Sven Tüür, and the composer Josephine Stephenson. A recital of today's music, first given at the Auditorium de Radio France for the Présences festival in February 2027.",
    },
    oeuvres: ["Arvo Pärt, Für Alina", "Jaan Rääts, pièces pour piano", "Erkki-Sven Tüür, pièces pour piano", "Josephine Stephenson, pièces pour piano", "Programme détaillé sur demande"],
    pratique: { fr: ["Salle intime ou auditorium", "Une pianiste en tournée", "Rencontre possible avec le public avant le concert"], en: ["Intimate venue or auditorium", "One pianist on tour", "Pre-concert talk possible"] },
    deja: ["Auditorium de Radio France, Festival Présences (février 2027)"],
    video: { mode: "privee", duree: "1:30" }, episode: null,
  },
  {
    id: "bachgershwin", base: ["bachsiloti", "liapreverie", "ravelvalse", "schubertliszt"], titre: "De Bach à Gershwin", sous: { fr: "Bach, Liapounov, Debussy, Gershwin", en: "Bach, Lyapunov, Debussy, Gershwin" },
    direction: "", effectif: { fr: "Piano seul", en: "Solo piano" }, duree: "1 h 10", accomp: { fr: "Une ou deux parties", en: "One or two halves" },
    badge: { fr: "Festivals d'été", en: "Summer festivals" }, teinte: ["#2b2018", "#a9843f"],
    pitch: {
      fr: "Le récital des soirs d'été : Bach pour commencer, un détour par la Russie de Liapounov, Debussy, puis les rythmes de Gershwin pour finir. Un programme qui accueille les mélomanes comme ceux qui viennent au concert pour la première fois.",
      en: "The summer evening recital: Bach to begin, a detour through Lyapunov's Russia, Debussy, then Gershwin's rhythms to finish. A programme that welcomes music lovers and first-time concertgoers alike.",
    },
    oeuvres: ["Jean-Sébastien Bach", "Sergueï Liapounov", "Claude Debussy", "George Gershwin", "Programme détaillé sur demande"],
    pratique: { fr: ["Église, cloître, château ou salle de concert", "Piano de concert ou demi-queue", "Une pianiste en tournée"], en: ["Church, cloister, château or concert hall", "Concert grand or baby grand", "One pianist on tour"] },
    deja: ["Sainte-Chapelle, Festival Résonances", "Musicales de Normandie, Varengeville-sur-Mer"],
    video: { mode: "youtube", duree: "4:18" }, episode: null,
  },
  {
    id: "mozart", titre: "Sonates de Mozart", sous: { fr: "Un récital Mozart", en: "A Mozart recital" },
    direction: "", effectif: { fr: "Piano seul", en: "Solo piano" }, duree: "1 h", accomp: { fr: "Sans entracte", en: "No interval" },
    badge: null, teinte: ["#22203a", "#7b6a9a"],
    pitch: {
      fr: "Un récital tout entier consacré aux sonates de Mozart, donné à guichets fermés au Collège des Bernardins en janvier 2026.",
      en: "A recital devoted entirely to Mozart's sonatas, sold out at the Collège des Bernardins in January 2026.",
    },
    oeuvres: ["Wolfgang Amadeus Mozart, sonates pour piano", "Programme détaillé sur demande"],
    pratique: { fr: ["Toutes salles, des plus intimes aux plus grandes", "Une pianiste en tournée"], en: ["Any venue, from intimate to large", "One pianist on tour"] },
    deja: ["Collège des Bernardins, Paris"],
    video: null, episode: null,
  },
  {
    id: "jardins", titre: "Jardins secrets", sous: { fr: "Récital", en: "Recital" },
    direction: "", effectif: { fr: "Piano seul", en: "Solo piano" }, duree: "1 h 10", accomp: { fr: "Deux parties, entracte", en: "Two halves, interval" },
    badge: { fr: "Nouveau", en: "New" }, teinte: ["#1d2a24", "#5f8a6e"],
    pitch: {
      fr: "Le récital présenté à la Scala Paris en octobre 2026. Présentation et programme à compléter avec Jodyline.",
      en: "The recital given at La Scala Paris in October 2026. Description and programme to be completed with Jodyline.",
    },
    oeuvres: ["Programme détaillé sur demande"],
    pratique: { fr: ["Piano de concert", "Une pianiste en tournée"], en: ["Concert grand piano", "One pianist on tour"] },
    deja: ["La Scala Paris"],
    video: null, episode: null,
  },
  {
    id: "babar", titre: "Babar et Casse-Noisette", sous: { fr: "Un concert pour les enfants et leurs parents", en: "A concert for children and their parents" },
    direction: "", effectif: { fr: "Piano et récitant", en: "Piano and narrator" }, duree: "50 min", accomp: { fr: "Sans entracte", en: "No interval" },
    badge: { fr: "Jeune public", en: "Young audiences" }, teinte: ["#2d2233", "#b07a6a"],
    pitch: {
      fr: "L'Histoire de Babar, le petit éléphant mise en musique par Poulenc, et le Casse-Noisette de Tchaïkovski au piano. Un concert en famille, à placer en matinée ou en fin d'après-midi.",
      en: "Poulenc's Story of Babar, the Little Elephant, and Tchaikovsky's Nutcracker on the piano. A family concert for a morning or late-afternoon slot.",
    },
    oeuvres: ["Francis Poulenc, L'Histoire de Babar, le petit éléphant", "Piotr Ilitch Tchaïkovski, Casse-Noisette (extraits)", "Programme détaillé sur demande"],
    pratique: { fr: ["Piano et récitant", "Idéal en matinée ou en séance scolaire"], en: ["Piano and narrator", "Ideal for a morning or school performance"] },
    deja: ["Musicales de la Route Cézanne, Aix-en-Provence"],
    video: null, episode: null,
  },
  {
    id: "horslesmurs", titre: "Le piano hors les murs", sous: { fr: "Récitals à l'hôpital et auprès des aînés", en: "Recitals in hospitals and for older audiences" },
    direction: "", effectif: { fr: "Piano seul", en: "Solo piano" }, duree: "45 min", accomp: { fr: "Format court, adaptable", en: "Short, flexible format" },
    badge: { fr: "Action culturelle", en: "Outreach" }, teinte: ["#20262a", "#6a8a8a"],
    pitch: {
      fr: "Un récital court, présenté au public, pour les lieux où le concert ne va pas d'habitude : services hospitaliers, résidences de personnes âgées. À associer au récital du soir dans votre festival ou votre saison.",
      en: "A short, introduced recital for places concerts rarely reach: hospital wards, care homes. To pair with the evening recital in your festival or season.",
    },
    oeuvres: ["Pièces choisies dans son répertoire, selon le lieu"],
    pratique: { fr: ["Piano numérique ou piano du lieu", "S'adapte à l'espace et au public"], en: ["Digital or house piano", "Adapts to the space and audience"] },
    deja: ["Les Grands Interprètes, Toulouse", "Piano aux Jacobins, Toulouse"],
    video: null, episode: null,
  },
];
DC.programme = (id) => DC.programmes.find((p) => p.id === id);

// Les œuvres qu'elle a au répertoire : on y pioche pour composer un programme sur mesure.
// Durées indicatives, à valider avec elle.
DC.oeuvres = [
  { id: "bachsiloti", c: "Bach et Siloti", t: "Prélude en si mineur", min: 3 },
  { id: "schubertliszt", c: "Schubert et Liszt", t: "Auf dem Wasser zu singen", min: 4 },
  { id: "liapreverie", c: "Sergueï Liapounov", t: "Rêverie du soir", min: 6 },
  { id: "liapnocturne", c: "Sergueï Liapounov", t: "Nocturne, op. 8", min: 6 },
  { id: "scriabine19", c: "Alexandre Scriabine", t: "Sonate-fantaisie (Sonate n° 2), op. 19", min: 12 },
  { id: "scriabine28", c: "Alexandre Scriabine", t: "Fantaisie en si mineur, op. 28", min: 9 },
  { id: "lourielullaby", c: "Arthur Lourié", t: "Berceuse", min: 3 },
  { id: "louriepreludes", c: "Arthur Lourié", t: "Cinq préludes fragiles", min: 9 },
  { id: "louriephoenix", c: "Arthur Lourié", t: "A Phoenix Park Nocturne", min: 5 },
  { id: "severacnaiades", c: "Déodat de Séverac", t: "Les Naïades et le faune indiscret", min: 8 },
  { id: "severacmuletiers", c: "Déodat de Séverac", t: "Les Muletiers devant le Christ de Llivia", min: 6 },
  { id: "granados", c: "Enrique Granados", t: "Quejas o la Maja y el ruiseñor", min: 6 },
  { id: "sibelius75", c: "Jean Sibelius", t: "Les Arbres, op. 75", min: 12 },
  { id: "beach", c: "Amy Beach", t: "Hermit Thrush at Eve, op. 92 n° 1", min: 5 },
  { id: "cowell", c: "Henry Cowell", t: "Three Irish Legends", min: 8 },
  { id: "vasks", c: "Pēteris Vasks", t: "Musique pour un soir d'été", min: 6 },
  { id: "saintsaens", c: "Camille Saint-Saëns", t: "Toccata, étude op. 111 n° 6", min: 4 },
  { id: "part", c: "Arvo Pärt", t: "Für Alina", min: 8 },
  { id: "ravelvalse", c: "Maurice Ravel", t: "La Valse", min: 13 },
];
DC.oeuvre = (id) => DC.oeuvres.find((o) => o.id === id);

// Programme sur mesure : composé pour une soirée et un programmateur, transmis dans son lien personnel.
DC.surMesure = {
  minutes: (ids) => ids.reduce((s, id) => s + ((DC.oeuvre(id) || {}).min || 0), 0),
  duree: (m) => (m >= 60 ? `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")}` : `${m} min`),
  encoder: (sm) => btoa(unescape(encodeURIComponent(JSON.stringify({ i: sm.id, t: sm.titre, o: sm.oeuvres, n: sm.note || "", d: sm.d }))))
    .replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""),
  decoder: (s) => {
    try {
      const j = JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g, "+").replace(/_/g, "/")))));
      if (!/^sm-[a-z0-9]+$/.test(j.i) || !Array.isArray(j.o)) return null;
      return { id: j.i, titre: String(j.t || "Programme sur mesure").slice(0, 80), oeuvres: j.o.filter((id) => DC.oeuvre(id)), note: String(j.n || "").slice(0, 400), d: j.d };
    } catch { return null; }
  },
  programme: (sm) => {
    const m = DC.surMesure.minutes(sm.oeuvres);
    return {
      id: sm.id, sm: true, titre: sm.titre, sous: { fr: "Composé pour votre soirée", en: "Put together for your evening" },
      direction: "", effectif: { fr: "Piano seul", en: "Solo piano" }, duree: DC.surMesure.duree(m),
      accomp: { fr: m > 75 ? "Deux parties, entracte" : "Sans entracte", en: m > 75 ? "Two halves, interval" : "No interval" },
      badge: { fr: "Sur mesure", en: "Tailor-made" }, teinte: ["#2a2018", "#a9843f"],
      pitch: { fr: sm.note || "Un programme composé pour vous, à partir de son répertoire.", en: sm.note || "A programme put together for you from her repertoire." },
      oeuvres: sm.oeuvres.map((id) => { const o = DC.oeuvre(id); return `${o.c}, ${o.t}`; }),
      pratique: { fr: ["Piano de concert", "Une pianiste en tournée"], en: ["Concert grand piano", "One pianist on tour"] }, deja: [], video: null, episode: null,
    };
  },
};

// Une seule personne : Jodyline pilote elle-même sa diffusion. Pas d'équipe, pas d'agent.
DC.diffuseurs = [
  { id: "direction", nom: "Jodyline Gallavardin", role: "Pianiste · elle pilote sa diffusion", court: "Jodyline" },
];
DC.destinataires = (c) => DC.programmateurs.filter((p) => p.cat === c.cat);

DC.categories = [
  { id: "piano", nom: "Festivals de piano" },
  { id: "ete", nom: "Festivals d'été" },
  { id: "scenes", nom: "Théâtres, scènes et saisons" },
  { id: "etranger", nom: "Étranger" },
];

// Programmateurs fictifs. « n » : niveau d'intérêt simulé dans l'historique
// (0 : rien ouvert ; 1 : ouvert ; 2 : programme lu ; 3 : vidéo ou épisode ; 4 : demande de contact).
DC.programmateurs = [
  { cle: "mf7k", nom: "Mathilde Ferrand", structure: "Festival Piano en Quercy", lieu: "Occitanie", pays: "FR", cat: "piano", d: "direction", n: 0, demo: true },
  { cle: "pd4r", nom: "Pierre Delmas", structure: "Les Nuits du piano de Sancerre", lieu: "Centre-Val de Loire", pays: "FR", cat: "piano", d: "direction", n: 4, dates: { options: ["2027-07-09", "2027-07-16", "2027-07-23"] } },
  { cle: "cl2t", nom: "Claire Lemoine", structure: "Piano au château de Brézé", lieu: "Pays de la Loire", pays: "FR", cat: "piano", d: "direction", n: 3 },
  { cle: "hb9m", nom: "Hugo Bastide", structure: "Festival Clavier en Cévennes", lieu: "Occitanie", pays: "FR", cat: "piano", d: "direction", n: 2 },
  { cle: "sv5n", nom: "Sylvie Vautrin", structure: "Rencontres pianistiques d'Annecy", lieu: "Savoie", pays: "FR", cat: "piano", d: "direction", n: 1 },
  { cle: "ag8w", nom: "Antoine Giraud", structure: "Piano à Saint-Émilion", lieu: "Nouvelle-Aquitaine", pays: "FR", cat: "piano", d: "direction", n: 3 },
  { cle: "eb3d", nom: "Émilie Bourdon", structure: "Musique au cloître de Lavaur", lieu: "Occitanie", pays: "FR", cat: "ete", d: "direction", n: 4, dates: { ferme: "2027-08-04" } },
  { cle: "jr6q", nom: "Jean Roussel", structure: "Les Heures d'été de Collioure", lieu: "Roussillon", pays: "FR", cat: "ete", d: "direction", n: 2 },
  { cle: "lm4z", nom: "Laure Marchal", structure: "Festival des Abbayes du Perche", lieu: "Normandie", pays: "FR", cat: "ete", d: "direction", n: 3 },
  { cle: "fc2h", nom: "François Chanel", structure: "Musique en Diois", lieu: "Drôme", pays: "FR", cat: "ete", d: "direction", n: 0 },
  { cle: "ny9b", nom: "Nadia Yahi", structure: "Été musical de Belle-Île", lieu: "Bretagne", pays: "FR", cat: "ete", d: "direction", n: 1 },
  { cle: "vt7s", nom: "Valérie Tessier", structure: "Théâtre de l'Arsenal, Vienne", lieu: "Auvergne-Rhône-Alpes", pays: "FR", cat: "scenes", d: "direction", n: 4, dates: { options: ["2027-11-19", "2027-11-26"] } },
  { cle: "om5k", nom: "Olivier Mercadier", structure: "Scène conventionnée du Pays d'Uzès", lieu: "Gard", pays: "FR", cat: "scenes", d: "direction", n: 3 },
  { cle: "gp8r", nom: "Grégoire Pallas", structure: "Saison musicale de Bourg-en-Bresse", lieu: "Ain", pays: "FR", cat: "scenes", d: "direction", n: 2 },
  { cle: "ic3v", nom: "Inès Carrel", structure: "Théâtre des Halles, Mâcon", lieu: "Bourgogne", pays: "FR", cat: "scenes", d: "direction", n: 0 },
  { cle: "al6e", nom: "Anna Lindqvist", structure: "Värmland Piano Days", lieu: "Värmland", pays: "SE", cat: "etranger", d: "direction", n: 4, lang: "en", dates: { ferme: "2027-09-18" } },
  { cle: "mo4p", nom: "Mikael Ostberg", structure: "Nordic Keys Festival", lieu: "Göteborg", pays: "SE", cat: "etranger", d: "direction", n: 2, lang: "en" },
  { cle: "rs7d", nom: "Rafaela Souza", structure: "Série Piano Brasil", lieu: "São Paulo", pays: "BR", cat: "etranger", d: "direction", n: 3, lang: "en" },
  { cle: "td2m", nom: "Thomas Dessart", structure: "Midis du piano de Liège", lieu: "Liège", pays: "BE", cat: "etranger", d: "direction", n: 1 },
];
DC.programmateur = (cle) => DC.programmateurs.find((p) => p.cle === cle);

// Campagnes déjà envoyées (« j » : envoyée il y a j jours).
DC.campagnes = [
  { id: "c-nuit", nom: "Nuit Blanche, festivals de piano 2027", d: "direction", cat: "piano", programmes: ["nuitblanche", "lostparadises"], lang: "fr", j: 4 },
  { id: "c-ete", nom: "Été 2027 : récitals", d: "direction", cat: "ete", programmes: ["bachgershwin", "nuitblanche", "babar"], lang: "fr", j: 8 },
  { id: "c-scenes", nom: "Saison 2027-2028 : théâtres", d: "direction", cat: "scenes", programmes: ["podalydes", "horslesmurs"], lang: "fr", j: 11 },
  { id: "c-etranger", nom: "Nordic & Brazil 2027-2028", d: "direction", cat: "etranger", programmes: ["lostparadises", "nuitblanche"], lang: "en", j: 6 },
];

// Historique simulé, reconstruit de façon déterministe à partir du niveau de chaque programmateur.
DC.historique = () => {
  const evs = [], maintenant = Date.now(), H = 36e5;
  DC.campagnes.forEach((c) => {
    DC.destinataires(c).forEach((p, i) => {
      const t0 = maintenant - c.j * 24 * H + (i * 7 + 3) * H;
      const p1 = c.programmes[i % c.programmes.length], p2 = c.programmes[(i + 1) % c.programmes.length];
      const ev = (t, h, extra) => evs.push({ k: `h-${p.cle}-${t}-${evs.length}`, t, r: p.cle, c: c.id, at: Math.min(t0 + h * H, maintenant - (i + 1) * 9e5), ...extra });
      if (p.n >= 1) ev("ouvre", 0);
      if (p.n >= 2) { ev("programme", 0.1, { p: p1 }); if (i % 2) ev("programme", 0.2, { p: p2 }); }
      if (p.n >= 3) { ev("video", 0.15, { p: p1 }); if (i % 3 === 0) ev("episode", 0.3, { p: p1 }); if (i % 2 === 0) ev("ouvre", 20); }
      if (p.n >= 4) { ev("kit", 20.2, { p: p1 }); ev("interet", 20.4, { p: p1, mode: i % 2 ? "rappel" : "interesse", saison: "2027-2028", message: i % 2 ? "" : "Ce programme nous plairait beaucoup pour notre prochaine édition. Pouvons-nous en parler ?", ...(p.dates || {}) }); }
    });
  });
  return evs.sort((a, b) => a.at - b.at);
};

// Page spectateur : Nuit Blanche, telle que le public la lit dans n'importe quelle salle de la tournée.
// Clés d'écoute : brouillons de Double Dièse, à relire avec Jodyline.
DC.concert = {
  programme: "nuitblanche",
  titre: "Nuit Blanche",
  fil: { fr: "Un voyage de nuit, du soir au lever du jour", en: "A night journey, from evening to daybreak" },
  interpretes: { fr: "Jodyline Gallavardin, piano", en: "Jodyline Gallavardin, piano" },
  accroche: {
    fr: "Ce soir, pas de suite de morceaux : une seule nuit, traversée d'un bout à l'autre. Jodyline Gallavardin a cousu les pièces les unes aux autres. La dernière note de l'une devient la première de la suivante, une tonalité en annonce une autre, et l'on passe sans heurt de la Russie à la Lettonie, du Languedoc à Dublin. On part en si mineur au crépuscule, on arrive en si majeur à l'aube.",
    en: "Tonight is not a string of pieces but a single night, crossed from end to end. Jodyline Gallavardin has stitched the pieces together. The last note of one becomes the first of the next, one key heralds another, and we pass smoothly from Russia to Latvia, from Languedoc to Dublin. We set off in B minor at dusk and arrive in B major at dawn.",
  },
  aSavoir: {
    fr: ["Les pièces s'enchaînent souvent sans pause. N'applaudissez pas forcément entre elles : la pianiste vous fera signe.", "Des noms rares ce soir : Liapounov, Lourié, Vasks. Vous n'avez pas besoin de les connaître, seulement de vous laisser porter.", "Le disque Nuit Blanche, paru chez Scala Music, vous attend à la sortie."],
    en: ["The pieces often follow one another without a break. You need not applaud between them: the pianist will let you know.", "Some rare names tonight: Lyapunov, Lourié, Vasks. You do not need to know them, only to let yourself be carried along.", "The album Nuit Blanche, on Scala Music, is waiting for you at the exit."],
  },
  textes: {},
  soiree: [
    {
      id: "liapreverie", partie: 1, compositeur: "Sergueï Liapounov (1859-1924)", titre: "Rêverie du soir", annee: "",
      bref: "Liapounov est un pianiste russe de la lignée de Liszt, proche de Balakirev et du groupe des Cinq. On connaît surtout ses Études d'exécution transcendante, qui complètent le cycle de Liszt. Ici, rien de virtuose : une rêverie en si mineur, une mélodie qui chante sur un accompagnement balancé, comme le paysage qui défile au premier soir du voyage.",
      ecoute: "Écoutez la tonalité de si mineur : la nuit commence ici, et c'est dans ce même ton que la Fantaisie de Scriabine la refermera.",
      guetter: [["Le chant", "Une mélodie au milieu du clavier, que la main droite tient comme une voix."], ["Le balancement", "Un accompagnement régulier, presque une berceuse, qui installe le mouvement du voyage."]],
    },
    {
      id: "vasks", partie: 1, compositeur: "Pēteris Vasks (né en 1946)", titre: "Musique pour un soir d'été", annee: "",
      bref: "Vasks est letton. Sa musique écoute la nature : les oiseaux, la lumière des nuits du Nord, le silence. Ce soir d'été balte ne tombe jamais tout à fait dans le noir. Le piano y résonne longuement, les sons se superposent dans la pédale comme des reflets sur l'eau.",
      ecoute: "Laissez les résonances se mélanger : ici, le son qui s'éteint compte autant que celui qu'on attaque.",
      guetter: [["Les oiseaux", "Des motifs brefs et aigus, posés au-dessus du reste."], ["Le passage", "Les dernières notes de Vasks sont les premières de la Berceuse de Lourié, qui suit."]],
    },
    {
      id: "lourielullaby", partie: 1, compositeur: "Arthur Lourié (1891-1966)", titre: "Berceuse", annee: "",
      bref: "Arthur Lourié a eu plusieurs vies : jeune futuriste à Saint-Pétersbourg, responsable de la musique au commissariat du peuple après la Révolution, puis exilé à Paris, où il devient le confident de Stravinsky, avant de finir sa vie aux États-Unis. Ses pièces pour piano, longtemps oubliées, tiennent souvent en quelques pages. Cette berceuse naît exactement là où Vasks s'est arrêté.",
      ecoute: "Écoutez la première note : c'est celle sur laquelle Vasks vient de finir.",
      guetter: [["Le relais", "Une seule note reprise, et l'on passe d'un pays à l'autre sans s'en apercevoir."]],
    },
    {
      id: "louriepreludes", partie: 1, compositeur: "Arthur Lourié", titre: "Cinq préludes fragiles", annee: "Années 1900",
      bref: "Le mot est de Lourié lui-même : fragiles. Cinq miniatures écrites à moins de vingt ans, qui doivent beaucoup au premier Scriabine. Les indications en disent l'humeur : Lento ; Calme, pas vite ; Tendre, pensif ; Affabile ; Modéré. Le dernier, en sol dièse mineur, annonce la tonalité de la sonate de Scriabine qui suit.",
      long: [
        "§ Cinq humeurs",
        "Chaque prélude tient sur une seule idée et ne la force jamais. Pas de grand crescendo, pas de conclusion appuyée : la musique s'arrête quand l'idée est dite. C'est ce que Lourié appelle fragile, une musique qui pourrait se briser si on la jouait plus fort.",
        "§ Vers Scriabine",
        "Le cinquième prélude s'achève en sol dièse mineur. Dans le programme de ce soir, il sert de seuil : la Sonate-fantaisie de Scriabine commence dans ce même ton. Écoutez comme le jeune Lourié parle déjà la langue de son aîné.",
      ],
      ecoute: "Ne cherchez pas de thème à retenir : écoutez des couleurs, une par prélude.",
      guetter: [["Tendre, pensif", "Le troisième : le plus intime, une phrase qui hésite."], ["Le seuil", "La fin du cinquième, en sol dièse mineur, ouvre la porte à Scriabine."]],
    },
    {
      id: "scriabine19", partie: 1, compositeur: "Alexandre Scriabine (1872-1915)", titre: "Sonate-fantaisie (Sonate n° 2), op. 19", annee: "1892-1897",
      bref: "Scriabine a mis cinq ans à écrire cette sonate en deux mouvements, en sol dièse mineur. Il en a lui-même donné la clé : une nuit au bord de la mer. Le premier mouvement, Andante, peint le calme d'une nuit du Sud, l'agitation sombre des profondeurs, puis la lumière de la lune qui se lève. Le second, Presto, montre l'océan démonté par la tempête.",
      long: [
        "§ I. Andante",
        "Le mouvement s'ouvre sur un appel bref, répété, comme un signal sur l'eau. Puis le chant s'installe, et le piano se couvre peu à peu d'arpèges qui évoquent les vagues. Au centre, la musique s'enfonce dans le grave avant qu'une mélodie lumineuse, en mi majeur, ne monte au-dessus des arpèges : c'est le clair de lune.",
        "§ II. Presto",
        "Un mouvement d'une traite, en triolets incessants. Pas de repos, pas de retour au calme : la mer est en furie du début à la fin, et la sonate s'achève brutalement, sans apaisement.",
      ],
      ecoute: "Dans l'Andante, guettez le moment où la mélodie s'élève au-dessus des arpèges : c'est la lune qui se lève sur la mer.",
      guetter: [["L'appel", "Le motif bref du début, qui revient comme un signal."], ["Le clair de lune", "Au cœur de l'Andante, une mélodie lumineuse au-dessus des vagues."], ["La tempête", "Le Presto, sans un instant de repos jusqu'à la dernière note."]],
    },
    { id: "entracte", pause: true, titre: "Entracte", duree: "20 min" },
    {
      id: "severacnaiades", partie: 2, compositeur: "Déodat de Séverac (1872-1921)", titre: "Les Naïades et le faune indiscret", annee: "",
      bref: "Séverac est né à Saint-Félix-Lauragais, près de Toulouse, et a passé sa vie à fuir Paris pour le Midi. Cette pièce vient de son recueil En vacances : des nymphes au bain, un faune qui les épie. Debussy n'est pas loin, mais Séverac garde son humour et sa lumière du Sud. Après la tempête de Scriabine, la nuit devient un jeu.",
      ecoute: "Écoutez l'eau, puis l'intrus : le faune se trahit par un motif plus appuyé, qui dérange le ruissellement.",
      guetter: [["Les naïades", "Des figures liquides, en cascade, dans l'aigu du clavier."], ["Le faune", "Un motif plus lourd, plus terrien, qui s'invite au milieu du bain."]],
    },
    {
      id: "liapnocturne", partie: 2, compositeur: "Sergueï Liapounov", titre: "Nocturne, op. 8", annee: "",
      bref: "Retour à Liapounov et au cœur de la nuit. Un nocturne dans la tradition de Chopin et de Field, que Liapounov charge d'harmonies russes et de longues phrases chantées.",
      ecoute: "Écoutez comme la mélodie, au retour, se pare d'ornements qu'elle n'avait pas la première fois.",
      guetter: [["Le chant", "Une longue phrase à la main droite, sur des arpèges amples."]],
    },
    {
      id: "louriephoenix", partie: 2, compositeur: "Arthur Lourié", titre: "A Phoenix Park Nocturne", annee: "1938",
      bref: "Phoenix Park est le grand parc de Dublin. Lourié écrit ce nocturne en 1938, dans l'orbite de James Joyce, qui situe dans ce parc une bonne part de Finnegans Wake, son livre de la nuit. Trente ans après les Préludes fragiles, le compositeur a changé de langue : la musique est plus dépouillée, plus étrange, avec de longues résonances et des silences.",
      ecoute: "Laissez le silence entre les sons faire partie de la musique : c'est l'heure la plus profonde de la nuit.",
      guetter: [["Les résonances", "Des accords tenus qui s'éteignent lentement."], ["La fin", "La nuit s'achève : la pièce prépare l'entrée de la Fantaisie."]],
    },
    {
      id: "scriabine28", partie: 2, compositeur: "Alexandre Scriabine", titre: "Fantaisie en si mineur, op. 28", annee: "1900",
      bref: "Une seule grande arche de neuf minutes, plus ample et plus passionnée que la sonate de la première partie. Scriabine y déploie deux thèmes, l'un tourmenté, l'autre lyrique, et les mène jusqu'à une apothéose. Le voyage a commencé en si mineur avec Liapounov : il s'achève ici, dans la même tonalité, qui s'ouvre enfin en si majeur. Le jour est levé.",
      long: [
        "§ Deux thèmes",
        "Le premier thème est agité, chargé d'harmonies instables. Le second, plus lent, est une grande mélodie qui chante au milieu du clavier. Toute la pièce consiste à les faire grandir l'un et l'autre.",
        "§ L'apothéose",
        "Dans les dernières pages, le thème lyrique revient en majeur, porté par tout le clavier, dans un fracas d'accords. C'est l'aube de cette nuit blanche.",
      ],
      ecoute: "Retenez la grande mélodie lyrique : elle revient à la fin, transfigurée, en si majeur.",
      guetter: [["L'agitation", "Le premier thème, tourmenté, ouvre la pièce."], ["Le chant", "Le second thème, lent et ample."], ["L'aube", "Le retour triomphal du chant, en si majeur, à la fin."]],
    },
  ],
};
