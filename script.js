document.addEventListener("DOMContentLoaded", () => {

    // --- NAVBAR FUNCIONAL ---
    const navToggle = document.getElementById('nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
            }
        });
    });

    const header = document.querySelector('.main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
    
    // --- LÓGICA DO MODAL ---
    const modal = document.getElementById("methodology-modal");
    const openModalBtn = document.getElementById("open-modal-button");
    const closeModalBtn = document.querySelector(".close-button");

    if(modal && openModalBtn && closeModalBtn) {
        openModalBtn.onclick = function() {
            modal.style.display = "block";
        }
        closeModalBtn.onclick = function() {
            modal.style.display = "none";
        }
        window.onclick = function(event) {
            if (event.target == modal) {
                modal.style.display = "none";
            }
        }
    }

    // --- ANIMAÇÃO NO SCROLL ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });

    // --- ATUALIZA ANO NO RODAPÉ ---
    const yearSpan = document.getElementById('current-year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // --- NOVA FUNÇÃO: GERAR MENSAGEM WHATSAPP PERSONALIZADA ---
    const whatsappBtn = document.getElementById('whatsapp-submit-button');
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', (event) => {
            event.preventDefault(); // Impede o link de funcionar da forma padrão

            // 1. Pega os valores dos campos
            const name = document.getElementById('userName').value;
            const insta = document.getElementById('userInsta').value;

            // 2. Validação simples para ver se os campos não estão vazios
            if (name.trim() === '' || insta.trim() === '') {
                alert('Por favor, preencha seu nome e Instagram para continuar.');
                return; // Para a execução se os campos estiverem vazios
            }
            
            // 3. Monta a mensagem
            const baseMessage = "Olá, Jonas! Vi sua landing page e tenho interesse.";
            const personalMessage = `Meu nome é ${name} e meu Instagram é ${insta}.`;
            const fullMessage = `${baseMessage}\n\n${personalMessage}`; // \n\n cria uma quebra de linha

            // 4. Codifica a mensagem para o formato de URL
            const encodedMessage = encodeURIComponent(fullMessage);
            const phoneNumber = "5594992173050"; // Seu número com código do país

            // 5. Cria o link final e abre em uma nova aba
            const finalUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
            window.open(finalUrl, '_blank');
        });
    }
});