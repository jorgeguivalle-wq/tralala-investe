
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
    apiKey: "AIzaSyCeO1q3uofv4KUp38xwOk1EyBpdf3PDrQc",
    authDomain: "tralala-invest.firebaseapp.com",
    databaseURL: "https://tralala-invest-default-rtdb.firebaseio.com/",
    projectId: "tralala-invest",
    storageBucket: "tralala-invest.firebasestorage.app",
    messagingSenderId: "642386773134",
    appId: "1:642386773134:web:a7f32d962d369d5abf35df",
    measurementId: "G-DZ6YNLZHH1"
};


    let auth = null;
let db = null;
let rtdb = null;
let firebaseReady = false;
    try {
        if (!window.firebase) {
            throw new Error("SDK do Firebase não foi carregado.");
        }

        if (!firebase.apps.length) {
            firebase.initializeApp(firebaseConfig);
        }

      
auth = firebase.auth();
db = firebase.firestore();

// Realtime Database é opcional nas páginas que não o utilizam.
rtdb = typeof firebase.database === "function"
    ? firebase.database()
    : null;

firebaseReady = true;

console.log("Firebase conectado");

        console.log("Firebase conectado");

    } catch (error) {
        console.error("Erro ao iniciar Firebase:", error);
    }

    function verificarFirebase() {
        if (!firebaseReady || !auth || !db) {
            showNotification(
                "Não foi possível conectar ao Firebase. Confira a configuração.",
                "error"
            );
            return false;
        }

        return true;
    }

 const ADMIN_EMAIL = "tralaladecoracoes@gmail.com";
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

                const idade = Number(document.getElementById("idade").value);

                if (idade < 18) {
                    showNotification("É necessário ter pelo menos 18 anos.", "error");
                    return;
                }

                dadosCadastro.hidden = true;
                etapaTermos.hidden = false;
                etapaTermos.scrollIntoView({ behavior: "smooth", block: "start" });
            });
        }

        if (voltarCadastro) {
            voltarCadastro.addEventListener("click", () => {
                etapaTermos.hidden = true;
                dadosCadastro.hidden = false;
                dadosCadastro.scrollIntoView({ behavior: "smooth", block: "start" });
            });
        }

        cadastroForm.addEventListener("submit", async event => {
            event.preventDefault();

            if (!verificarFirebase()) return;

            const aceite = document.getElementById("aceitoTermos");

            if (!aceite || !aceite.checked) {
                showNotification("Você precisa aceitar os termos para continuar.", "error");
                return;
            }

            const botao = cadastroForm.querySelector('button[type="submit"]');

            if (botao) {
                botao.disabled = true;
                botao.textContent = "Finalizando cadastro...";
            }

            try {
                const nome = document.getElementById("nome").value.trim();
                const sobrenome = document.getElementById("sobrenome").value.trim();
                const idade = Number(document.getElementById("idade").value);
                const cpfCnpj = document.getElementById("cpf_cnpj").value.trim();
                const email = document.getElementById("email").value.trim().toLowerCase();
                const senha = document.getElementById("senha").value;

                if (!nome || !sobrenome || !cpfCnpj || !email ||
                    !Number.isInteger(idade) || idade < 18 || senha.length < 6) {
                    throw new Error("Confira os dados informados.");
                }

                let usuario;

                // Tenta criar a conta. Se já existir, tenta recuperar o perfil.
                try {
                    const resultado = await auth.createUserWithEmailAndPassword(email, senha);
                    usuario = resultado.user;
                } catch (erroCadastro) {
                    if (erroCadastro.code !== "auth/email-already-in-use") {
                        throw erroCadastro;
                    }

                    // A conta já existe no Authentication.
                    // Confirma a senha e recupera o acesso.
                    const resultadoLogin = await auth.signInWithEmailAndPassword(email, senha);
                    usuario = resultadoLogin.user;
                }

                const perfilRef = db.collection("usuarios_logados").doc(usuario.uid);
                const perfilAtual = await perfilRef.get();

                // Se já existe um perfil completo, não sobrescreve os dados.
                if (perfilAtual.exists && perfilAtual.data().termos_aceitos === true) {
                    await auth.signOut();
                    showNotification("Esta conta já está cadastrada. Faça login normalmente.", "info");
                    return;
                }

                // Cria ou completa o perfil que ficou faltando.
                await perfilRef.set({
                    nome,
                    sobrenome,
                    idade,
                    cpf_cnpj: cpfCnpj,
                    email,
                    termos_aceitos: true,
                    versao_termos: "1.0",
                    data_aceite: firebase.firestore.FieldValue.serverTimestamp(),
                    criado_em: perfilAtual.exists && perfilAtual.data().criado_em
                        ? perfilAtual.data().criado_em
                        : firebase.firestore.FieldValue.serverTimestamp()
                }, { merge: true });

                showNotification("Cadastro concluído com sucesso!", "success");
                window.location.href = "investidor.html";

            } catch (error) {
                console.error("Erro no cadastro/recuperação:", error);

                const mensagens = {
                    "auth/invalid-email": "Digite um e-mail válido.",
                    "auth/weak-password": "A senha precisa ter pelo menos 6 caracteres.",
                    "auth/wrong-password": "Este e-mail já existe, mas a senha informada está incorreta. Tente entrar pela tela de login.",
                    "auth/invalid-credential": "Não foi possível confirmar a conta. Confira o e-mail e a senha.",
                    "auth/network-request-failed": "Verifique sua conexão com a internet.",
                    "permission-denied": "O Firestore bloqueou a gravação. Precisamos conferir as regras de segurança."
                };

                showNotification(
                    mensagens[error.code] || error.message || "Não foi possível concluir o cadastro.",
                    "error"
                );

            } finally {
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
        const botao = loginForm.querySelector('button[type="submit"]');

        if (botao) {
            botao.disabled = true;
            botao.textContent = "Entrando...";
        }

        try {
            const resultado = await auth.signInWithEmailAndPassword(email, senha);
            const usuario = resultado.user;

            // ADMIN MASTER
            if (usuario.email.toLowerCase() === ADMIN_EMAIL.toLowerCase()) {

                if (!usuario.emailVerified) {
                    await usuario.sendEmailVerification();
                    await auth.signOut();

                    showNotification(
                        "Enviamos um link de verificação para o e-mail administrador.",
                        "info"
                    );

                    if (botao) {
                        botao.disabled = false;
                        botao.textContent = "Entrar na minha conta";
                    }
                    return;
                }

                window.location.href = "admin.html";
                return;
            }

            // CLIENTE
            const perfil = await db.collection("usuarios_logados")
                .doc(usuario.uid)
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
// 15. PROTEÇÃO E ALTERNÂNCIA DOS PAINÉIS
// ======================================

const paginaInvestidor = window.location.pathname.endsWith("investidor.html");
const paginaAdmin = window.location.pathname.endsWith("admin.html");

// BOTÃO DE ALTERNÂNCIA ENTRE PAINÉIS


function criarBotaoAlternancia(texto, destino) {
    const paginaAdmin = window.location.pathname.endsWith("admin.html");

    const area = paginaAdmin
        ? document.querySelector(".topbar")
        : document.querySelector(".header-user");

    if (!area || document.getElementById("botaoAlternancia")) return;

    const botao = document.createElement("button");

    botao.id = "botaoAlternancia";
    botao.type = "button";
    botao.textContent = texto;

    Object.assign(botao.style, {
        position: "static",
        padding: "9px 13px",
        border: "none",
        borderRadius: "10px",
        background: "linear-gradient(120deg, #e83e91, #9b6bff)",
        color: "#fff",
        fontSize: "12px",
        fontWeight: "700",
        whiteSpace: "nowrap",
        cursor: "pointer",
        flexShrink: "0",
        marginLeft: "12px"
    });

    botao.addEventListener("click", () => {
        window.location.href = destino;
    });

    area.appendChild(botao);
}


// VERIFICAÇÃO DE AUTENTICAÇÃO
if (paginaInvestidor || paginaAdmin) {

    if (verificarFirebase()) {

        auth.onAuthStateChanged(async usuario => {

            if (!usuario) {
                window.location.replace("login.html");
                return;
            }

            const ehAdmin =
                usuario.email &&
                usuario.email.toLowerCase() === ADMIN_EMAIL.toLowerCase();

            // ======================================
            // PAINEL ADMINISTRATIVO
            // ======================================
            if (paginaAdmin) {

                if (!ehAdmin || !usuario.emailVerified) {
                    window.location.replace("login.html");
                    return;
                }

                criarBotaoAlternancia(
                    "Painel do cliente →",
                    "investidor.html"
                );

                return;
            }

            // ======================================
            // PAINEL DO CLIENTE
            // ======================================
            if (paginaInvestidor) {

                try {

                    // ADMINISTRADOR VISUALIZANDO O PAINEL DE CLIENTE
                    if (ehAdmin) {

                        criarBotaoAlternancia(
                            "Painel administrativo →",
                            "admin.html"
                        );

                        const nomeUsuario = document.getElementById("nomeUsuario");
                        const nomeSaudacao = document.getElementById("nomeSaudacao");
                        const perfilNome = document.getElementById("perfilNome");
                        const perfilSobrenome = document.getElementById("perfilSobrenome");
                        const perfilEmail = document.getElementById("perfilEmail");

                        if (nomeUsuario) nomeUsuario.textContent = "Administrador";
                        if (nomeSaudacao) nomeSaudacao.textContent = "Administrador";
                        if (perfilNome) perfilNome.textContent = "Administrador";
                        if (perfilSobrenome) perfilSobrenome.textContent = "Admin Master";
                        if (perfilEmail) perfilEmail.textContent = usuario.email;

                        return;
                    }

                    // ======================================
                    // CLIENTE NORMAL
                    // ======================================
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

                    if (nomeUsuario) nomeUsuario.textContent = nome;
                    if (nomeSaudacao) nomeSaudacao.textContent = nome;
                    if (perfilNome) perfilNome.textContent = nome;
                    if (perfilSobrenome) perfilSobrenome.textContent = sobrenome;
                    if (perfilEmail) {
                        perfilEmail.textContent = dados.email || usuario.email;
                    }

                } catch (error) {
                    console.error("Erro ao verificar painel:", error);

                    showNotification(
                        "Não foi possível carregar os dados do painel.",
                        "error"
                    );
                }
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
