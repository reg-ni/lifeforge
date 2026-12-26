// ===== SERVICE WORKER LIFEFORGE =====
// Cache les fichiers pour que l'app fonctionne hors ligne

const CACHE_NAME = 'lifeforge-v1';
const FILES_TO_CACHE = [
  './',
  './index.html',
  './renforcement.html',
  './etirements.html',
  './parcours.html',
  './boutique.html',
  './objectifs.html',
  './succes.html',
  './journal.html',
  './stats.html',
  './reglages.html',
  './shared.js',
  './character.js',
  './manifest.json'
];

// Installation : mettre en cache les fichiers
self.addEventListener('install', (event) => {
  console.log('[SW] Installation...');
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[SW] Mise en cache des fichiers');
      return cache.addAll(FILES_TO_CACHE).catch((err) => {
        console.warn('[SW] Certains fichiers n\'ont pas pu être mis en cache :', err);
      });
    })
  );
  self.skipWaiting();
});

// Activation : supprimer les anciens caches
self.addEventListener('activate', (event) => {
  console.log('[SW] Activation...');
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('[SW] Suppression ancien cache :', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch : servir depuis le cache, sinon réseau
self.addEventListener('fetch', (event) => {
  // Ne pas intercepter les requêtes non-GET
  if (event.request.method !== 'GET') return;
  
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        // Servir depuis le cache, et mettre à jour en arrière-plan
        event.waitUntil(
          fetch(event.request).then((response) => {
            if (response && response.status === 200) {
              return caches.open(CACHE_NAME).then((cache) => {
                cache.put(event.request, response.clone());
              });
            }
          }).catch(() => {})
        );
        return cachedResponse;
      }
      
      // Pas dans le cache : aller sur le réseau
      return fetch(event.request).then((response) => {
        // Mettre en cache la nouvelle réponse
        if (response && response.status === 200) {
          const responseClone = response.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseClone);
          });
        }
        return response;
      }).catch(() => {
        // Hors ligne et pas en cache : page d'erreur
        return new Response('Hors ligne — cette page n\'est pas encore en cache.', {
          status: 503,
          statusText: 'Service Unavailable',
          headers: new Headers({ 'Content-Type': 'text/plain; charset=utf-8' })
        });
      });
    })
  );
});

// Message pour forcer la mise à jour
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});