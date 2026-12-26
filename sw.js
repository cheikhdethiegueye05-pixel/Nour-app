
self.addEventListener("install", event => {
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("notificationclick", event => {
  event.notification.close();

  event.waitUntil(
    clients.openWindow("./")
  );
});

self.addEventListener("push", event => {
  let data = {
    title: "NOUR 🌙",
    body: "Un rappel de prière est arrivé."
  };

  if (event.data) {
    try {
      data = { ...data, ...event.data.json() };
    } catch (error) {}
  }

  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: "./icon-192.png",
      badge: "./icon-192.png"
    })
  );
});
