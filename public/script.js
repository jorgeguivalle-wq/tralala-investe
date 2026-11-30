
/* =========================================
   TRALALÁ INVEST — SCRIPT PRINCIPAL
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. INICIALIZAÇÃO DOS ÍCONES LUCIDE
    // =====================================

    function initializeIcons() {
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }

    initializeIcons();


    // =====================================
    // 2. MENU MOBILE
    // =====================================

    const mobileMenu = document.getElementById("mobileMenu");
    const navigation = document.getElementById("navigation");

    if (mobileMenu && navigation) {

        mobileMenu.addEventListener("click", () => {

            navigation.classList.toggle("active");

            const menuIsOpen = navigation.classList.contains("active");

            mobileMenu.innerHTML = menuIsOpen
                ? '<i data-lucide="x"></i>'
                : '<i data-lucide="menu"></i>';

            mobileMenu.setAttribute(
                "aria-label",
                menuIsOpen ? "Fechar menu" : "Abrir menu"
            );

            initializeIcons();
        });

        // Fecha o menu depois de clicar em um link.

        navigation.querySelectorAll("a").forEach(link => {

            link.addEventListener("click", () => {

                navigation.classList.remove("active");

                mobileMenu.innerHTML =
                    '<i data-lucide="menu"></i>';

                mobileMenu.setAttribute(
                    "aria-label",
                    "Abrir menu"
                );

                initializeIcons();
            });

        });

    }


    // =====================================
    // 3. EFEITO DO HEADER AO ROLAR
    // =====================================

    const header = document.getElementById("header");

    function updateHeader() {

        if (!header) return;

        if (window.scrollY > 30) {

            header.classList.add("header-scrolled");

        } else {

            header.classList.remove("header-scrolled");

        }

    }

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();


    // =====================================
    // 4. ANIMAÇÃO DE ENTRADA DAS SEÇÕES
    // =====================================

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


    // =====================================
    // 5. NAVEGAÇÃO SUAVE
    // =====================================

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


    // =====================================
    // 6. ANO AUTOMÁTICO NO RODAPÉ
    // =====================================

    const footerYear = document.querySelector("[data-year]");

    if (footerYear) {
        footerYear.textContent = new Date().getFullYear();
    }


    // =====================================
    // 7. PREVENÇÃO DE CLIQUES EM LINKS
    //    AINDA NÃO CONFIGURADOS
    // =====================================

    document.querySelectorAll(".coming-soon").forEach(element => {

        element.addEventListener("click", event => {

            event.preventDefault();

            showNotification(
                "Esta funcionalidade estará disponível em breve."
            );

        });

    });


    // =====================================
    // 8. SISTEMA DE NOTIFICAÇÕES
    // =====================================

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


    // =====================================
    // 9. PROTEÇÃO CONTRA ERROS DE NAVEGAÇÃO
    // =====================================

    document.querySelectorAll('a[href="#"]').forEach(link => {

        link.addEventListener("click", event => {
            event.preventDefault();
        });

    });


    // =====================================
    // 10. FINALIZAÇÃO
    // =====================================

    console.log(
        "%cTRALALÁ INVEST",
        "color: #e83e91; font-size: 22px; font-weight: bold;"
    );

    console.log(
        "Plataforma institucional carregada com sucesso."
    );

});
