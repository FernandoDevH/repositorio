
        // ===========================================
        // SISTEMA DE PARTÍCULAS ANIMADAS
        // Cria animação interativa no fundo da página
        // ===========================================
        
        // Obtém o elemento canvas e seu contexto 2D
        const canvas = document.getElementById('particles-canvas');
        const ctx = canvas.getContext('2d');

        // Função para ajustar o tamanho do canvas ao tamanho da janela
        function resizeCanvas() {
            canvas.width = window.innerWidth;  // Define largura total da janela
            canvas.height = window.innerHeight; // Define altura total da janela
        }

        // Chama a função inicialmente e adiciona listener para redimensionamento
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // Array para armazenar todas as partículas
        const particles = [];
        const particleCount = 100; // Número de partículas na animação

        // Classe para representar cada partícula
        class Particle {
            constructor() {
                // Posição inicial aleatória
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                
                // Velocidade aleatória em X e Y (valores entre -0.5 e 0.5)
                this.vx = (Math.random() - 0.5) * 0.5;
                this.vy = (Math.random() - 0.5) * 0.5;
                
                // Tamanho aleatório da partícula (entre 1 e 3)
                this.size = Math.random() * 2 + 1;
                
                // Opacidade aleatória (entre 0.2 e 0.7)
                this.opacity = Math.random() * 0.5 + 0.2;
            }

            // Método para atualizar a posição da partícula
            update() {
                this.x += this.vx; // Move no eixo X
                this.y += this.vy; // Move no eixo Y

                // Verifica colisão com as bordas e inverte a direção
                if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
                if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
            }

            // Método para desenhar a partícula no canvas
            draw() {
                ctx.fillStyle = `rgba(100, 200, 255, ${this.opacity})`; // Cor azul com opacidade
                ctx.beginPath(); // Inicia um novo path
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2); // Desenha um círculo
                ctx.fill(); // Preenche o círculo
            }
        }

        // Inicializa todas as partículas
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }

        // Função de animação principal
        function animate() {
            // Limpa o canvas completamente
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Atualiza e desenha cada partícula
            particles.forEach(particle => {
                particle.update();
                particle.draw();
            });

            // Desenha linhas conectando partículas próximas
            particles.forEach((particle, i) => {
                particles.slice(i + 1).forEach(otherParticle => {
                    // Calcula a distância entre as partículas
                    const dx = particle.x - otherParticle.x;
                    const dy = particle.y - otherParticle.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    // Se a distância for menor que 100px, desenha uma linha
                    if (distance < 100) {
                        ctx.strokeStyle = `rgba(100, 200, 255, ${0.2 * (1 - distance / 100)})`; // Cor com opacidade baseada na distância
                        ctx.lineWidth = 0.5; // Largura da linha
                        ctx.beginPath(); // Inicia um novo path
                        ctx.moveTo(particle.x, particle.y); // Move para a posição da primeira partícula
                        ctx.lineTo(otherParticle.x, otherParticle.y); // Desenha linha até a segunda partícula
                        ctx.stroke(); // Desenha a linha
                    }
                });
            });

            // Solicita o próximo frame de animação
            requestAnimationFrame(animate);
        }

        // Inicia a animação
        animate();

        // ===========================================
        // NAVEGAÇÃO SUAVE
        // Rolagem suave ao clicar nos links do menu
        // ===========================================
        
        // Seleciona todos os links que começam com #
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault(); // Previne o comportamento padrão do link
                
                // Obtém o elemento alvo do link
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    // Rola suavemente até o elemento alvo
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // ===========================================
        // FUNÇÃO VOLTAR AO TOPO
        // Rolagem suave para o início da página
        // ===========================================
        function scrollToTop() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }

        // ===========================================
        // ANIMAÇÃO DAS BARRAS DE SKILLS
        // Anima as barras quando entram na viewport
        // ===========================================
        
        // Configurações do Intersection Observer
        const observerOptions = {
            threshold: 0.5, // 50% do elemento deve estar visível
            rootMargin: '0px 0px -100px 0px' // Margem negativa para ativar antes
        };

        // Cria o observer para detectar quando elementos entram na viewport
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Quando a seção de skills entra na viewport
                    const skillBars = entry.target.querySelectorAll('.skill-progress');
                    skillBars.forEach(bar => {
                        const level = bar.getAttribute('data-level');
                        setTimeout(() => {
                            bar.style.width = level + '%'; // Anima a barra para o nível correto
                        }, 200); // Pequeno delay para efeito visual
                    });
                }
            });
        }, observerOptions);

        // Observa a seção de skills
        const skillsSection = document.querySelector('#skills');
        if (skillsSection) {
            observer.observe(skillsSection);
        }

        // ===========================================
        // FORMULÁRIO DE CONTATO
        // Processamento do envio do formulário
        // ===========================================
        
        // Adiciona evento de submit ao formulário
        document.querySelector('.contact-form').addEventListener('submit', function(e) {
            e.preventDefault(); // Previne o envio padrão do formulário
            
            // Obtém os dados do formulário
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Aqui você normalmente enviaria os dados para um servidor
            console.log('Form submitted:', data);
            
            // Mostra mensagem de sucesso (substituir por integração real)
            alert('Mensagem enviada com sucesso! Entrarei em contato em breve.');
            
            // Limpa o formulário
            this.reset();
        });

        // ===========================================
        // CONTROLE DO BOTÃO VOLTAR AO TOPO
        // Mostra/esconde o botão baseado na rolagem
        // ===========================================
        
        // Adiciona evento de scroll à janela
        window.addEventListener('scroll', () => {
            const scrollTop = document.querySelector('.scroll-top');
            if (window.pageYOffset > 300) {
                scrollTop.style.display = 'flex'; // Mostra o botão após rolar 300px
            } else {
                scrollTop.style.display = 'none'; // Esconde o botão no topo
            }
        });

        // Inicialmente esconde o botão
        document.querySelector('.scroll-top').style.display = 'none';
    