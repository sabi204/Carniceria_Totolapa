// main.js - improved, jQuery-free, robust and responsive helpers
(function(){
    'use strict';

    // Register service worker only if supported and on HTTPS or localhost
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
        navigator.serviceWorker.register('./sw.js')
            .then(function(reg){ console.log('ServiceWorker registrado:', reg); })
            .catch(function(err){ console.warn('Fallo al registrar ServiceWorker:', err); });
    } else {
        console.log('ServiceWorker no registrado (no soportado o no es secure).');
    }

    // Smooth scroll for internal anchors (works without jQuery)
    document.addEventListener('click', function(ev){
        var a = ev.target.closest('a');
        if (!a) return;
        var href = a.getAttribute('href');
        if (!href) return;
        // Only handle internal hash links (e.g. #section)
        if (href.startsWith('#') && href.length > 1) {
            var target = document.querySelector(href);
            if (target) {
                ev.preventDefault();
                var top = target.getBoundingClientRect().top + window.pageYOffset - 12; // small offset
                window.scrollTo({ top: top, behavior: 'smooth' });
            }
        }
    }, false);

    // Simple mobile menu toggle
    document.addEventListener('DOMContentLoaded', function(){
        var menu = document.getElementById('menu');
        if (menu) {
            // Create toggle button
            var toggle = document.createElement('button');
            toggle.className = 'menu-toggle';
            toggle.type = 'button';
            toggle.setAttribute('aria-expanded', 'false');
            toggle.setAttribute('aria-label', 'Abrir menú');
            toggle.innerHTML = '&#9776;'; // hamburger

            menu.parentNode.insertBefore(toggle, menu);

            toggle.addEventListener('click', function(){
                menu.classList.toggle('open');
                var expanded = menu.classList.contains('open');
                this.setAttribute('aria-expanded', expanded ? 'true' : 'false');
            });

            // Close menu when clicking outside (mobile)
            document.addEventListener('click', function(e){
                if (!menu.contains(e.target) && !toggle.contains(e.target)) {
                    if (menu.classList.contains('open')) {
                        menu.classList.remove('open');
                        toggle.setAttribute('aria-expanded', 'false');
                    }
                }
            });
        }
    });

})();
