importScripts("https://cdn.jsdelivr.net/gh/riad1239999/Hauadakbdkla@main/sw.js");

// serves the app page that index.svg saved, as real HTML
addEventListener("fetch", (e) => {
  const path = new URL(e.request.url).pathname;
  if (path === new URL("./app", location.href).pathname) {
    e.respondWith(caches.open("cheesy-shell").then((c) => c.match(path)).then((hit) => hit || Response.redirect(new URL("./index.svg", location.href))));
  }
});
