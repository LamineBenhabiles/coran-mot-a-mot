import { connecterSalons } from "./salons-connexion.js";

const $ = id => document.getElementById(id);
const etat = message => { $("etat").textContent = message; };
const accueil = $("accueil-salons");
const entree = $("entree");
const discussion = $("discussion");
const formulaire = $("envoyer");
const envoyer = formulaire.querySelector("button");
const cleSalons = "salons-visites";
const codeValide = /^[a-f0-9]{48}$/;

function salonsVisites() {
  try { return Object.entries(JSON.parse(localStorage.getItem(cleSalons) || "{}")); }
  catch { return []; }
}

function memoriser(code, nom) {
  try { localStorage.setItem(cleSalons, JSON.stringify(Object.fromEntries([[code, nom], ...salonsVisites().filter(([id]) => id !== code)]))); }
  catch { /* Le salon reste accessible par son lien. */ }
}

function urlSalon(code) {
  const url = new URL("salons.html", location.href);
  url.hash = code;
  return url.href;
}

function codeInvitation() {
  return Array.from(crypto.getRandomValues(new Uint8Array(24)), octet => octet.toString(16).padStart(2, "0")).join("");
}

function action(form, executer) {
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const bouton = form.querySelector("button");
    if (bouton.disabled) return;
    bouton.disabled = true;
    try { await executer(); }
    catch { etat("Action impossible. Vérifie ta connexion et réessaie."); }
    finally { if (form !== formulaire || connecter) bouton.disabled = false; }
  });
}

let connecter = false;
async function demarrer() {
  const { db, base, utilisateur } = await connecterSalons();
  const code = location.hash.slice(1);
  if (!code) {
    for (const [id, nom] of salonsVisites()) {
      if (!codeValide.test(id) || typeof nom !== "string" || nom === "Versets favoris") continue;
      const item = document.createElement("li");
      const lien = document.createElement("a");
      lien.href = urlSalon(id);
      lien.textContent = nom;
      item.append(lien);
      $("mes-salons").append(item);
    }
    accueil.hidden = false;
    etat("");
    action($("creer"), async () => {
      const nom = $("nom").value.trim();
      const pseudo = $("pseudo").value.trim();
      if (!nom || !pseudo) { etat("Indique un nom de salon et un pseudo."); return; }
      if (nom === "Versets favoris") { etat("Choisis un autre nom de salon."); return; }
      const id = codeInvitation();
      await db.set(db.ref(base, "salons/" + id + "/nom"), nom);
      history.replaceState(null, "", urlSalon(id));
      ouvrir(id, nom, pseudo);
      accueil.hidden = true;
    });
    return;
  }
  if (!codeValide.test(code)) { etat("Ce lien d’invitation est invalide."); return; }
  const salle = await db.get(db.ref(base, "salons/" + code + "/nom"));
  if (!salle.exists()) { etat("Ce salon est introuvable."); return; }
  if (salle.val() === "Versets favoris") { etat("Ce salon est fermé."); return; }
  $("titre-entree").textContent = salle.val();
  entree.hidden = false;
  etat("");
  action($("rejoindre"), () => {
    const pseudo = $("invite").value.trim();
    if (!pseudo) { etat("Indique ton pseudo."); return; }
    ouvrir(code, salle.val(), pseudo);
    entree.hidden = true;
  });

  function ouvrir(id, nom, pseudo) {
    memoriser(id, nom);
    discussion.hidden = false;
    $("titre-salon").textContent = nom;
    $("invitation").onclick = () => {
      const lien = $("lien");
      lien.value = urlSalon(id);
      lien.hidden = false;
      lien.focus();
      lien.select();
    };
    const chemin = "salons/" + id;
    const messages = db.ref(base, chemin + "/messages");
    const presence = db.ref(base, chemin + "/presence");
    const onglet = db.push(db.child(presence, utilisateur.uid));
    const statut = db.ref(base, ".info/connected");
    const erreur = () => etat("Connexion au salon interrompue.");
    db.onValue(statut, async valeur => {
      connecter = false;
      envoyer.disabled = true;
      if (valeur.val() !== true) { etat("Connexion au salon…"); return; }
      try {
        await db.onDisconnect(onglet).remove();
        await db.set(onglet, pseudo);
        connecter = true;
        envoyer.disabled = false;
        etat("");
      } catch { erreur(); }
    }, erreur);
    db.onValue(presence, valeur => {
      const noms = [];
      valeur.forEach(compte => {
        const connexion = Object.values(compte.val() || {})[0];
        if (typeof connexion === "string") noms.push(connexion);
      });
      $("en-ligne").textContent = noms.length ? noms.sort((a, b) => a.localeCompare(b, "fr")).join(", ") : "Personne en ligne";
    }, erreur);
    db.onValue(db.query(messages, db.orderByKey(), db.limitToLast(100)), valeur => {
      const liste = $("messages");
      const suivre = liste.scrollHeight - liste.scrollTop - liste.clientHeight < 50;
      const elements = [];
      valeur.forEach(enregistrement => {
        const message = enregistrement.val();
        const ligne = document.createElement("li");
        const auteur = document.createElement("strong");
        auteur.textContent = message.pseudo;
        ligne.append(auteur, " · " + message.texte);
        elements.push(ligne);
      });
      liste.replaceChildren(...elements);
      if (suivre) liste.scrollTop = liste.scrollHeight;
    }, erreur);
    action(formulaire, async () => {
      const champ = $("message");
      const initial = champ.value;
      const texte = initial.trim();
      if (!texte || !connecter) return;
      await db.set(db.push(messages), { uid: utilisateur.uid, pseudo, texte });
      if (champ.value === initial) champ.value = "";
      champ.focus();
    });
  }
}
addEventListener("hashchange", () => location.reload());
demarrer().catch(() => etat("Connexion aux salons impossible pour le moment."));
