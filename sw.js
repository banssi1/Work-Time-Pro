const CACHE = "work-time-pro-v1";

const ASSETS = [
    "./",
    "./index.html",
    "./manifest.webmanifest",
    "./icon.svg"
];

self.addEventListener("install", event => {

    self.skipWaiting();

    event.waitUntil(
        caches
            .open(CACHE)
            .then(cache => cache.addAll(ASSETS))
            .catch(() => { /* offline-first is best effort */ })
    );

});

self.addEventListener("activate", event => {

    event.waitUntil(

        caches
            .keys()
            .then(keys => Promise.all(
                keys
                    .filter(key => key !== CACHE)
                    .map(key => caches.delete(key))
            ))
            .then(() => self.clients.claim())

    );

});

self.addEventListener("fetch", event => {

    if (event.request.method !== "GET") {
        return;
    }

    event.respondWith(
        caches
            .match(event.request)
            .then(cached => cached || fetch(event.request))
    );

});

self.addEventListener("notificationclick", event => {

    event.notification.close();

    event.waitUntil(

        self.clients
            .matchAll({
                type: "window",
                includeUncontrolled: true
            })
            .then(clientList => {

                for (const client of clientList) {

                    if ("focus" in client) {
                        return client.focus();
                    }

                }

                if (self.clients.openWindow) {
                    return self.clients.openWindow("./");
                }

            })

    );

});
