self.addEventListener('push', event => {
  const data = event.data?.json() || {};

  self.registration.showNotification(
    data.title || '✈️ Flight Update',
    {
      body: data.body || 'Flight status updated',
      icon: '/icon.png',
      badge: '/icon.png',
    }
  );
});
