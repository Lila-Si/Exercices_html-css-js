/* Evenement bouton (feu d'artifice) */

const container = document.querySelector('.fireworks_container');
const eventButton = document.querySelector('.event_feu');

let fireworks = null;

if (!container) console.error('ERREUR: élément .conteneur introuvabble');
if (!eventButton) console.error('ERREUR: bouton .event_feu introuvabble');

console.log('typeof Fireworks =', typeof Fireworks);
console.log('Fireworks (global) =', Fireworks);

const FireworksCtor = (typeof Fireworks !== 'undefined' && (Fireworks.default || Fireworks)) || null;

if(!FireworksCtor) {
    console.error('Fireworks non chargé ou constructeur introuvable - vérifier le script CDN et ordre des <script>.')
} else {
    fireworks = new FireworksCtor(container, {
        autoresize: true,
        explosion: 9,
        intensity: 45.25,
        gravity: 1.5,
        traceSpeed: 5,
        particles: 100,
        lineWidth: {
            explosion: {
                min: 0,
                max: 5
            },
            trace: {
                min: 0,
                max: 2.90
            },
        }
    });
}


eventButton.addEventListener('click', () => {
    if (fireworks) {
        fireworks.start();
        setTimeout(() => fireworks.stop(), 60000);
    } else {
        console.error('fireworks non initialisé')
    }
});