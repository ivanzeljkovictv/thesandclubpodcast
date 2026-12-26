/*!
* Start Bootstrap - Agency v7.0.12 (https://startbootstrap.com/theme/agency)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-agency/blob/master/LICENSE)
*/
//
// Scripts
// 

window.addEventListener('DOMContentLoaded', event => {

    // Navbar shrink function
    var navbarShrink = function () {
        const navbarCollapsible = document.body.querySelector('#mainNav');
        if (!navbarCollapsible) {
            return;
        }
        if (window.scrollY === 0) {
            navbarCollapsible.classList.remove('navbar-shrink')
        } else {
            navbarCollapsible.classList.add('navbar-shrink')
        }

    };

    // Shrink the navbar 
    navbarShrink();

    // Shrink the navbar when page is scrolled
    document.addEventListener('scroll', navbarShrink);

    // Back to top button only appears after the first screen
    const goTop = document.querySelector('.go-top');
    if (goTop) {
        const toggleGoTop = () => goTop.classList.toggle('at-top', window.scrollY < window.innerHeight * 0.6);
        toggleGoTop();
        document.addEventListener('scroll', toggleGoTop, { passive: true });
    }

    //  Activate Bootstrap scrollspy on the main nav element
    const mainNav = document.body.querySelector('#mainNav');
    if (mainNav) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            rootMargin: '0px 0px -40%',
        });
    };

    // Collapse responsive navbar when toggler is visible
    const navbarToggler = document.body.querySelector('.navbar-toggler');
    const responsiveNavItems = [].slice.call(
        document.querySelectorAll('#navbarResponsive .nav-link')
    );
    responsiveNavItems.map(function (responsiveNavItem) {
        responsiveNavItem.addEventListener('click', () => {
            if (window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click();
            }
        });
    });

    // Gallery: open the large photo, click it to zoom, arrows or swipe to move
    const viewer = document.querySelector('#viewer');
    const links = [...document.querySelectorAll('.gallery-link')];
    if (viewer && viewer.showModal && links.length) {
        const photo = viewer.querySelector('img');
        const stage = viewer.querySelector('.viewer-stage');
        let current = 0;
        const show = index => {
            current = (index + links.length) % links.length;
            viewer.classList.remove('zoomed');
            photo.src = links[current].href;
            photo.alt = links[current].querySelector('img').alt;
        };
        links.forEach((link, index) => link.addEventListener('click', event => {
            event.preventDefault();
            show(index);
            viewer.showModal();
        }));
        photo.addEventListener('click', event => {
            const box = photo.getBoundingClientRect();
            const x = (event.clientX - box.left) / box.width;
            const y = (event.clientY - box.top) / box.height;
            if (viewer.classList.toggle('zoomed')) {
                stage.scrollTo(photo.offsetWidth * x - stage.clientWidth / 2, photo.offsetHeight * y - stage.clientHeight / 2);
            }
        });
        stage.addEventListener('click', event => { if (event.target === stage) viewer.close(); });
        viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
        viewer.querySelector('.viewer-prev').addEventListener('click', () => show(current - 1));
        viewer.querySelector('.viewer-next').addEventListener('click', () => show(current + 1));
        viewer.addEventListener('keydown', event => {
            if (event.key === 'ArrowLeft') show(current - 1);
            if (event.key === 'ArrowRight') show(current + 1);
        });
        let startX = null;
        stage.addEventListener('touchstart', event => { startX = event.touches.length === 1 ? event.touches[0].clientX : null; }, { passive: true });
        stage.addEventListener('touchend', event => {
            if (startX === null || viewer.classList.contains('zoomed')) return;
            const moved = event.changedTouches[0].clientX - startX;
            if (Math.abs(moved) > 50) show(current + (moved < 0 ? 1 : -1));
        });
    }

    // Episodes: add Watch / Listen buttons once data-youtube / data-spotify are filled in
    document.querySelectorAll('.timeline > li[data-youtube]').forEach(item => {
        const yt = (item.dataset.youtube || '').trim();
        const sp = (item.dataset.spotify || '').trim();
        if (!yt && !sp) return;
        const link = url => Object.assign(document.createElement('a'), { href: url, target: '_blank', rel: 'noopener' });
        const image = item.querySelector('.timeline-image img');
        const imageLink = link(yt || sp);
        imageLink.setAttribute('aria-label', (yt ? 'Watch ' : 'Listen to ') + item.querySelector('h4').textContent);
        image.replaceWith(imageLink);
        imageLink.append(image);
        const box = document.createElement('div');
        box.className = 'episode-links';
        if (yt) { const b = link(yt); b.className = 'btn btn-primary episode-watch'; b.innerHTML = '<i class="fab fa-youtube" aria-hidden="true"></i> Watch'; box.append(b); }
        if (sp) { const b = link(sp); b.className = 'btn episode-listen'; b.innerHTML = '<i class="fab fa-spotify" aria-hidden="true"></i> Listen'; box.append(b); }
        item.querySelector('.timeline-body').append(box);
    });

});
