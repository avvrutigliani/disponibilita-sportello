// Turni Sportello - "Disponibilità"
// Serve a due cose: permettere ad Android di aggiungere l'icona e fare in modo
// che la pagina arrivi SEMPRE aggiornata (niente copie vecchie tenute dal telefono).
// Non memorizza alcun dato.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  var r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;
  // pagina e file del sito: sempre dalla rete, scavalcando la memoria del browser
  e.respondWith(fetch(r, { cache: 'no-store' }).catch(function () { return fetch(r); }));
});
