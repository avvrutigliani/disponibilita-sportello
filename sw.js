// Necessario perché Android permetta di aggiungere l'icona "Disponibilità".
// Non memorizza nulla: la pagina legge sempre i dati aggiornati.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
