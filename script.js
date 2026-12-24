/* script.js : page d'accueil (index.html). Remplit les prix des offres. */

// Prix affichés dans les offres (data-price + data-qty)
document.querySelectorAll("[data-price]").forEach((el) => {
  const q = Number(el.dataset.qty);
  el.textContent = formatDA(tierFor(q).price * q);
});

// Offres de gros : prix par paire + quantité minimale (data-tier-price="1" = Gros, "2" = Super gros)
CONFIG.tiers.forEach((t, i) => {
  const price = document.querySelector(`[data-tier-price="${i}"]`);
  if (!price) return;                                    // le palier 0 (détail) n'a pas de carte
  price.textContent = formatDA(t.price) + " / paire";
  document.querySelector(`[data-tier-note="${i}"]`).textContent = `À partir de ${t.min} paires.`;
  const bouton = document.querySelector(`[data-tier-qty="${i}"]`);
  bouton.dataset.qty = t.min;
  bouton.href = orderUrl(t.min);       // le bouton ouvre la page de commande avec la quantité minimale
});
