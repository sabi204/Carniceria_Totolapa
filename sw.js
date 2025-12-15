// ------------ 4-PROGRAMACIÓN PRINCIPAL DE SERVICE WORKERS ---------------------
// Asignar nombre y versión de cache
const CACHE_NAME = 'v1.1_cache_Sa_Ryes_PWA';//Nombre de la cahe, puedes cambiar la version cuando actualices archivos importantes.
// Ficheros a cachear en la App, aquí defines qué archivos se guardarán en la caché del navegador 
// para que tu aplicación funcione sin conexión (offline).
var urlsToCache = [
    './',                    // la raíz (index.html)
    './Index.html',          // archivo principal
    './form.html',           //archivo del formulario
    './main.js', 
    './manifest.json',       // manifiesto de la app
    './styles.css',     // estilos
    './sw.js'           // script principal
];
//Evento de instalación: cachear archivos
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
        .then(cache => {
            return cache.addAll(urlsToCache)
            .then(() => {
                self.skipWaiting();
            })
            .catch(err => {
                console.log('Error al cachear', err);
            });
        })
    );
});
//✅Siempre usa rutas relativas (./archivo.html, ./css/style.css), 
// no absolutas (http://...).

//✅Cada vez que actualices archivos importantes, cambia la versión del 
// caché (v2_cache_...) para que el navegador descargue la nueva versión.




//--------------------------Evento de activacion: Limpiar cavhe antigua---------------------------------
self.addEventListener('activate', e => { // el evento activate se activa cuando el service worker toma el control.
    const cacheWhitelist = [CACHE_NAME];//Lista blanca de cahes que deben conservarce.
    e.waitUntil(//waitUntil() asegura que el service wrker no se considere activo hasta que la promesa dentro de el se resuelva.
        caches.keys() //Se obtiene todas las claves (nombres) de las caches existentes.
        .then(cacheNames => {//Una vez que se obtienen las claves, se ejecuta esta funcion. 
            return Promise.all(//Promise.all() espera a que todas las pro,esas dentro del array se resuelvan.
                cacheNames.map(cacheName => {//Itera sobre cada nombre de cahe.
                    if (cacheWhitelist.indexOf(cacheName)=== -1) {//Si el nombre de la cache no esta en la lista blanca.
                        return caches.delete(cacheName);//...elimina esa cache.

                    }

                })

            );
        })
        .then(() => {
            self.clients.claim(); //Hace que el service worker tome el control de todas las paginas bajo su alcance inmediata
        })
    );
    
});

//----------------------Evento fetch: respondre con cache o red--------------------------------------
self.addEventListener('fetch', e => {// El evento fetch se activa para cada solicitud de red actualizado por la pagina.
    e.respondWith( //respondWith() permite al service worker proporcionar una respuesta personalizada a la solicitud.
        caches.match(e.request)//Busca en la cache una respuesta que coincida con la solicitud.
        .then(res => {//Una que se obtiene la respuesta de la cache (si existe), se ejecuta esta funcion.
            if (res) {// si se encontro una respuesta en la cache.
                return res;//...Devuelvela
            }
            return fetch(e.request);//Si no se encontro en la cahe, realiza la solicitud a la red.
        })
    );
});

//-------------FIN PROGRAMACION PRINCIPAL DE SERVICE WORKER--------------------
self.addEventListener('message', event => {//Escucha mensajes enviados al service worker.
    if (event.data.action === 'skiWaiting'){//Si el mensaje tiene la accion 'skiWaiting'.
        self.skipWaiting();// Fuerza al service worker a activarse inmediatamente.
    }
});