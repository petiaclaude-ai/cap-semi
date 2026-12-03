// ============================================================
// DONNÉES DU PROGRAMME — Adolescent 16 ans, débutant
// Santé > performance. Régularité > intensité.
// ============================================================

const PHASES = [
  { id: 1, weeks: [1, 4],  name: "Phase 1 · Redémarrage en douceur", desc: "Alternance marche/course. But : recréer l'habitude, sans douleur, sans essoufflement. Le corps réapprend à absorber les impacts." },
  { id: 2, weeks: [5, 8],  name: "Phase 2 · Premières courses continues", desc: "Passage progressif de la marche/course à la course continue (10 → 25 min). Fin de phase : repère prudent sur 5 km." },
  { id: 3, weeks: [9, 16], name: "Phase 3 · Fondation 5 km → 10 km", desc: "Le volume monte doucement. Étape 5 km sans marche (~S10), puis construction jusqu'au 10 km (~S16)." },
  { id: 4, weeks: [17, 24],name: "Phase 4 · Vers la distance semi", desc: "Sorties longues progressives (1 h → 1 h 45). Décision semi-marathon en fin de S24 selon les critères objectifs." },
];

// --- PLAN DE COURSE 24 SEMAINES ---
// Jours types : mardi (course 1), samedi (course 2), dimanche (sortie longue).
// Semaines allégées : 4, 8, 12, 16, 20 (-30 % de volume environ).
const RUN_PLAN = [
  { w: 1, step: "", sessions: [
    { day: "Mardi",    type: "Marche/course", dur: "20 min", dist: "~2 km", int: "Très facile — tu dois pouvoir parler en phrases complètes", goal: "7 × (1 min course lente / 2 min marche)", rec: "Récup = marche normale entre les blocs. Aucune other séance le soir." },
    { day: "Samedi",   type: "Marche/course", dur: "20 min", dist: "~2 km", int: "Très facile", goal: "7 × (1 min course / 2 min marche)", rec: "Marche 5 min de retour au calme." },
    { day: "Dimanche", type: "Marche/course", dur: "25 min", dist: "~2,5 km", int: "Très facile", goal: "8 × (1 min course / 2 min marche)", rec: "Étirements légers 5 min après." } ] },
  { w: 2, step: "", sessions: [
    { day: "Mardi",    type: "Marche/course", dur: "25 min", dist: "~2,5 km", int: "Très facile", goal: "8 × (1 min 30 course / 1 min 30 marche)", rec: "Marche entre les blocs." },
    { day: "Samedi",   type: "Marche/course", dur: "25 min", dist: "~3 km", int: "Facile", goal: "8 × (1 min 30 / 1 min 30)", rec: "Si la respiration est sifflante, reviens à 1 min / 2 min." },
    { day: "Dimanche", type: "Marche/course", dur: "30 min", dist: "~3 km", int: "Facile", goal: "10 × (1 min 30 / 1 min 30)", rec: "Boire et marcher 5 min après." } ] },
  { w: 3, step: "", sessions: [
    { day: "Mardi",    type: "Marche/course", dur: "25 min", dist: "~3 km", int: "Facile", goal: "6 × (2 min course / 1 min marche)", rec: "Récup = marche lente." },
    { day: "Samedi",   type: "Marche/course", dur: "30 min", dist: "~3,5 km", int: "Facile", goal: "7 × (2 min / 1 min), dernière répétition 3 min si tout va bien", rec: "Ne force jamais le dernier bloc si les jambes piquent." },
    { day: "Dimanche", type: "Marche/course", dur: "30 min", dist: "~3,5 km", int: "Facile", goal: "7 × (2 min / 1 min)", rec: "Marche 5 min finale." } ] },
  { w: 4, step: "allégée", sessions: [
    { day: "Mardi",    type: "Marche/course", dur: "20 min", dist: "~2,5 km", int: "Très facile", goal: "Semaine de récupération : 6 × (2 min / 1 min)", rec: "Le corps assimile les 3 premières semaines." },
    { day: "Samedi",   type: "Marche/course", dur: "20 min", dist: "~2,5 km", int: "Très facile", goal: "6 × (2 min / 1 min)", rec: "Aucune course le lendemain si fatigue." },
    { day: "Dimanche", type: "Marche + mobilité", dur: "30 min de marche", dist: "~3 km", int: "Très facile", goal: "Marche rapide en forêt, pas de course", rec: "Bilan des 4 premières semaines dans l'onglet Suivi." } ] },
  { w: 5, step: "", sessions: [
    { day: "Mardi",    type: "Course continue", dur: "20 min continues", dist: "~2,5–3 km", int: "Facile (test de conversation réussi)", goal: "Première vraie course continue : 20 min sans arrêt", rec: "Si impossible, 2 × 10 min avec 1 min de marche — ce n'est pas un échec." },
    { day: "Samedi",   type: "Marche/course", dur: "25 min", dist: "~3 km", int: "Facile", goal: "5 × (3 min course / 1 min marche)", rec: "Allure de confort total." },
    { day: "Dimanche", type: "Sortie longue douce", dur: "30 min", dist: "~3,5 km", int: "Très facile", goal: "2 × 12 min continues avec 1 min de marche", rec: "Chemins plats, chaussures de running." } ] },
  { w: 6, step: "", sessions: [
    { day: "Mardi",    type: "Course continue", dur: "22–25 min", dist: "~3–3,5 km", int: "Facile", goal: "Course continue 22 à 25 min", rec: "Si tu n'arrives plus à parler : ralentis, même à la marche." },
    { day: "Samedi",   type: "Marche/course", dur: "30 min", dist: "~4 km", int: "Facile", goal: "5 × (4 min / 1 min)", rec: "Marche active entre les blocs." },
    { day: "Dimanche", type: "Sortie longue douce", dur: "35 min", dist: "~4 km", int: "Très facile", goal: "2 × 15 min continues + 1 min de marche", rec: "Étirements doux après." } ] },
  { w: 7, step: "", sessions: [
    { day: "Mardi",    type: "Course continue", dur: "25 min", dist: "~3,5 km", int: "Facile", goal: "25 min continues", rec: "Test de conversation toutes les 5 min." },
    { day: "Samedi",   type: "Fartlek très doux", dur: "30 min", dist: "~4 km", int: "Facile avec 3–4 légères accélérations de 30 s", goal: "5 × (4 min / 1 min), puis 3 × 30 s « allure sourire »", rec: "Accélérations = pas un sprint, juste plus vite, en contrôlant." },
    { day: "Dimanche", type: "Sortie longue douce", dur: "40 min", dist: "~4,5–5 km", int: "Très facile", goal: "2 × 18 min continues + 1 min de marche", rec: "Sors tôt, hydrate-toi." } ] },
  { w: 8, step: "allégée · repère 5 km", sessions: [
    { day: "Mardi",    type: "Course continue", dur: "20 min", dist: "~2,5 km", int: "Très facile", goal: "Course de récupération, tout en facilité", rec: "—" },
    { day: "Samedi",   type: "Repos ou marche", dur: "20–30 min de marche", dist: "—", int: "—", goal: "Repos complet de course avant le repère", rec: "Dors bien 2 nuits de suite." },
    { day: "Dimanche", type: "Repère prudent 5 km", dur: "35–45 min", dist: "5 km", int: "Facile à modérée — allure où tu peux parler par phrases courtes", goal: "Parcourir 5 km, MARCHE AUTORISÉE sans culpabilité. Chronomètre seulement pour information.", rec: "Ce n'est PAS un test maximal : jamais à l'échec, jamais de douleur." } ] },
  { w: 9, step: "", sessions: [
    { day: "Mardi",    type: "Course continue", dur: "25–30 min", dist: "~4 km", int: "Facile", goal: "Course continue 25 à 30 min", rec: "—" },
    { day: "Samedi",   type: "Course continue", dur: "30 min", dist: "~4,5 km", int: "Facile", goal: "30 min continues", rec: "Parle à ton copain d'entraînement en courant : test de conversation." },
    { day: "Dimanche", type: "Sortie longue", dur: "40 min", dist: "~5 km", int: "Très facile", goal: "Première sortie longue continue de 40 min", rec: "Allure plus lente que la sortie du samedi." } ] },
  { w: 10, step: "objectif 5 km sans marche", sessions: [
    { day: "Mardi",    type: "Course continue", dur: "30 min", dist: "~4,5 km", int: "Facile", goal: "30 min continues", rec: "—" },
    { day: "Samedi",   type: "Course continue", dur: "30 min", dist: "~4,5 km", int: "Facile", goal: "30 min continues, dernier km légèrement plus vite si facile", rec: "Reste sous l'essoufflement." },
    { day: "Dimanche", type: "Repère 5 km", dur: "30–40 min", dist: "5 km", int: "Facile à modérée", goal: "5 km SANS marcher (objectif réaliste cette semaine). Chrono informatif.", rec: "Marche 3–5 min après, boire." } ] },
  { w: 11, step: "", sessions: [
    { day: "Mardi",    type: "Course continue + foulées", dur: "30 min + 4 foulées", dist: "~5 km", int: "Facile + 4 × 20 s accents", goal: "30 min continues puis 4 accélérations de 20 s sur le plat", rec: "Récup = 90 s de marche entre les foulées. Jamais un sprint maximal." },
    { day: "Samedi",   type: "Course continue", dur: "35 min", dist: "~5 km", int: "Facile", goal: "35 min continues", rec: "—" },
    { day: "Dimanche", type: "Sortie longue", dur: "45 min", dist: "~5,5–6 km", int: "Très facile", goal: "Sortie longue 45 min", rec: "Emporte de l'eau si chaud." } ] },
  { w: 12, step: "allégée · bilan", sessions: [
    { day: "Mardi",    type: "Course continue", dur: "25 min", dist: "~4 km", int: "Très facile", goal: "Course de récupération", rec: "—" },
    { day: "Samedi",   type: "Course continue", dur: "30 min", dist: "~4,5 km", int: "Facile", goal: "30 min très relâchées", rec: "—" },
    { day: "Dimanche", type: "Marche + mobilité", dur: "40 min de marche", dist: "~4 km", int: "—", goal: "Semaine d'assimilation. Bilan des semaines 9–12 dans l'onglet Suivi.", rec: "Repose aussi les jambes pour le badminton." } ] },
  { w: 13, step: "", sessions: [
    { day: "Mardi",    type: "Course continue + foulées", dur: "35 min + 4 foulées", dist: "~5,5 km", int: "Facile + accents 20 s", goal: "35 min continues puis 4 × 20 s", rec: "90 s de marche entre foulées." },
    { day: "Samedi",   type: "Variations d'allure douces", dur: "35 min", dist: "~5,5 km", int: "Facile, 3 × 3 min légèrement plus vite", goal: "Dans les 35 min : 3 blocs de 3 min un peu plus rapides, récup 2 min", rec: "« Plus vite » = tu parles par phrases courtes, pas un seul mot." },
    { day: "Dimanche", type: "Sortie longue", dur: "50 min", dist: "~6–6,5 km", int: "Très facile", goal: "Sortie longue 50 min", rec: "Allure de conversation : tu peux parler en phrases complètes." } ] },
  { w: 14, step: "", sessions: [
    { day: "Mardi",    type: "Course continue", dur: "35 min", dist: "~5,5 km", int: "Facile", goal: "35 min continues", rec: "—" },
    { day: "Samedi",   type: "Variations d'allure douces", dur: "35 min", dist: "~5,5 km", int: "Facile + 4 × 3 min", goal: "4 blocs de 3 min plus rapides, récup 2 min", rec: "Stop immédiatement si point de côté tenace." },
    { day: "Dimanche", type: "Sortie longue", dur: "55 min", dist: "~7 km", int: "Très facile", goal: "Sortie longue 55 min", rec: "Hydratation avant et après." } ] },
  { w: 15, step: "", sessions: [
    { day: "Mardi",    type: "Course continue", dur: "40 min", dist: "~6 km", int: "Facile", goal: "40 min continues", rec: "—" },
    { day: "Samedi",   type: "Variations d'allure douces", dur: "40 min", dist: "~6 km", int: "Facile + 5 × 3 min", goal: "5 blocs de 3 min, récup 2 min", rec: "Reste fluide, pas raide." },
    { day: "Dimanche", type: "Sortie longue", dur: "1 h", dist: "~7,5–8 km", int: "Très facile", goal: "Première heure continue", rec: "Jalon important : fête-le, mais rien d'autre ce jour-là." } ] },
  { w: 16, step: "allégée · repère 10 km", sessions: [
    { day: "Mardi",    type: "Course continue", dur: "25 min", dist: "~4 km", int: "Très facile", goal: "Récupération", rec: "—" },
    { day: "Samedi",   type: "Repos ou marche", dur: "20–30 min de marche", dist: "—", int: "—", goal: "Repos avant le repère 10 km", rec: "Dormir 2 bonnes nuits." },
    { day: "Dimanche", type: "Repère 10 km", dur: "1 h 10 – 1 h 25", dist: "10 km", int: "Facile à modérée, marche autorisée", goal: "Couvrir 10 km. Si tu marches 2–3 × 2 min, c'est très bien. Chrono informatif, jamais à l'échec.", rec: "Bilan des semaines 13–16. Décision : continuer vers le semi ou sécuriser le 10 km d'abord." } ] },
  { w: 17, step: "", sessions: [
    { day: "Mardi",    type: "Course continue", dur: "35 min", dist: "~5,5 km", int: "Facile", goal: "Relance après le 10 km", rec: "Jambes légères, allure libre." },
    { day: "Samedi",   type: "Variations d'allure douces", dur: "40 min", dist: "~6 km", int: "Facile + 5 × 3 min", goal: "5 blocs de 3 min plus rapides", rec: "—" },
    { day: "Dimanche", type: "Sortie longue", dur: "1 h 05", dist: "~8,5 km", int: "Très facile", goal: "Sortie longue 1 h 05", rec: "—" } ] },
  { w: 18, step: "", sessions: [
    { day: "Mardi",    type: "Course continue", dur: "40 min", dist: "~6 km", int: "Facile", goal: "40 min continues", rec: "—" },
    { day: "Samedi",   type: "Allure semi découverte", dur: "40 min", dist: "~6 km", int: "Modérée confortable", goal: "20 min faciles + 15 min à « allure où tu pourrais tenir 1 h » + 5 min faciles", rec: "C'est la séance-clé d'apprentissage de l'allure semi." },
    { day: "Dimanche", type: "Sortie longue", dur: "1 h 15", dist: "~9,5–10 km", int: "Très facile", goal: "Sortie longue 1 h 15", rec: "Bois avant, pendant (gourde) et après." } ] },
  { w: 19, step: "", sessions: [
    { day: "Mardi",    type: "Course continue", dur: "40 min", dist: "~6 km", int: "Facile", goal: "40 min continues", rec: "—" },
    { day: "Samedi",   type: "Allure semi découverte", dur: "45 min", dist: "~7 km", int: "Modérée confortable", goal: "20 min faciles + 20 min allure semi + 5 min faciles", rec: "Si tu ne peux plus parler : l'allure est trop vite, recule." },
    { day: "Dimanche", type: "Sortie longue", dur: "1 h 25", dist: "~11 km", int: "Très facile", goal: "Sortie longue 1 h 25 (premier « semi des distances »)", rec: "Marche de 1–2 min autorisée si besoin, sans culpabilité." } ] },
  { w: 20, step: "allégée", sessions: [
    { day: "Mardi",    type: "Course continue", dur: "25 min", dist: "~4 km", int: "Très facile", goal: "Récupération", rec: "—" },
    { day: "Samedi",   type: "Course continue", dur: "30 min", dist: "~4,5 km", int: "Facile", goal: "30 min très faciles", rec: "—" },
    { day: "Dimanche", type: "Marche + mobilité", dur: "45 min de marche", dist: "~4,5 km", int: "—", goal: "Assimilation. Bilan des semaines 17–20.", rec: "Les jambes stockent pour la dernière ligne droite." } ] },
  { w: 21, step: "", sessions: [
    { day: "Mardi",    type: "Course continue", dur: "40 min", dist: "~6 km", int: "Facile", goal: "40 min continues", rec: "—" },
    { day: "Samedi",   type: "Allure semi découverte", dur: "50 min", dist: "~7,5 km", int: "Modérée confortable", goal: "20 min faciles + 25 min allure semi + 5 min faciles", rec: "—"},
    { day: "Dimanche", type: "Sortie longue", dur: "1 h 35", dist: "~12–13 km", int: "Très facile", goal: "Sortie longue 1 h 35", rec: "Emporte une collation (banane) pour les sorties > 1 h 15." } ] },
  { w: 22, step: "", sessions: [
    { day: "Mardi",    type: "Course continue", dur: "40 min", dist: "~6 km", int: "Facile", goal: "40 min continues", rec: "—" },
    { day: "Samedi",   type: "Allure semi découverte", dur: "50 min", dist: "~7,5 km", int: "Modérée confortable", goal: "20 min faciles + 25 min allure semi + 5 min faciles", rec: "—" },
    { day: "Dimanche", type: "Sortie longue", dur: "1 h 45", dist: "~14–15 km", int: "Très facile", goal: "Plus longue sortie du plan : 1 h 45. Distance indicative, l'important est la durée.", rec: "Marche 2 × 2 min autorisée. Si douleur : stop, on ajuste." } ] },
  { w: 23, step: "", sessions: [
    { day: "Mardi",    type: "Course continue", dur: "35 min", dist: "~5,5 km", int: "Facile", goal: "Volume qui redescend doucement", rec: "—" },
    { day: "Samedi",   type: "Allure semi découverte", dur: "45 min", dist: "~7 km", int: "Modérée confortable", goal: "20 min faciles + 20 min allure semi + 5 min faciles", rec: "—" },
    { day: "Dimanche", type: "Sortie longue", dur: "1 h 20", dist: "~10–11 km", int: "Très facile", goal: "Dernière grosse sortie, un cran en dessous de S22", rec: "—" } ] },
  { w: 24, step: "semaine de décision", sessions: [
    { day: "Mardi",    type: "Course continue", dur: "30 min", dist: "~4,5 km", int: "Facile", goal: "Course de confirmation : tout est fluide ? Douleurs ? Sommeil ?", rec: "Note tout dans le Suivi." },
    { day: "Samedi",   type: "Allure semi découverte", dur: "40 min", dist: "~6 km", int: "Modérée confortable", goal: "20 min faciles + 15 min allure semi + 5 min faciles", rec: "Dernier contact avec l'allure cible." },
    { day: "Dimanche", type: "Course longue de validation", dur: "1 h 30 – 1 h 45", dist: "~13–15 km", int: "Facile, conversation possible", goal: "Validation finale : si tu termines 13–15 km en 1 h 45 sans douleur et en parlant, les critères du semi sont réunis (voir onglet Semi).", rec: "Après : bilan complet 24 semaines + décision semi ou prolongation de 4–6 semaines." } ] },
];

// --- PROGRAMME MUSCULATION AU POIDS DU CORPS ---
// 2 séances/semaine (lundi = Séance A, jeudi = Séance B), full body alterné.

const STRENGTH_PHASES = [
  { weeks: [1, 4],   label: "Niveau 1 (S1–S4)",   sets: "2 séries", reps: "6–10 répétitions", rest: "60 à 90 s entre les séries", note: "Arrête chaque série 2 à 3 répétitions AVANT l'échec. Si la technique se dégrade, la série est terminée." },
  { weeks: [5, 8],   label: "Niveau 2 (S5–S8)",   sets: "2 à 3 séries", reps: "8–12 répétitions", rest: "60 à 90 s", note: "Passe à la variante plus dure d'un exercice seulement quand tu fais toutes les séries avec une technique parfaite." },
  { weeks: [9, 16],  label: "Niveau 3 (S9–S16)",  sets: "3 séries", reps: "8–12 répétitions", rest: "90 s", note: "Change de variante UN exercice à la fois, jamais tout le même jour." },
  { weeks: [17, 24], label: "Niveau 4 (S17–S24)", sets: "3 séries", reps: "10–15 répétitions (contrôle lent : 3 s descente)", rest: "90 s", note: "On privilégie l'endurance musculaire et le contrôle, pas la charge ou le nombre maximal." },
];

const EXERCISES = {
  pompes: {
    name: "Pompes", muscles: "Pectoraux, épaules, triceps, gainage",
    technique: "Mains un peu plus larges que les épaules. Corps aligné : oreilles – hanches – chevilles sur une même ligne. Descends en 2 secondes jusqu'à ce que la poitrine approche le sol, coudes à ~45° du buste (pas écartés à 90°), puis pousse. Le bassin ne s'affaisse jamais.",
    errors: "Bassin qui tombe, coudes complètement écartés, tête qui plonge en premier, demi-amplitude.",
    easier: "Pompes contre un mur → pompes mains sur une table → pompes sur les genoux.",
    harder: "Pompes classiques → pompes pieds surélevés (escalier) → pompes prises serrées.",
  },
  squat: {
    name: "Squat", muscles: "Quadriceps, fessiers, mollets stabilisateurs",
    technique: "Pieds largeur d'épaules. Dos droit, poitrine ouverte. Descends comme pour t'asseoir : hanches en arrière, genoux dans l'axe des pieds. Descends le plus bas possible SANS arrondir le dos, remonte en poussant le sol.",
    errors: "Genoux qui rentrent vers l'intérieur, talons qui décollent, dos qui s'arrondit, regard au sol.",
    easier: "Squat assis/relance : place une chaise derrière toi et touche-la légèrement.",
    harder: "Squat complet → squat tempo 3 s de descente → squat avec pause de 2 s en bas.",
  },
  fentes: {
    name: "Fentes", muscles: "Quadriceps, fessiers, équilibre",
    technique: "Grand pas en avant. Le genou avant reste au-dessus de la cheville, jamais devant les orteils. Le genou arrière descend vers le sol sans le toucher. Buste droit. Remonte en poussant avec la jambe avant.",
    errors: "Genou avant qui dépasse très loin, buste qui penche, déséquilibre en roulant sur le côté.",
    easier: "Fente courte en tenant un mur ou une chaise.",
    harder: "Fentes statiques → fentes marchées → fentes arrière (plus douces pour le genou).",
  },
  planche: {
    name: "Gainage frontal (planche)", muscles: "Abdominaux, muscles profonds, épaules",
    technique: "Appui sur les avant-bras et les orteils (ou genoux en variante facile). Corps aligné, bassin en légère rétroversion (ne creuse pas le dos). Respire normalement — ne bloque pas ta respiration.",
    errors: "Bassin trop haut ou trop bas, épaules effondrées, respiration bloquée, tenir plus longtemps en déformant.",
    easier: "Planche sur les genoux → planche mains sur une table.",
    harder: "Planche chevilles 30–45 s → planche avec levez-jambes alternées lentes.",
  },
  deadbug: {
    name: "Dead-bug (insecte mort)", muscles: "Abdominaux profonds, coordination, lombaires protégées",
    technique: "Allongé sur le dos, bras vers le plafond, genoux à 90°. Colle le bas du dos au sol. Tends lentement un bras vers l'arrière et la jambe opposée vers l'avant, sans que le dos se décolle. Reviens et change de côté.",
    errors: "Bas du dos qui se décolle, mouvement rapide, respiration bloquée.",
    easier: "Bouge seulement les bras, ou seulement les jambes.",
    harder: "Dead-bug avec les jambes complètement tendues.",
  },
  birddog: {
    name: "Bird-dog (chien d'arrêt)", muscles: "Lombaires, fessiers, stabilité du tronc",
    technique: "À quatre pattes, dos plat comme une table. Tends le bras droit et la jambe gauche en même temps, à l'horizontale. Tiens 2–3 s sans que le bassin bascule. Change de côté.",
    errors: "Dos qui se creuse ou s'arrondit, bassin qui penche, trop vite.",
    easier: "Tends seulement le bras, puis seulement la jambe.",
    harder: "Tiens 5 s la position, ou fais des cercles lents avec le bras.",
  },
  rowing: {
    name: "Rowing inversé (table ou barrière basse)", muscles: "Haut du dos, biceps, posture",
    technique: "Allonge-toi sous une table solide (ou une barrière basse). Attrape le bord, corps gainé et aligné. Tire ta poitrine vers le bord en serrant les omoplates, coudes le long du corps. Redescends en 3 secondes.",
    errors: "Bassin qui tombe, coups de reins, épaules remontées vers les oreilles.",
    easier: "Corps plus vertical : penche-toi en tenant une barrière, pieds proches.",
    harder: "Corps plus horizontal (pieds plus loin), puis une prise plus large.",
  },
  ytw: {
    name: "Y-T-W au sol", muscles: "Haut du dos, épaules (deltoïdes postérieurs), posture",
    technique: "Allongé sur le ventre, bras au-dessus de la tête. Décolle légèrement la poitrine et dessine lentement des Y, puis des T, puis des W avec les bras. 10 petites répétitions par lettre. Menton rentré.",
    errors: "Hausser les épaules, mouvements brusques, cambrer excessivement le dos.",
    easier: "Fais les lettres seulement avec les bras posés presque au sol.",
    harder: "Ajoute une pause de 2 s dans chaque position.",
  },
  dips: {
    name: "Dips sur chaise (triceps)", muscles: "Triceps, épaules, poitrine",
    technique: "Mains sur le bord d'une chaise STABLE contre un mur, hanches proches de la chaise, genoux fléchis. Descends en pliant les coudes vers l'arrière (~90° max), remonte. Les coudes restent serrés.",
    errors: "Hanches trop loin de la chaise, descendre trop bas, épaules hautes, chaise instable.",
    easier: "Genoux plus pliés (pieds proches) = plus facile.",
    harder: "Jambes plus tendues → une seule jambe tendue.",
  },
  pike: {
    name: "Pike push-up (pompes en V inversé)", muscles: "Épaules (deltoïdes), trapèzes, triceps",
    technique: "Position du « V inversé » : mains et pieds au sol, hanches hautes. Baisse le sommet de la tête vers le sol entre tes mains, coudes vers l'arrière. Remonte.",
    errors: "Descendre la tête en avant des mains, dos rond, amplitude trop grande trop vite.",
    easier: "Pike sur les genoux, ou hanches moins hautes.",
    harder: "Pieds surélevés d'une marche.",
  },
  pont: {
    name: "Pont fessier", muscles: "Fessiers, ischio-jambiers, lombaires",
    technique: "Sur le dos, genoux pliés, pieds à plat. Pousse dans les talons et monte le bassin jusqu'à l'alignement genoux–hanches–épaules. Serre les fessiers 1 s en haut. Redescends vertèbre par vertèbre.",
    errors: "Pousser avec les pointes, creuser le dos en haut, monter trop haut (hyperextension).",
    easier: "Pont deux jambes, petite amplitude.",
    harder: "Pont une jambe tendue → pont avec pause 3 s en haut.",
  },
  mollets: {
    name: "Extensions de mollets sur marche", muscles: "Mollets",
    technique: "Debout sur le bord d'une marche, talons dans le vide (tient une rampe ou un mur). Montes sur la pointe le plus haut possible, tiens 1 s, descends lentement sous le niveau de la marche.",
    errors: "Rebondir, mouvement partiel vers le bas, s'appuyer trop fort sur les bras.",
    easier: "Deux jambes, amplitude réduite.",
    harder: "Une jambe à la fois, tempo lent en descente.",
  },
  chaise: {
    name: "Chaise isométrique (mur)", muscles: "Quadriceps, fessiers, endurance des jambes",
    technique: "Dos plaqué au mur, glisse jusqu'à avoir les cuisses proche de l'horizontale (moins bas si c'est dur). Genoux à 90° max, au-dessus des chevilles. Tiens en respirant normalement.",
    errors: "Genoux devant les orteils, dos qui se décolle du mur, bloquer la respiration.",
    easier: "Cuisses moins descendues (120°).",
    harder: "Tiens 45–60 s.",
  },
  superman: {
    name: "Superman gainage dorsal", muscles: "Lombaires, fessiers, dos",
    technique: "Sur le ventre, bras devant. Décolle doucement bras et poitrine quelques centimètres, tiens 3 s, reviens. Le regard reste au sol (nuque neutre).",
    errors: "Décoller trop haut, tirer la nuque en arrière, enchaîner trop vite.",
    easier: "Bras seulement, ou jambes seulement.",
    harder: "Superman avec les bras en T ou en Y.",
  },
  plancheLat: {
    name: "Gainage latéral", muscles: "Obliques, taille, stabilité du bassin",
    technique: "Sur le côté, appui sur l'avant-bras, coude sous l'épaule. Monte le bassin pour aligner épaule–bassin–chevilles (ou genoux en variante facile). Tiens en respirant.",
    errors: "Bassin qui tombe, épaule qui s'effondre, rotation du buste.",
    easier: "Genoux pliés au sol.",
    harder: "Pieds empilés, 30–45 s par côté.",
  },
};

const STRENGTH_SESSIONS = [
  {
    id: "A", name: "Séance A — Poussée & jambes", day: "Lundi", time: "25–35 min (échauffement inclus)",
    blocks: [
      { ex: "pompes",    sets: "2–3", reps: "6–12", rest: "90 s" },
      { ex: "squat",     sets: "2–3", reps: "8–12", rest: "90 s" },
      { ex: "rowing",    sets: "2–3", reps: "8–12", rest: "90 s" },
      { ex: "planche",   sets: "2",   reps: "20–40 s de tenue", rest: "60 s" },
      { ex: "pont",      sets: "2",   reps: "10–15", rest: "60 s" },
      { ex: "mollets",   sets: "2",   reps: "12–15", rest: "45 s" },
    ],
  },
  {
    id: "B", name: "Séance B — Tirage, épaules & gainage", day: "Jeudi", time: "25–35 min (échauffement inclus)",
    blocks: [
      { ex: "fentes",      sets: "2–3", reps: "8–10 par jambe", rest: "90 s" },
      { ex: "dips",        sets: "2–3", reps: "6–10", rest: "90 s" },
      { ex: "ytw",         sets: "2",   reps: "10 par lettre (Y, T, W)", rest: "60 s" },
      { ex: "birddog",     sets: "2",   reps: "8 par côté", rest: "45 s" },
      { ex: "deadbug",     sets: "2",   reps: "8 par côté", rest: "45 s" },
      { ex: "plancheLat",  sets: "2",   reps: "20–30 s par côté", rest: "60 s" },
      { ex: "chaise",      sets: "1–2", reps: "30–45 s de tenue", rest: "60 s" },
    ],
  },
];

// --- BILAN INITIAL (prudent, aucun test maximal) ---
const BILAN_TESTS = [
  { name: "Test de conversation en marche/course", how: "Après 3 séances d'échauffement de la semaine 1 : cours 5 min à l'allure où tu peux parler. Est-ce : facile / moyen / difficile ? Note-le, ne chronomètre rien de maximal.", when: "Semaine 1" },
  { name: "Pompes avec technique propre", how: "Compte combien de pompes (genoux autorisées) tu peux faire avec une technique PARFAITE, et arrête 2 répétitions avant l'échec. Jamais jusqu'au max.", when: "Semaine 1" },
  { name: "Tenue de planche", how: "Tiens la planche (genoux autorisés) tant que la position est parfaite. Dès que le bassin bouge, c'est terminé.", when: "Semaine 1" },
  { name: "Marche rapide 20 min", how: "20 min de marche rapide en forêt. Relevé de l'effort ressenti (1 à 10) à la fin.", when: "Semaine 1" },
];

// --- NUTRITION ---
const NUTRITION_PRINCIPES = [
  { role: "Glucides", why: "Le carburant du muscle et du cerveau. Indispensables avant et après les séances longues.", sources: "Pain, pâtes, riz, pommes de terre, semoule, flocons d'avoine, légumineuses, fruits" },
  { role: "Protéines", why: "Réparent et construisent les muscles après l'entraînement. Essentielles pendant la croissance.", sources: "Œufs, lait, yaourts, fromage blanc, poulet, thon/sardines (conserve), lentilles, pois chiches, haricots blancs" },
  { role: "Lipides", why: "Énergie d'endurance, hormones, absorption des vitamines. Ne pas les supprimer.", sources: "Huile de colza/olive, noix, cacahuètes non salées, sardines, maquereau" },
  { role: "Fer", why: "Transport de l'oxygène. Un déficit fatigue et fait stagner la course. Les adolescentes et adolescents sportifs sont les plus exposés.", sources: "Viande rouge (2×/sem), lentilles, épinards + vitamine C (citron, orange) pour mieux l'absorber" },
  { role: "Calcium & vitamine D", why: "La croissance osseuse jusqu'à ~20 ans + les impacts de la course : le squelette a besoin de matière.", sources: "Lait, yaourt, fromage, eaux minérales calciques, sardines avec arêtes ; vitamine D : soleil + poisson gras" },
  { role: "Hydratation", why: "Une perte de 2 % d'eau = performance en baisse et risque de blessure en hausse.", sources: "Eau du robinet avant, pendant (si > 1 h) et après l'effort. Pas besoin de boissons sucrées sauf effort > 1 h 15." },
];

const NUTRITION_JOURNEES = [
  {
    title: "Journée type — jour d'entraînement (18 h 30)",
    budget: "Économique, aliments ordinaires",
    repas: [
      { nom: "Petit-déjeuner", contenu: "Flocons d'avoine + lait + banane ou pomme · pain + beurre + confiture · eau ou lait · 1 fruit" },
      { nom: "Déjeuner (cantine/maison)", contenu: "Féculent généreux (pâtes, riz, pommes de terre) + viande/poisson/œuf ou légumineuses + légumes + pain + yaourt + fruit" },
      { nom: "Goûter avant séance (17 h – 17 h 30)", contenu: "Pain + chocolat ou barre de céréales simple, ou banane + eau. Léger, jamais copieux juste avant de courir." },
      { nom: "Dîner (20 h 30, après séance)", contenu: "Assiette normale du repas familial + une part de féculent en plus + laitage ou fromage blanc. Rien de compliqué : le dîner après séance EST la récupération." },
      { nom: "Collation post-effort si dîner > 45 min après", contenu: "Un verre de lait ou un yaourt + un fruit, ou du pain + un morceau de fromage." },
    ],
  },
  {
    title: "Journée type — jour de repos ou d'école sans séance",
    budget: "Économique",
    repas: [
      { nom: "Petit-déjeuner", contenu: "Pain/tartines + beurre + laitage + fruit. Si tu sautes le petit-déj : au moins un fruit + un laitage." },
      { nom: "Déjeuner", contenu: "Repas familial ou cantine classique : le même contenu qu'un jour d'entraînement, un peu moins de féculent." },
      { nom: "Goûter", contenu: "Pain + carré de chocolat + fruit, ou poignée de noix/cacahuètes + fruit." },
      { nom: "Dîner", contenu: "Soupe de légumes + féculent + protéine (œufs, thon, fromage, légumineuses) + laitage." },
    ],
  },
];

const NUTRITION_BUDGET = [
  "Œufs : la meilleure protéine au meilleur prix. 1 à 2 par jour sans problème.",
  "Lentilles, pois chiches, haricots blancs en sec : la source de protéines la moins chère + fer + fibres.",
  "Flocons d'avoine : petit-déj du sportif économique par excellence.",
  "Sardines et maquereau en boîte : oméga-3 + calcium + vitamine D à petit prix.",
  "Lait et fromage blanc nature : protéines + calcium, à laisser nature et sucrer avec un fruit.",
  "Pommes, bananes, carottes, pommes de terre : les fruits/légumes les moins chers de l'année.",
  "Aucun complément alimentaire nécessaire à ton âge et à ton niveau. Ni protéines en poudre, ni vitamines en gélules : une assiette normale bien composée suffit.",
];

const NUTRITION_REGLES = [
  "Ne saute pas le petit-déjeuner les jours de séance : sinon le corps « paye » l'après-midi.",
  "Mange 1 h 30 à 2 h avant la course si possible, ou une petite collation 30–45 min avant.",
  "Dans les 30 min après l'effort : eau + glucides + protéines (lait, yaourt, pain, fruit).",
  "Le repas familial reste la base : ajoute une portion de féculent ou de protéine en plus, ne change pas tout le menu.",
  "Aucun objectif de perte de poids. Ton poids va naturellement évoluer avec la croissance et le sport : ce n'est pas un sujet.",
  "Si tu perds du poids sans raison, si tu es constamment fatigué ou si tes règles/freins de croissance sont en cause → avis médical.",
];

// --- RÉCUPÉRATION & PRÉVENTION ---
const RECOVERY_GUIDE = [
  {
    title: "Avant chaque séance : échauffement (8–10 min)",
    items: [
      "3 min de marche rapide puis trot très léger (2 min).",
      "Mobilité dynamique : 10 rotations de bras, 10 rotations de hanches, 10 squats lents, 8 fentes sur place, 10 montées de genoux sur place.",
      "2 × 15 s d'accélérations très progressives (80 % max), jamais de sprint sec à froid.",
      "Pour la musculation : 5 min de vélo/marche + 1 série très légère du premier exercice.",
    ],
  },
  {
    title: "Après chaque séance : retour au calme (8–10 min)",
    items: [
      "Marche 3–5 min après la course : jamais de stop sec.",
      "Étirements doux 15–20 s par muscle, SANS forcer, sans rebond (mollets, quadriceps, ischio, fessiers, dos).",
      "Pour la musculation : 3 min de mobilité épaules/hanches + boire.",
      "Douche tiède, pas glacée.",
    ],
  },
  {
    title: "Reconnaître une fatigue excessive (feu rouge)",
    items: [
      "Pouls au réveil plus élevé que d'habitude plusieurs jours de suite.",
      "Sommeil qui se dégrade alors que tu dors pareil.",
      "Irritabilité, perte d'envie générale, courbes de performance qui plafonnent 2–3 semaines.",
      "Douleur musculaire qui dure plus de 4–5 jours, ou qui revient à chaque séance.",
      "Règle simple : 2 jours de fatigue anormale = 1 jour de repos complet, même si le planning prévoyait une séance.",
    ],
  },
  {
    title: "Douleur : comment réagir",
    items: [
      "Douleur musculaire diffuses 24–48 h après une séance normale = courbatures, c'est OK.",
      "Douleur PENDANT l'effort, localisée (genou, tibia, talon, hanche) ou qui s'aggrave en courant = on arrête, pas de « je finis quand même ».",
      "Douleur qui rend la démarche anormale, ou qui persiste le lendemain matin = 2–3 jours sans course, et avis médical si ça persiste 1 semaine.",
      "Tibia/talon douloureux au début de la course qui s'estompe ensuite = suspect chez le débutant (périostite possible) → avis médical, ne pas « courir à travers ».",
    ],
  },
  {
    title: "Prévention des blessures (les vrais leviers)",
    items: [
      "Le chef d'accusation n° 1 : augmenter trop vite. Le plan prévoit +5–10 % de volume max par semaine, avec 1 semaine allégée sur 4.",
      "Chaussures de running dédiées, pas tes chaussures de ville ou de badminton.",
      "Ne court pas deux jours de suite les 8 premières semaines (le plan le respecte).",
      "Dormir 8–10 h : la réparation se fait la nuit, pas dans la séance.",
      "Ne compense jamais une séance ratée : tu la sautes, et tu continues le plan normalement.",
    ],
  },
];

// --- CRITÈRES DE DÉCISION SEMI-MARATHON ---
const SEMI_CRITERIA = [
  "Tu as terminé la sortie longue de la semaine 22 (1 h 45 / ~14–15 km) sans douleur et sans marche forcée excessive.",
  "Tu as fait un 10 km continu en 1 h 10 ou moins lors du repère de la semaine 16, en gardant une marge (tu pouvais encore parler).",
  "Aucune douleur articulaire ou tendineuse persistante dans les 4 dernières semaines.",
  "Tu as réalisé au moins 85 % des séances prévues depuis la semaine 17 (régularité > performance).",
  "Ton sommeil et ton humeur sont stables, sans signes de fatigue excessive.",
  "Tu as un avis médical favorable (voir ci-dessous) et des chaussures de running en bon état (moins de 600–800 km).",
];

const MEDICAL_FLAGS = [
  "Douleur au poitrine, malaise vertigineux ou essoufflement anormal pendant l'effort → arrêt immédiat + médecin.",
  "Antécédent familial de problème cardiaque précoce (< 50 ans) → consultation cardiologique avant de commencer.",
  "Douleur persistante > 7 jours au tibia, genou, talon ou hanche → avis médical avant de reprendre.",
  "Fatigue chronique, perte de poids involontaire, troubles du sommeil malgré le repos → avis médical.",
  "Consultation de départ recommandée : médecin traitant, pour valider la reprise sportive et parler du projet semi-marathon. Chez un adolescent qui reprend le sport, c'est un réflexe de prévention, pas une formalité.",
];

// --- PLANNING HEBDOMADAIRE ---
const WEEK_SCHEDULE = [
  { day: "Lundi",    main: "Musculation — Séance A", alt: "25–35 min", color: "muscu",
    note: "Full body, poids du corps. Échauffement inclus. Arrête chaque série 2–3 reps avant l'échec." },
  { day: "Mardi",    main: "Course à pied — Séance 1", alt: "20–40 min", color: "run",
    note: "Endurance fondamentale ou marche/course selon la semaine. Test de conversation en continu." },
  { day: "Mercredi", main: "Repos actif", alt: "10–15 min", color: "mobility",
    note: "Mobilité douce : hanches, chevilles, épaules, dos. Pas d'effort. La croissance se fait ici." },
  { day: "Jeudi",    main: "Musculation — Séance B", alt: "25–35 min", color: "muscu",
    note: "Full body variante : tirage, épaules, gainage. Jamais intensément les mêmes muscles deux jours de suite." },
  { day: "Vendredi", main: "Badminton (déjà en place)", alt: "—", color: "sport",
    note: "Compte comme séance de la semaine. Pas de musculation jambes intense le même jour." },
  { day: "Samedi",   main: "Course à pied — Séance 2", alt: "20–50 min", color: "run",
    note: "Technique, allure, variations douces. Le matin si possible, pour garder le soir libre." },
  { day: "Dimanche", main: "Course longue (ou marche)", alt: "25 min → 1 h 45", color: "run",
    note: "La séance qui construit le semi. Allure lente, en forêt, avec ton ami si possible." },
];

// --- SUIVI : questions hebdomadaires ---
const SURVEY_QUESTIONS = [
  { id: "seances", label: "Séances de course faites cette semaine", type: "number", min: 0, max: 3 },
  { id: "muscu", label: "Séances de musculation faites", type: "number", min: 0, max: 2 },
  { id: "sommeil", label: "Sommeil moyen (h/nuit)", type: "number", min: 0, max: 14 },
  { id: "respi", label: "Facilité respiratoire en course", type: "choice", options: ["Très facile", "Facile", "Moyen", "Difficile"] },
  { id: "jambes", label: "Jambes en fin de semaine", type: "choice", options: ["Fraîches", "Lourdes mais OK", "Très lourdes", "Douloureuses"] },
  { id: "douleur", label: "Douleur localisée (genou, tibia, talon…)", type: "choice", options: ["Aucune", "Légère passagère", "Légère persistante", "Marquée"] },
  { id: "motivation", label: "Motivation (1 à 5)", type: "number", min: 1, max: 5 },
  { id: "technique", label: "Maîtrise technique musculation", type: "choice", options: ["Facile", "Correcte", "Difficile à garder propre"] },
];
