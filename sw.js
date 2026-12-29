self.addEventListener('push',e=>{
  e.waitUntil(self.registration.showNotification('Escala das Organistas',{body:e.data.text(),icon:'icone.png'}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();
  e.waitUntil(clients.openWindow('./'));
});
