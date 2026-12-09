// Code couleur : chaque catégorie a un nom et une couleur (définie dans couleurs.css).
// "souligne: true" = la catégorie est soulignée au lieu d'être colorée.
self.COULEURS = {
  allah:    { nom: "Nom d'Allah", var: "--c-allah" },
  personne: { nom: "Prophète ou personne nommée", var: "--c-personne" },
  paradis:  { nom: "Paradis et récompense", var: "--c-paradis" },
  enfer:    { nom: "Enfer et châtiment", var: "--c-enfer" },
  jour:     { nom: "Jour dernier", var: "--c-jour" },
  ordre:    { nom: "Ordre d'Allah", var: "--c-ordre", souligne: true },
};
// Couleurs activées ou non (mémorisé sur le téléphone, pour tout le site).
try { if (localStorage.getItem("couleurs") === "non") document.documentElement.classList.add("sans-couleurs"); } catch (e) {}
self.basculerCouleurs = function () {
  const off = document.documentElement.classList.toggle("sans-couleurs");
  try { localStorage.setItem("couleurs", off ? "non" : "oui"); } catch (e) {}
  return !off;
};
