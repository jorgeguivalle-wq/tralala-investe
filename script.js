
/* ==========================================
   TRALALÁ INVEST
   SCRIPT PRINCIPAL DA PLATAFORMA
   SITE + FIREBASE + CADASTRO + LOGIN
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    "use strict";

    // ======================================
    // 1. CONFIGURAÇÃO DO FIREBASE
    // ======================================

    const firebaseConfig = {
       
const firebaseConfig = {
    apiKey: "AIzaSyCeO1q3uofv4KUp38xwOk1EyBpdf3PDrQc",
    authDomain: "tralala-invest.firebaseapp.com",
    projectId: "tralala-invest",
    storageBucket: "tralala-invest.firebasestorage.app",
    messagingSenderId: "642386773134",
    appId: "1:642386773134:web:a7f32d962d369d5abf35df",
    measurementId: "G-DZ6YNLZHH1"
};

    };

    let auth = null;
    let db = null;
    let firebaseReady = false;

    if (window.firebase) {
        try {
            const configCompleta =
                firebaseConfig.apiKey !== "COLE_SUA_API_KEY" &&
                firebaseConfig.storageBucket !== "COLE_SEU_STORAGE_BUCKET" &&
                firebaseConfig.messagingSenderId !== "COLE_SEU_MESSAGING_SENDER_ID" &&
                firebaseConfig.appId !== "COLE_SEU_APP_ID";

            if (configCompleta) {
                if (!firebase.apps.length) {
                    firebase.initializeApp(firebaseConfig);
                }

                auth = firebase.auth();
                db = firebase.firestore();
                firebaseReady = true;

                console.log("Firebase conectado!");
            } else {
                console.warn("Configure os dados do Firebase Web.");
            }

        } catch (error) {
            console.error("Erro ao iniciar Firebase:", error);
        }
    }

    function verificarFirebase() {
        if (!firebaseReady) {
            showNotification(
                "Configure o Firebase Web antes de utilizar esta função.",
                "error"
            );
            return false;
        }

        return true;
    }


    // ======================================
    // 2. INICIALIZAÇÃO DOS ÍCONES LUCIDE
    // ======================================

    function initializeIcons() {
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }

    initializeIcons();


    // ======================================
    // 3. MENU MOBILE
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
            if (window.innerWidth > 800) closeMobileMenu();
        });
    }


    // ======================================
    // 4. HEADER COM EFEITO DE ROLAGEM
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
    // 5. ANIMAÇÕES DE ENTRADA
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
            { threshold: 0.12 }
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
    // 6. NAVEGAÇÃO SUAVE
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
    // 7. ANO AUTOMÁTICO
    // ======================================

    const footerYear = document.querySelector("[data-year]");

    if (footerYear) {
        footerYear.textContent = new Date().getFullYear();
    }


    // ======================================
    // 8. SISTEMA DE NOTIFICAÇÕES
    // ======================================

    function showNotification(message, type = "info") {

        let notification = document.getElementById("siteNotification");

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
    // 9. LINKS EM CONSTRUÇÃO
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
    // 10. PREVENÇÃO DE LINKS VAZIOS
    // ======================================

    document.querySelectorAll('a[href="#"]').forEach(link => {

        link.addEventListener("click", event => {
            event.preventDefault();
        });

    });


    // ======================================
    // 11. ATALHO PARA O TOPO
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
    // 12. CADASTRO EM DUAS ETAPAS
    // ======================================

    const cadastroForm = document.getElementById("cadastroForm");
    const dadosCadastro = document.getElementById("dadosCadastro");
    const etapaTermos = document.getElementById("etapaTermos");

    const continuarTermos = document.getElementById("continuarTermos");
    const voltarCadastro = document.getElementById("voltarCadastro");

    if (cadastroForm && dadosCadastro && etapaTermos) {

        if (continuarTermos) {

            continuarTermos.addEventListener("click", () => {

                const campos = dadosCadastro.querySelectorAll("input");

                for (const campo of campos) {
                    if (!campo.checkValidity()) {
                        campo.reportValidity();
                        return;
                    }
                }

                const idade = Number(
                    document.getElementById("idade").value
                );

                if (idade < 18) {
                    showNotification(
                        "É necessário ter pelo menos 18 anos.",
                        "error"
                    );
                    return;
                }

                dadosCadastro.hidden = true;
                etapaTermos.hidden = false;

                etapaTermos.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            });
        }

        if (voltarCadastro) {

            voltarCadastro.addEventListener("click", () => {

                etapaTermos.hidden = true;
                dadosCadastro.hidden = false;

                dadosCadastro.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            });
        }

        cadastroForm.addEventListener("submit", async event => {

            event.preventDefault();

            if (!verificarFirebase()) return;

            const aceite = document.getElementById("aceitoTermos");

            if (!aceite || !aceite.checked) {
                showNotification(
                    "Você precisa aceitar os termos para continuar.",
                    "error"
                );
                return;
            }

            const botao = cadastroForm.querySelector(
                'button[type="submit"]'
            );

            if (botao) {
                botao.disabled = true;
                botao.textContent = "Criando sua conta...";
            }

            let usuarioCriado = null;

            try {

                const nome = document.getElementById("nome").value.trim();
                const sobrenome = document.getElementById("sobrenome").value.trim();
                const idade = Number(document.getElementById("idade").value);
                const cpfCnpj = document.getElementById("cpf_cnpj").value.trim();
                const email = document.getElementById("email").value.trim();
                const senha = document.getElementById("senha").value;

                if (
                    !nome ||
                    !sobrenome ||
                    !cpfCnpj ||
                    !email ||
                    !Number.isInteger(idade) ||
                    idade < 18 ||
                    senha.length < 6
                ) {
                    throw new Error("Confira os dados informados.");
                }

                // A conta só é criada depois do aceite.
                const resultado = await auth.createUserWithEmailAndPassword(
                    email,
                    senha
                );

                usuarioCriado = resultado.user;

                // Salva os dados do perfil no Firestore.
                await db.collection("usuarios_logados")
                    .doc(usuarioCriado.uid)
                    .set({
                        nome: nome,
                        sobrenome: sobrenome,
                        idade: idade,
                        cpf_cnpj: cpfCnpj,
                        email: email,
                        termos_aceitos: true,
                        versao_termos: "1.0",
                        data_aceite: firebase.firestore.FieldValue.serverTimestamp(),
                        criado_em: firebase.firestore.FieldValue.serverTimestamp()
                    });

                showNotification(
                    "Cadastro concluído com sucesso!",
                    "success"
                );

                window.location.href = "investidor.html";

            } catch (error) {

                console.error("Erro no cadastro:", error);

                // Evita deixar uma conta recém-criada sem perfil,
                // quando a gravação no Firestore falha.
                if (usuarioCriado) {
                    try {
                        await usuarioCriado.delete();
                    } catch (deleteError) {
                        console.error(
                            "Não foi possível remover a conta incompleta:",
                            deleteError
                        );
                    }
                }

                const mensagens = {
                    "auth/email-already-in-use": "Este e-mail já possui cadastro.",
                    "auth/invalid-email": "Digite um e-mail válido.",
                    "auth/weak-password": "A senha precisa ter pelo menos 6 caracteres.",
                    "auth/network-request-failed": "Verifique sua conexão com a internet.",
                    "permission-denied": "O Firestore bloqueou a gravação. Confira as regras de segurança."
                };

                showNotification(
                    mensagens[error.code] ||
                    error.message ||
                    "Não foi possível concluir o cadastro.",
                    "error"
                );

                if (botao) {
                    botao.disabled = false;
                    botao.textContent = "Aceitar e finalizar cadastro";
                }
            }

        });
    }


    // ======================================
    // 13. LOGIN
    // ======================================

    const loginForm = document.getElementById("loginForm");

    if (loginForm) {

        loginForm.addEventListener("submit", async event => {

            event.preventDefault();

            if (!verificarFirebase()) return;

            const email = document.getElementById("email").value.trim();
            const senha = document.getElementById("senha").value;

            const botao = loginForm.querySelector(
                'button[type="submit"]'
            );

            if (botao) {
                botao.disabled = true;
                botao.textContent = "Entrando...";
            }

            try {

                const resultado = await auth.signInWithEmailAndPassword(
                    email,
                    senha
                );

                const perfil = await db.collection("usuarios_logados")
                    .doc(resultado.user.uid)
                    .get();

                if (!perfil.exists || perfil.data().termos_aceitos !== true) {

                    await auth.signOut();

                    showNotification(
                        "Cadastro não finalizado. Entre em contato com o suporte.",
                        "error"
                    );

                    if (botao) {
                        botao.disabled = false;
                        botao.textContent = "Entrar na minha conta";
                    }

                    return;
                }

                window.location.href = "investidor.html";

            } catch (error) {

                console.error("Erro no login:", error);

                showNotification(
                    "Não foi possível entrar. Confira seu e-mail e senha.",
                    "error"
                );

                if (botao) {
                    botao.disabled = false;
                    botao.textContent = "Entrar na minha conta";
                }
            }

        });
    }


    // ======================================
    // 14. RECUPERAÇÃO DE SENHA
    // ======================================

    const forgotPassword = document.getElementById("forgotPassword");

    if (forgotPassword) {

        forgotPassword.addEventListener("click", async event => {

            event.preventDefault();

            if (!verificarFirebase()) return;

            const emailInput = document.getElementById("email");
            const email = emailInput ? emailInput.value.trim() : "";

            if (!email) {
                showNotification(
                    "Digite seu e-mail antes de recuperar a senha.",
                    "error"
                );
                return;
            }

            try {

                await auth.sendPasswordResetEmail(email);

                showNotification(
                    "Se o e-mail estiver cadastrado, você receberá as instruções de recuperação.",
                    "success"
                );

            } catch (error) {

                console.error("Erro na recuperação:", error);

                showNotification(
                    "Não foi possível solicitar a recuperação.",
                    "error"
                );
            }

        });
    }


    // ======================================
    // 15. PROTEÇÃO DA ÁREA DO INVESTIDOR
    // ======================================

    const paginaInvestidor =
        window.location.pathname.endsWith("/investidor.html") ||
        window.location.pathname.endsWith("investidor.html");

    if (paginaInvestidor) {

        if (verificarFirebase()) {

            auth.onAuthStateChanged(async usuario => {

                if (!usuario) {
                    window.location.replace("login.html");
                    return;
                }

                try {

                    const perfil = await db.collection("usuarios_logados")
                        .doc(usuario.uid)
                        .get();

                    if (!perfil.exists || perfil.data().termos_aceitos !== true) {

                        await auth.signOut();
                        window.location.replace("login.html");
                        return;
                    }

                    const dados = perfil.data();

                    const nome = dados.nome || "Investidor";
                    const sobrenome = dados.sobrenome || "";

                    const nomeUsuario = document.getElementById("nomeUsuario");
                    const nomeSaudacao = document.getElementById("nomeSaudacao");
                    const perfilNome = document.getElementById("perfilNome");
                    const perfilSobrenome = document.getElementById("perfilSobrenome");
                    const perfilEmail = document.getElementById("perfilEmail");

                    if (nomeUsuario) {
                        nomeUsuario.textContent = nome;
                    }

                    if (nomeSaudacao) {
                        nomeSaudacao.textContent = nome;
                    }

                    if (perfilNome) {
                        perfilNome.textContent = nome;
                    }

                    if (perfilSobrenome) {
                        perfilSobrenome.textContent = sobrenome;
                    }

                    if (perfilEmail) {
                        perfilEmail.textContent = dados.email || usuario.email || "";
                    }

                } catch (error) {

                    console.error("Erro ao carregar perfil:", error);

                    showNotification(
                        "Não foi possível carregar seus dados.",
                        "error"
                    );
                }

            });
        }
    }


    // ======================================
    // 16. SAIR DA CONTA
    // ======================================

    document.querySelectorAll("[data-logout]").forEach(botao => {

        botao.addEventListener("click", async () => {

            if (!verificarFirebase()) return;

            try {
                await auth.signOut();
                window.location.href = "login.html";

            } catch (error) {

                console.error("Erro ao sair:", error);

                showNotification(
                    "Não foi possível sair da conta.",
                    "error"
                );
            }

        });

    });


    // ======================================
    // 17. DIAGNÓSTICO
    // ======================================

    console.log(
        "%cTRALALÁ INVEST",
        "color: #e83e91; font-size: 24px; font-weight: bold;"
    );

    console.log(
        "%cSistema principal carregado.",
        "color: #777; font-size: 13px;"
    );

    console.log(
        firebaseReady
            ? "Firebase conectado."
            : "Firebase aguardando configuração."
    );

});
