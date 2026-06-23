/**
 * EduAgent AI - Service Worker for Offline Learning Support
 */

const CACHE_NAME = 'eduagent-ai-cache-v1';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html',
  '/src/style.css',
  '/src/main.js',
  '/src/orchestrator.js',
  '/src/memory.js',
  '/src/rag.js',
  '/src/agents/tutorAgent.js',
  '/src/agents/voiceAgent.js',
  '/src/agents/quizAgent.js',
  '/src/agents/plannerAgent.js',
  '/src/agents/teacherAgent.js',
  '/src/agents/parentAgent.js',
  '/src/agents/careerAgent.js',
  '/src/agents/gamifyAgent.js',
  '/src/agents/accessAgent.js',
  '/src/views/dashboard.js',
  '/src/views/agentConsole.js',
  '/src/views/docSandbox.js',
  '/src/views/peerHub.js',
  '/src/views/visualizer.js'
];

// Install Event - Caching Assets
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('[Service Worker] Pre-caching offline education assets...');
        return cache.addAll(ASSETS_TO_CACHE);
      })
      .then(() => self.skipWaiting())
  );
});

// Activate Event - Cleaning Up Old Caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cache => {
          if (cache !== CACHE_NAME) {
            console.log('[Service Worker] Clearing stale cache:', cache);
            return caches.delete(cache);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event - Cache First with Network Fallback
self.addEventListener('fetch', event => {
  // Only cache GET requests
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request)
      .then(cachedResponse => {
        if (cachedResponse) {
          // Return cached asset
          return cachedResponse;
        }

        // Otherwise fetch from network
        return fetch(event.request)
          .then(networkResponse => {
            // Check if valid response
            if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic') {
              return networkResponse;
            }

            // Clone and cache the new asset
            const responseToCache = networkResponse.clone();
            caches.open(CACHE_NAME)
              .then(cache => {
                cache.put(event.request, responseToCache);
              });

            return networkResponse;
          })
          .catch(() => {
            // Fallback for document navigation if network fails
            if (event.request.mode === 'navigate') {
              return caches.match('/index.html');
            }
          });
      })
  );
});
