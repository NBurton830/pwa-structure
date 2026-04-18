/**
 * Listen for the push event and show a notification.
 */
self.addEventListener('push', (event) => {
  console.log('[Service Worker] Push Received.');

  let data = { title: 'New Message', body: 'You have a new notification.' };

  if (event.data) {
    try {
      data = event.data.json();
    } catch (e) {
      data.body = event.data.text();
    }
  }

  console.log('[Service Worker] Notification Data:', data);

  const options = {
    body: data.body,
    icon: '/icon-192x192.png', // Replace with your actual icon path
    badge: '/badge-72x72.png', // Replace with your actual badge path
    data: {
      url: data.url || '/'
    }
  };

  event.waitUntil(
    self.registration.showNotification(data.title, options)
      .then(() => console.log('[Service Worker] Notification shown.'))
      .catch((err) => console.error('[Service Worker] Error showing notification:', err))
  );
});

/**
 * Handle notification click events (e.g., opening a specific URL).
 */
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(clients.openWindow(event.notification.data.url));
});