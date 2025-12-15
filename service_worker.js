// Evento: clic en notificación
self.addEventListener('notificationclick', event => {
    event.notification.close();

    if (event.action === 'responder') {
        // Simula abrir un cuadro de respuesta
        event.waitUntil(
            clients.openWindow('https://web.whatsapp.com/')
        );

    } else if (event.action === 'ver') {
        // Simula abrir el chat
        event.waitUntil(
            clients.openWindow('https://web.whatsapp.com/')
        );

    } else {
        event.waitUntil(
            clients.openWindow('https://web.whatsapp.com/')
        );
    }
});