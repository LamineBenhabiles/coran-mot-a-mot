let connexion;
export function connecterSalons() {
  if (!connexion) connexion = ouvrirConnexion().catch(erreur => {
    connexion = null;
    throw erreur;
  });
  return connexion;
}
async function ouvrirConnexion() {
  const reponse = await fetch(new URL("./salons-firebase.json", import.meta.url), { cache: "no-cache" });
  if (!reponse.ok) throw Error("Configuration Firebase indisponible");
  const config = await reponse.json();
  if (!config.apiKey || !config.databaseURL) {
    throw Error("Configuration Firebase incomplète");
  }
  const [{ initializeApp }, { getAuth, signInAnonymously }, db] = await Promise.all([
    import("https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js"),
    import("https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js"),
    import("https://www.gstatic.com/firebasejs/11.10.0/firebase-database.js")
  ]);
  const app = initializeApp(config);
  const auth = getAuth(app);
  await auth.authStateReady();
  const utilisateur = auth.currentUser || (await signInAnonymously(auth)).user;
  const base = db.getDatabase(app);
  return { db, base, utilisateur };
}
