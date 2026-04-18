/**
 * Helper function to convert a base64 VAPID key to a Uint8Array.
 */
function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}

/**
 * Registers the service worker and subscribes the user to push notifications.
 * @param {string} publicVapidKey - Your server's public VAPID key.
 */
export async function subscribeToPush(publicVapidKey) {
  if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
    console.warn('Push messaging is not supported in this browser.');
    return;
  }

  try {
    // 1. Register or get existing Service Worker registration
    // If you are using vite-plugin-pwa, this might already be handled.
    const registration = await navigator.serviceWorker.register('/sw.js', {
      scope: '/',
    });

    // 2. Request notification permission
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') {
      throw new Error('Permission not granted for notifications');
    }

    // 3. Subscribe to the push service
    const subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(publicVapidKey),
    });

    console.log('Successfully subscribed to Push:', subscription);

    // 4. Send the subscription object to your backend server to save it.
    // Replace with your actual backend URL.
    await fetch('http://localhost:5000/api/save-subscription', {
      method: 'POST',
      body: JSON.stringify(subscription),
      headers: {
        'Content-Type': 'application/json',
      },
    });

    return subscription;
  } catch (error) {
    console.error('Error subscribing to push notifications:', error);
  }
}