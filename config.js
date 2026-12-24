/* config.js : réglages communs, chargé par index.html ET commander.html */
/* =====================================================
   1. CONFIGURATION : c'est ICI que vous changez prix et contacts
   ===================================================== */
const CONFIG = {
  whatsapp: "213XXXXXXXXX",          // votre numéro, format international, sans + ni espaces
  // Prix par paire selon la quantité commandée (EXEMPLES à modifier)
  // min = quantité minimale pour avoir ce prix ; price = prix d'UNE paire en DA
  tiers: [
    { name: "Détail",     min: 1,   price: 500 },
    { name: "Gros",       min: 50,  price: 400 },
    { name: "Super gros", min: 200, price: 300 }
  ],
  delivery: {                        // frais de livraison en DA (exemples à modifier)
    domicile: { label: "À domicile", fee: 600 },
    bureau:   { label: "Au bureau de livraison (stop desk)", fee: 400 }
  }
};

// Les 58 wilayas d'Algérie
const WILAYAS = [
  "Adrar","Chlef","Laghouat","Oum El Bouaghi","Batna","Béjaïa","Biskra","Béchar","Blida","Bouira",
  "Tamanrasset","Tébessa","Tlemcen","Tiaret","Tizi Ouzou","Alger","Djelfa","Jijel","Sétif","Saïda",
  "Skikda","Sidi Bel Abbès","Annaba","Guelma","Constantine","Médéa","Mostaganem","M'Sila","Mascara","Ouargla",
  "Oran","El Bayadh","Illizi","Bordj Bou Arréridj","Boumerdès","El Tarf","Tindouf","Tissemsilt","El Oued","Khenchela",
  "Souk Ahras","Tipaza","Mila","Aïn Defla","Naâma","Aïn Témouchent","Ghardaïa","Relizane","El M'Ghair","El Menia",
  "Ouled Djellal","Bordj Badji Mokhtar","Béni Abbès","Timimoun","Touggourt","Djanet","In Salah","In Guezzam"
];

/* =====================================================
   2. OUTILS (utilisés par les deux pages)
   ===================================================== */
// Donne le tarif (Détail, Gros ou Super gros) qui correspond à une quantité
function tierFor(qty) {
  return CONFIG.tiers.filter((t) => qty >= t.min).pop();   // le dernier palier atteint
}

// Écrit un nombre en dinars : 1500 -> "1 500 DA"
const formatDA = (n) => n.toLocaleString("fr-FR") + " DA";

// Raccourci pour trouver un élément par son id
const $ = (id) => document.getElementById(id);

// Adresse de la page de commande, avec la quantité dans le lien (ex : commander.html?qty=4)
const orderUrl = (qty) => "commander.html?qty=" + qty;
