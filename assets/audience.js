// Mesure d’audience facultative, distincte de la progression de lecture.
(() => {
  if (location.hostname !== "laminebenhabiles.github.io" || !location.pathname.startsWith("/coran-mot-a-mot/")) return;
  const choix = "coran-audience-v1";
  let mesure;
  let demarre = false;
  function preference() {
    try { return localStorage.getItem(choix); } catch { return "non"; }
  }
  async function flux() {
    const cle = "coran-flux-ga4";
    try {
      const cache = sessionStorage.getItem(cle);
      if (/^G-[A-Z0-9]+$/.test(cache)) return cache;
    } catch {}
    const reponse = await fetch("https://firebase.googleapis.com/v1alpha/projects/-/apps/1:11334669501:web:fbde372699f079448293d4/webConfig", {
      headers: { "x-goog-api-key": "AIzaSyCZv85zOAazq8MAnm76B_PjhvceHPmVtJI" },
      referrerPolicy: "no-referrer"
    });
    if (!reponse.ok) return;
    const config = await reponse.json();
    if (config.appId !== "1:11334669501:web:fbde372699f079448293d4" || !/^G-[A-Z0-9]+$/.test(config.measurementId)) return;
    try { sessionStorage.setItem(cle, config.measurementId); } catch {}
    return config.measurementId;
  }
  function demarrer() {
    if (demarre || !mesure || preference() !== "oui") return;
    demarre = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag("consent", "default", {
      analytics_storage: "granted", ad_storage: "denied",
      ad_user_data: "denied", ad_personalization: "denied"
    });
    gtag("js", new Date());
    gtag("config", mesure, {
      page_location: location.origin + location.pathname,
      page_title: document.title,
      page_referrer: "",
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_prefix: "coran",
      cookie_path: "/coran-mot-a-mot/",
      cookie_domain: "none"
    });
    const script = document.createElement("script");
    script.async = true;
    script.referrerPolicy = "no-referrer";
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + mesure;
    document.head.appendChild(script);
  }
  function arreter() {
    if (mesure) window["ga-disable-" + mesure] = true;
    for (const cookie of document.cookie.split(";")) {
      const nom = cookie.trim().split("=")[0];
      if (/^coran_ga(?:_|$)/.test(nom)) document.cookie = nom + "=; Max-Age=0; Path=/coran-mot-a-mot/";
    }
  }
  function demander() {
    if (document.getElementById("audience-choix")) return;
    const panneau = document.createElement("aside");
    panneau.id = "audience-choix";
    panneau.setAttribute("aria-label", "Mesure d’audience");
    panneau.style.cssText = "position:fixed;z-index:150;bottom:calc(12px + env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);width:min(440px,92vw);max-height:65dvh;overflow:auto;border:1px solid var(--line);border-radius:16px;background:var(--card);color:var(--ink);padding:16px;box-sizing:border-box;font:14px/1.5 Literata,serif;box-shadow:0 8px 30px #0004";
    panneau.innerHTML = '<strong>Mesure d’audience</strong><p>Acceptes-tu les témoins de Google Analytics pour compter les visites, les retours et la durée de lecture par page et par sourate ? Google traite ces données et estime ton pays. Tu peux changer ton choix au bas de l’accueil.</p><div style="display:flex;gap:10px"></div>';
    for (const [valeur, libelle] of [["non", "Refuser"], ["oui", "Accepter"]]) {
      const bouton = document.createElement("button");
      bouton.type = "button";
      bouton.textContent = libelle;
      bouton.style.cssText = "flex:1;padding:10px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font:inherit;border-radius:12px";
      bouton.onclick = () => {
        try { localStorage.setItem(choix, valeur); } catch {}
        panneau.remove();
        if (valeur === "non") {
          arreter();
          if (demarre) location.reload();
        } else demarrer();
      };
      panneau.lastElementChild.appendChild(bouton);
    }
    document.body.appendChild(panneau);
  }
  async function initialiser() {
    const gerer = document.getElementById("audience-reglage");
    if (gerer) gerer.onclick = demander;
    if (preference() === "non" && !gerer) return;
    mesure = await flux();
    if (!mesure) return;
    if (gerer) gerer.hidden = false;
    if (preference() === "oui") demarrer();
    else if (!preference()) demander();
  }
  window.addEventListener("storage", event => {
    if (event.key !== choix && event.key !== null) return;
    if (preference() !== "oui") arreter();
    if (demarre) location.reload();
  });
  initialiser().catch(() => {});
})();
