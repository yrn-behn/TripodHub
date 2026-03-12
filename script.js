// Demo: tripod follows a moving target (cursor) inside the demo stage.
const demoStage = document.getElementById('demoStage');
const target = document.getElementById('target');
const tripod = document.getElementById('tripod');

let tripodPos = { x: 50, y: 150 };
let targetPos = { x: 50, y: 150 };

function clamp(v, a, b){ return Math.max(a, Math.min(b, v)); }

if(demoStage){
    demoStage.addEventListener('mousemove', (e) => {
        const rect = demoStage.getBoundingClientRect();
        targetPos.x = clamp(e.clientX - rect.left, 8, rect.width - 8);
        targetPos.y = clamp(e.clientY - rect.top, 8, rect.height - 8);
        target.style.left = targetPos.x + 'px';
        target.style.top = targetPos.y + 'px';
    });

    // slow follow using lerp for smooth motion
    function animate(){
        tripodPos.x += (targetPos.x - tripodPos.x) * 0.08;
        tripodPos.y += (targetPos.y - tripodPos.y) * 0.06;
        tripod.style.left = tripodPos.x + 'px';
        tripod.style.top = tripodPos.y + 'px';
        requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
}

// Form handling: validate and open mail client with order summary
const orderForm = document.getElementById('orderForm');
if(orderForm){
    orderForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const location = document.getElementById('location').value.trim();
        const message = document.getElementById('message').value.trim();

        if(!name || !phone || !location){
            alert('Please fill name, phone and location.');
            return;
        }

        const subject = encodeURIComponent('Tripod Order — Tripod Hub');
        const body = encodeURIComponent(`Order details:\nName: ${name}\nPhone: ${phone}\nLocation: ${location}\nMessage: ${message}\n\nPrice: Ksh 4,500`);
        // Opens user's mail client; alternatively integrate backend later.
        window.location.href = `mailto:orders@tripodhub.example?subject=${subject}&body=${body}`;
    });
}

// Buy button scrolls to contact form
const buyBtn = document.getElementById('buyBtn');
if(buyBtn){
    buyBtn.addEventListener('click', () =>{
        document.getElementById('contact').scrollIntoView({behavior:'smooth'});
    });
}

// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');
if(menuToggle && siteNav){
    menuToggle.addEventListener('click', () => {
        const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', String(!expanded));
        siteNav.classList.toggle('show');
    });
    // Close menu when a nav link is clicked (mobile)
    siteNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
        siteNav.classList.remove('show');
        menuToggle.setAttribute('aria-expanded','false');
    }));
}

/* Accessibility & subtle UI interactions */
(() => {
    const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Entrance animations: add .is-loaded to body and stagger .animate-up children
    function revealStagger(selectors) {
        const elems = document.querySelectorAll(selectors);
        elems.forEach((el, i) => {
            el.classList.add('animate-up');
            el.style.transitionDelay = (i * 90) + 'ms';
        });
        // trigger
        requestAnimationFrame(() => document.body.classList.add('is-loaded'));
    }

    if(prefersReduced){
        document.body.classList.add('is-loaded');
    } else {
        // run after a short timeout to allow paint
        window.addEventListener('load', () => {
            revealStagger('.hero-text, .hero-demo, #features, #pricing, #contact');
        });
    }

    // Make demo stage keyboard-focusable and add arrow-key controls
    if(demoStage){
        demoStage.tabIndex = 0;
        demoStage.setAttribute('role','application');
        demoStage.addEventListener('keydown', (e) => {
            const step = e.shiftKey ? 20 : 8;
            switch(e.key){
                case 'ArrowLeft': targetPos.x = clamp(targetPos.x - step, 8, demoStage.clientWidth - 8); break;
                case 'ArrowRight': targetPos.x = clamp(targetPos.x + step, 8, demoStage.clientWidth - 8); break;
                case 'ArrowUp': targetPos.y = clamp(targetPos.y - step, 8, demoStage.clientHeight - 8); break;
                case 'ArrowDown': targetPos.y = clamp(targetPos.y + step, 8, demoStage.clientHeight - 8); break;
                default: return;
            }
            target.style.left = targetPos.x + 'px';
            target.style.top = targetPos.y + 'px';
            e.preventDefault();
        });
    }

    // Create a live region for status messages (used on form submit)
    let liveRegion = document.getElementById('liveStatus');
    if(!liveRegion){
        liveRegion = document.createElement('div');
        liveRegion.id = 'liveStatus';
        liveRegion.className = 'visually-hidden';
        liveRegion.setAttribute('aria-live','polite');
        document.body.appendChild(liveRegion);
    }

    // Enhance form submit to update live region before opening mail client
    if(orderForm){
        orderForm.addEventListener('submit', (e) => {
            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const location = document.getElementById('location').value.trim();
            if(!name || !phone || !location){
                // keep existing alert behaviour
                return;
            }
            liveRegion.textContent = 'Preparing email with your order details.';
            // small delay to allow screen readers to pick up the live update
            setTimeout(() => {}, 220);
        });
    }

    // Close mobile menu with Escape key
    document.addEventListener('keydown', (e) => {
        if(e.key === 'Escape'){
            if(siteNav && siteNav.classList.contains('show')){
                siteNav.classList.remove('show');
                if(menuToggle) menuToggle.setAttribute('aria-expanded','false');
            }
        }
    });
})();