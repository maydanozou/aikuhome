// Kategooria reeglid: esimene sobiv võidab. EXCLUDE'iga sobivad tooted jäetakse saidilt välja.
export const EXCLUDE = /3D|prindi|gooti|gothic|halloween|nimesilt|kärbseseen|seeneriiul|skulptuur|aurupuhasti|toiduaurut|aurukeetja|munakeet|piimakann|tamper|kohvimatt|köögiviljalõikur|küpsiselõikur|koogilõikur|triikimispärl|Ironing Beads/i;
export const EXCLUDE_SLUGS = new Set(["vo5v36f6lp","jg5l0q48vro","il3jfv5ht1o","kkiqibp5m8o","udimsnk2e64"]);
export const RULES = [
  ["koer",   /koer|lemmikloom/i],
  ["lamp",   /lamp|valgusti\b|pirn|projektor|öövalgus|neoon|valgustid|LED-riba|LED valgus|lambivari/i],
  ["tolm",   /tolmuimeja/i],
  ["frit",   /frit|friteer/i],
  ["citrus", /tsitrus|sidrunipress|mahlapress|apelsinimahla/i],
  ["tost",   /röster|tostija|toaster|vahvli|raclette|racleti|grill|võileiva|sandwich|juustugrill/i],
  ["blend",  /blender|smuuti|mikser|segisti|supimasin/i],
  ["kohv",   /kohvimasin|kohvikeetja|kohviveski|moka|espresso|bialetti|brikka|tassimo|caffeo|tilkkohvi/i],
  ["termos", /termoss|termos|termokann|pudel|travel mug|vaakumkann|isolierflask|isolatsiooniga|kruus/i],
  ["kann",   /veekeetja/i],
  ["hakk",   /hakk|haki?ja|chop|moulinette|minilõikur/i],
  ["steam",  /Steam Gun|Steamer|aurutaja|riieteauruti|rõivaauruti|triikimisjaam|aurutriikija|vertikaalne|Duetto/i],
  ["iron",   /(?<![\p{L}\p{N}])ütü(?![\p{L}\p{N}])|triikraud|reisiraud|aurustumisraud|Steam Iron/iu],
];
export function classify(slug, title){
  if (EXCLUDE_SLUGS.has(slug) || EXCLUDE.test(title)) return null;
  const r = RULES.find(([,re]) => re.test(title));
  return r ? r[0] : null;
}

export const CATS = [
  { id: "iron", name: "Triikrauad" },
  { id: "steam", name: "Aurutid ja vertikaaltriikraud" },
  { id: "kann", name: "Veekeetjad" },
  { id: "blend", name: "Blenderid ja mikserid" },
  { id: "kohv", name: "Kohvimasinad" },
  { id: "tost", name: "Röstrid, grillid ja vahvlid" },
  { id: "hakk", name: "Hakkijad" },
  { id: "citrus", name: "Tsitruspressid" },
  { id: "frit", name: "Fritüürid" },
  { id: "tolm", name: "Tolmuimejad" },
  { id: "termos", name: "Termosed ja pudelid" },
  { id: "lamp", name: "Lambid" },
  { id: "koer", name: "Koeratooted" },
];
