/* commande.js : page de commande (commander.html) */

const form     = $("order-form");
const wilaya   = $("wilaya");
const delivery = $("delivery");
const quantity = $("quantity");
const address  = $("address");

// Liste des wilayas : "16 - Alger", etc.
wilaya.innerHTML = '<option value="">Choisir…</option>' +
  WILAYAS.map((nom, i) => `<option value="${nom}">${String(i + 1).padStart(2, "0")} - ${nom}</option>`).join("");

// Modes de livraison avec leur prix
delivery.innerHTML = Object.entries(CONFIG.delivery)
  .map(([cle, d]) => `<option value="${cle}">${d.label} (${formatDA(d.fee)})</option>`).join("");

// Calcul du prix (se met à jour en direct)
function updateSummary() {
  const qty   = Math.max(1, Number(quantity.value) || 1);
  const tier  = tierFor(qty);
  const items = qty * tier.price;
  const fee   = CONFIG.delivery[delivery.value].fee;
  $("sum-label").textContent    = tier.name === "Détail" ? "Lunettes" : `Lunettes (tarif ${tier.name.toLowerCase()})`;
  $("sum-items").textContent    = `${qty} × ${formatDA(tier.price)} = ${formatDA(items)}`;
  $("sum-delivery").textContent = formatDA(fee);
  $("sum-total").textContent    = formatDA(items + fee);

  // L'adresse complète n'est obligatoire que pour la livraison à domicile
  const domicile = delivery.value === "domicile";
  address.required = domicile;
  $("address-label").style.display = domicile ? "" : "none";
}
quantity.addEventListener("input", updateSummary);
delivery.addEventListener("change", updateSummary);

// Prépare la page : la quantité vient du lien (commander.html?qty=4)
function showOrder(qty) {
  quantity.value = Math.max(1, Number(qty) || 1);
  form.hidden = false;
  $("order-done").hidden = true;
  updateSummary();
}
showOrder(new URLSearchParams(location.search).get("qty"));

// Envoi : la commande part par WhatsApp (sans serveur, facile pour apprendre)
form.addEventListener("submit", (e) => {
  e.preventDefault();                       // empêche le rechargement de la page
  const d = Object.fromEntries(new FormData(form));   // toutes les réponses dans un objet
  const qty   = Math.max(1, Number(d.quantity));
  const fee   = CONFIG.delivery[d.delivery].fee;
  const tier  = tierFor(qty);
  const total = qty * tier.price + fee;

  const message = [
    "NOUVELLE COMMANDE – Eclipse Store Algeria",
    `Nom : ${d.fullname}`,
    `Téléphone : ${d.phone}`,
    `Wilaya : ${d.wilaya}`,
    `Commune : ${d.commune}`,
    d.delivery === "domicile" ? `Adresse : ${d.address}` : "",
    `Livraison : ${CONFIG.delivery[d.delivery].label}`,
    `Quantité : ${qty} paire(s) à ${formatDA(tier.price)} (tarif ${tier.name.toLowerCase()})`,
    d.note ? `Remarque : ${d.note}` : "",
    `Total à payer à la livraison : ${formatDA(total)}`
  ].filter(Boolean).join("\n");        // enlève les lignes vides

  $("order-text").value = message;
  form.hidden = true;
  $("order-done").hidden = false;
  window.scrollTo(0, 0);
  window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`, "_blank");
});
