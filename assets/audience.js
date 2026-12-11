// Une entrée sur le site, sans identifiant ni historique individuel.
(() => {
  const base = "https://laminebenhabiles.github.io/coran-mot-a-mot/";
  if (!location.href.startsWith(base) || window.top !== window.self) return;
  // Retirer les anciens réglages et témoins de mesure sans toucher à la lecture.
  try {
    localStorage.removeItem("coran-audience-v1");
    sessionStorage.removeItem("coran-flux-ga4");
    for (const item of document.cookie.split(";")) {
      const name = item.trim().split("=")[0];
      if (/^coran_+ga(_[A-Z0-9]+)?$/.test(name))
        document.cookie = name + "=; Max-Age=0; Path=/coran-mot-a-mot/; Secure";
    }
  } catch {}
  const nav = performance.getEntriesByType("navigation")[0];
  if ((nav && nav.type !== "navigate") || document.referrer.startsWith(base)) return;
  function compter() {
    const date = new Intl.DateTimeFormat("sv-SE", {
      timeZone: "America/Toronto", year: "numeric", month: "2-digit", day: "2-digit"
    }).format(new Date());
    fetch("https://appcoran-817cc-default-rtdb.firebaseio.com/visites/" + date + ".json?print=silent", {
      method: "PUT", credentials: "omit", referrerPolicy: "no-referrer",
      keepalive: true, body: JSON.stringify({ ".sv": { increment: 1 } })
    }).catch(() => {});
  }
  if (document.prerendering) document.addEventListener("prerenderingchange", compter, { once: true });
  else compter();
})();
