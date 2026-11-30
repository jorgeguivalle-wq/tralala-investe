
/* ==========================================
   TRALALÁ INVEST
   SCRIPT PRINCIPAL DA PLATAFORMA
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    // ======================================
    // 1. INICIALIZAÇÃO DOS ÍCONES LUCIDE
    // ======================================

    function initializeIcons() {
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }

    initializeIcons();


    // ======================================
    // 2. MENU MOBILE
    // ======================================

    const mobileMenu = document.getElementById("mobileMenu");
    const navigation = document.getElementById("navigation");

    function closeMobileMenu() {

        if (!navigation || !mobileMenu) return;

        navigation.classList.remove("active");

        mobileMenu.innerHTML = '<i data-lucide="menu"></i>';

        mobileMenu.setAttribute("aria-label", "Abrir menu");

        initializeIcons();
    }

    if (mobileMenu && navigation) {

        mobileMenu.addEventListener("click", () => {

            navigation.classList.toggle("active");

            const isOpen = navigation.classList.contains("active");

            mobileMenu.innerHTML = isOpen
                ? '<i data-lucide="x"></i>'
                : '<i data-lucide="menu"></i>';

            mobileMenu.setAttribute(
                "aria-label",
                isOpen ? "Fechar menu" : "Abrir menu"
            );

            initializeIcons();

        });

        navigation.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", closeMobileMenu);

        });

        document.addEventListener("click", event => {

            if (
                navigation.classList.contains("active") &&
                !navigation.contains(event.target) &&
                !mobileMenu.contains(event.target)
            ) {
                closeMobileMenu();
            }

        });

        window.addEventListener("resize", () => {

            if (window.innerWidth > 800) {
                closeMobileMenu();
            }

        });

    }


    // ======================================
    // 3. HEADER COM EFEITO DE ROLAGEM
    // ======================================

    const header = document.getElementById("header");

    function updateHeader() {

        if (!header) return;

        header.classList.toggle(
            "header-scrolled",
            window.scrollY > 30
        );

    }

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();


    // ======================================
    // 4. ANIMAÇÕES DE ENTRADA
    // ======================================

    const animatedElements = document.querySelectorAll(
        ".about, .businesses, .security, .business-card, .highlight, .final-cta"
    );

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            (entries, observerInstance) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observerInstance.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        animatedElements.forEach(element => {

            element.classList.add("reveal");

            observer.observe(element);

        });

    } else {

        animatedElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    // ======================================
    // 5. NAVEGAÇÃO SUAVE
    // ======================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // ======================================
    // 6. ANO AUTOMÁTICO NO RODAPÉ
    // ======================================

    const footerYear = document.querySelector("[data-year]");

    if (footerYear) {

        footerYear.textContent = new Date().getFullYear();

    }


    // ======================================
    // 7. SISTEMA DE NOTIFICAÇÕES
    // ======================================

    function showNotification(message, type = "info") {

        let notification = document.getElementById(
            "siteNotification"
        );

        if (!notification) {

            notification = document.createElement("div");

            notification.id = "siteNotification";

            notification.className = "site-notification";

            notification.setAttribute("role", "status");

            notification.setAttribute("aria-live", "polite");

            document.body.appendChild(notification);

        }

        notification.textContent = message;

        notification.dataset.type = type;

        notification.classList.add("show");

        clearTimeout(notification.hideTimer);

        notification.hideTimer = setTimeout(() => {

            notification.classList.remove("show");

        }, 3500);

    }


    // ======================================
    // 8. LINKS EM CONSTRUÇÃO
    // ======================================

    document.querySelectorAll(".coming-soon").forEach(element => {

        element.addEventListener("click", event => {

            event.preventDefault();

            showNotification(
                "Esta funcionalidade estará disponível em breve."
            );

        });

    });


    // ======================================
    // 9. PREVENÇÃO DE LINKS VAZIOS
    // ======================================

    document.querySelectorAll('a[href="#"]').forEach(link => {

        link.addEventListener("click", event => {

            event.preventDefault();

        });

    });


    // ======================================
    // 10. ATALHO PARA O TOPO DA PÁGINA
    // ======================================

    document.querySelectorAll("[data-scroll-top]").forEach(button => {

        button.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    });


    // ======================================
    // 11. DIAGNÓSTICO
    // ======================================

    console.log(
        "%cTRALALÁ INVEST",
        "color: #e83e91; font-size: 24px; font-weight: bold;"
    );

    console.log(
        "%cSistema institucional carregado.",
        "color: #777; font-size: 13px;"
    );

});
