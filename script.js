/* ── CURSOR ── */
const cur = document.getElementById('cur');
const cur2 = document.getElementById('cur2');
document.addEventListener('mousemove', function(e) {
    cur.style.left = e.clientX + 'px';
    cur.style.top = e.clientY + 'px';
    setTimeout(function() {
        cur2.style.left = e.clientX + 'px';
        cur2.style.top = e.clientY + 'px';
    }, 80);
});
document.querySelectorAll('a, button, .card, .flt, .feat-thumb').forEach(function(el) {
    el.addEventListener('mouseenter', function() { cur.style.width = '20px'; cur.style.height = '20px'; cur2.style.width = '48px'; cur2.style.height = '48px'; });
    el.addEventListener('mouseleave', function() { cur.style.width = '8px'; cur.style.height = '8px'; cur2.style.width = '36px'; cur2.style.height = '36px'; });
});

/* ── LOADER ── */
var pct = 0;
var ldName = document.getElementById('ldName');
var ldFill = document.getElementById('ldFill');
var ldNum = document.getElementById('ldNum');
var loader = document.getElementById('loader');

ldName.style.opacity = '0';
ldName.style.transform = 'translateY(20px)';
ldName.style.transition = 'all .8s ease';
ldNum.style.opacity = '0';
ldNum.style.transition = 'opacity .5s ease';

setTimeout(function() { ldName.style.opacity = '1'; ldName.style.transform = 'translateY(0)'; }, 100);
setTimeout(function() { ldNum.style.opacity = '1'; }, 300);

var iv = setInterval(function() {
    pct += Math.random() * 14 + 3;
    if (pct >= 100) { pct = 100; clearInterval(iv); }
    ldFill.style.width = pct + '%';
    ldNum.textContent = Math.floor(pct) + '%';
    if (pct >= 100) {
        setTimeout(function() {
            loader.style.transition = 'opacity .7s ease';
            loader.style.opacity = '0';
            setTimeout(function() {
                loader.style.display = 'none';
                bootAnimations();
            }, 700);
        }, 300);
    }
}, 120);

/* ── BOOT ANIMATIONS ── */
function bootAnimations() {
    gsap.registerPlugin(ScrollTrigger);

    /* hero elements */
    var hTag = document.getElementById('hTag');
    var hH = document.getElementById('hH');
    var hSub = document.querySelector('.hero-sub');
    var bookForm = document.getElementById('bookForm');

    gsap.to(hTag, { opacity: 1, y: 0, duration: .9, delay: .1, ease: 'power3.out' });
    gsap.to(hH, { opacity: 1, y: 0, duration: 1.2, delay: .35, ease: 'power3.out' });
    gsap.to(hSub, { opacity: 1, y: 0, duration: .9, delay: .6, ease: 'power3.out' });
    gsap.to(bookForm, { opacity: 1, y: 0, duration: 1, delay: .8, ease: 'power3.out' });

    /* hero parallax */
    gsap.to('#heroBg', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });

    /* experience parallax */
    gsap.to('#expBg', {
        yPercent: 25,
        ease: 'none',
        scrollTrigger: { trigger: '.exp', start: 'top bottom', end: 'bottom top', scrub: true }
    });

    /* CTA parallax */
    gsap.to('#ctaBg', {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: { trigger: '.cta', start: 'top bottom', end: 'bottom top', scrub: true }
    });

    /* nav scroll */
    window.addEventListener('scroll', function() {
        var nav = document.getElementById('nav');
        if (window.scrollY > 60) { nav.classList.add('scrolled'); }
        else { nav.classList.remove('scrolled'); }
    });

    /* stats counters */
    document.querySelectorAll('.stat-n').forEach(function(el) {
        var target = parseInt(el.getAttribute('data-target'));
        var triggered = false;
        var obs = new IntersectionObserver(function(entries) {
            if (entries[0].isIntersecting && !triggered) {
                triggered = true;
                var start = 0;
                var duration = 1800;
                var startTime = null;
                function step(timestamp) {
                    if (!startTime) startTime = timestamp;
                    var progress = Math.min((timestamp - startTime) / duration, 1);
                    var eased = 1 - Math.pow(1 - progress, 3);
                    var val = Math.floor(eased * target);
                    el.textContent = val + (target === 98 ? '%' : '+');
                    if (progress < 1) requestAnimationFrame(step);
                    else el.textContent = target + (target === 98 ? '%' : '+');
                }
                requestAnimationFrame(step);
                obs.disconnect();
            }
        }, { threshold: 0.5 });
        obs.observe(el);
    });

    /* scroll reveal — IntersectionObserver (no GSAP conflict) */
    var revealObs = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal').forEach(function(el, i) {
        el.style.transitionDelay = (i % 4 * 0.1) + 's';
        revealObs.observe(el);
    });
}

/* ── DATE DEFAULTS ── */
var today = new Date();
var fmt = function(d) { return d.toISOString().split('T')[0]; };
document.getElementById('bFrom').value = fmt(today);
var t3 = new Date(today); t3.setDate(t3.getDate() + 3);
document.getElementById('bTo').value = fmt(t3);

/* ── SEARCH ── */
function doSearch() {
    var loc = document.getElementById('bLoc').value;
    var from = document.getElementById('bFrom').value;
    var to = document.getElementById('bTo').value;
    var cat = document.getElementById('bCat').value;
    if (!loc) { alert('Please select a pick-up location.'); return; }
    var btn = document.querySelector('.book-btn');
    btn.textContent = 'Searching…';
    btn.disabled = true;
    setTimeout(function() {
        btn.textContent = '✓ Viewing Results';
        btn.style.background = '#2a6b2a';
        btn.style.color = '#fff';
        document.getElementById('fleet').scrollIntoView({ behavior: 'smooth' });
        setTimeout(function() { btn.textContent = 'Search'; btn.disabled = false; btn.style.background = ''; btn.style.color = ''; }, 3000);
    }, 1200);
}

/* ── FLEET FILTER ── */
function filter(btn, cat) {
    document.querySelectorAll('.flt').forEach(function(b) { b.classList.remove('on'); });
    btn.classList.add('on');
    document.querySelectorAll('#fleetGrid .card').forEach(function(card) {
        var match = cat === 'all' || card.getAttribute('data-cat').indexOf(cat) > -1;
        if (match) {
            card.style.display = '';
            card.style.opacity = '0';
            card.style.transform = 'translateY(16px)';
            setTimeout(function() {
                card.style.transition = 'opacity .4s ease, transform .4s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 20);
        } else {
            card.style.transition = 'opacity .25s ease';
            card.style.opacity = '0';
            setTimeout(function() { card.style.display = 'none'; }, 250);
        }
    });
}

/* ── FEATURED IMAGE SWAP ── */
function swapImg(thumb) {
    document.querySelectorAll('.feat-thumb').forEach(function(t) { t.classList.remove('on'); });
    thumb.classList.add('on');
    var main = document.getElementById('featMain');
    main.style.transition = 'opacity .25s';
    main.style.opacity = '0';
    setTimeout(function() {
        main.src = thumb.src;
        main.style.opacity = '1';
    }, 250);
}

/* ── CONTACT FORM ── */
function submitForm() {
    var btn = document.getElementById('submitBtn');
    btn.textContent = 'Sending…';
    btn.disabled = true;
    setTimeout(function() {
        btn.textContent = '✓ Request Sent — We\'ll contact you shortly';
        btn.style.background = '#2a6b2a';
    }, 1400);
}

/* ── MOBILE NAV ── */
var mobOpen = false;
function toggleMob() {
    mobOpen = !mobOpen;
    document.getElementById('mob').classList.toggle('open', mobOpen);
    document.getElementById('ham').classList.toggle('open', mobOpen);
    document.body.style.overflow = mobOpen ? 'hidden' : '';
}
function closeMob() {
    mobOpen = false;
    document.getElementById('mob').classList.remove('open');
    document.getElementById('ham').classList.remove('open');
    document.body.style.overflow = '';
}

/* ── SMOOTH SCROLL ── */
document.querySelectorAll('a[href^="#"]').forEach(function(a) {
    a.addEventListener('click', function(e) {
        var target = document.querySelector(a.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            closeMob();
        }
    });
});

/* ── CARD SCROLL TO ── */
function scrollTo(sel) {
    var el = document.querySelector(sel);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
}