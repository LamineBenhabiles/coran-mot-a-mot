import { connecterSalons } from "./salons-connexion.js";

export async function partagerFavori(favori, choix) {
  if (!/^[a-f0-9]{48}$/.test(choix.id) || typeof choix.pseudo !== "string") return;
  const { db, base, utilisateur } = await connecterSalons();
  const lien = new URL(location.pathname, location.origin);
  lien.searchParams.set("v", favori.v);
  const reference = "Sourate " + favori.s + ", verset " + favori.v;
  const extrait = [favori.a, favori.fr].filter(Boolean).join("\n");
  const limite = 1000 - reference.length - lien.href.length - 2;
  const contenu = extrait.length > limite ? extrait.slice(0, limite - 2) + "…" : extrait;
  const texte = [reference, contenu, lien.href].filter(Boolean).join("\n");
  const cible = db.ref(base, "salons/" + choix.id + "/messages");
  await db.set(db.push(cible), { uid: utilisateur.uid, pseudo: choix.pseudo, texte });
}
