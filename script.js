// Quando o documento HTML estiver totalmente carregado
window.onload = function() {
    // Seletor de elementos
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');
    const projectsButton = document.getElementById('projects-button');

    // Mapeia temas para cada aba
    const themes = {
        'home-section': {
            primary: 'bg-red-600',
            primaryHover: 'hover:bg-red-700',
            secondary: 'bg-gray-200',
            secondaryText: 'text-gray-700',
            containerBg: 'rgba(255, 255, 255, 0.8)',
            containerText: 'text-gray-800',
            cardBg: 'bg-gray-50',
            inputBorder: 'border-gray-200',
            inputFocus: 'focus:ring-red-500'
        },
        'services-section': {
            primary: 'bg-blue-600',
            primaryHover: 'hover:bg-blue-700',
            secondary: 'bg-gray-200',
            secondaryText: 'text-gray-700',
            containerBg: 'rgba(255, 255, 255, 0.8)',
            containerText: 'text-gray-800',
            cardBg: 'bg-gray-50',
            inputBorder: 'border-gray-200',
            inputFocus: 'focus:ring-blue-500'
        },
        'projects-section': {
            // Mudança da cor primária para um magenta vibrante para maior visibilidade
            primary: 'bg-fuchsia-600',
            primaryHover: 'hover:bg-fuchsia-700',
            secondary: 'bg-gray-200',
            secondaryText: 'text-gray-700',
            containerBg: 'rgba(255, 255, 255, 0.8)',
            containerText: 'text-gray-800',
            cardBg: 'bg-gray-50',
            inputBorder: 'border-gray-200',
            inputFocus: 'focus:ring-fuchsia-500'
        },
        'contact-section': {
            primary: 'bg-purple-600',
            primaryHover: 'hover:bg-purple-700',
            secondary: 'bg-gray-700',
            secondaryText: 'text-gray-300',
            containerBg: 'rgba(17, 24, 39, 0.9)', /* Ajustado para um cinza escuro semi-transparente */
            containerText: 'text-gray-200',
            cardBg: 'bg-gray-800',
            inputBorder: 'border-gray-700',
            inputFocus: 'focus:ring-purple-500'
        }
    };
    
    // Variáveis globais para os elementos a serem atualizados
    const mainContainer = document.getElementById('main-container');
    const allHeadings = document.querySelectorAll('h2, h3');
    const allParagraphs = document.querySelectorAll('p');
    const allLinks = document.querySelectorAll('a');
    const allCards = document.querySelectorAll('.card-animation');
    const allInputs = document.querySelectorAll('form input, form textarea');
    const formButton = document.querySelector('form button');

    // Função para remover classes de cores de um elemento
    function removeColorClasses(element) {
        if (!element) return;
        const classesToRemove = [
            'bg-red-600', 'hover:bg-red-700', 'text-red-600',
            'bg-blue-600', 'hover:bg-blue-700', 'text-blue-600',
            'bg-green-600', 'hover:bg-green-700', 'text-green-600',
            'bg-purple-600', 'hover:bg-purple-700', 'text-purple-600',
            'bg-fuchsia-600', 'hover:bg-fuchsia-700', 'text-fuchsia-600', // Adicionado as novas classes de cor
            'bg-white', 'text-gray-800', 'bg-gray-900', 'text-gray-200',
            'bg-gray-200', 'text-gray-700', 'hover:bg-gray-300', 'bg-gray-50',
            'bg-gray-700', 'text-gray-300', 'hover:bg-gray-600', 'bg-gray-800',
            'border-gray-200', 'border-gray-700',
            'focus:ring-red-500', 'focus:ring-blue-500', 'focus:ring-green-500', 'focus:ring-purple-500', 'focus:ring-fuchsia-500'
        ];
        classesToRemove.forEach(cls => element.classList.remove(cls));
    }

    // Função para aplicar o tema
    function applyTheme(theme) {
        // Remove as classes de cor antigas de todos os elementos-chave
        removeColorClasses(mainContainer);
        allHeadings.forEach(h => removeColorClasses(h));
        allParagraphs.forEach(p => removeColorClasses(p));
        allLinks.forEach(a => removeColorClasses(a));
        allCards.forEach(c => removeColorClasses(c));
        allInputs.forEach(i => removeColorClasses(i));
        removeColorClasses(formButton);

        // Aplica as novas cores de fundo e texto
        mainContainer.style.backgroundColor = theme.containerBg;
        mainContainer.classList.add(theme.containerText);
        allHeadings.forEach(h => h.classList.add(theme.containerText));
        allParagraphs.forEach(p => p.classList.add(theme.containerText.replace('text-', 'text-')));
        
        // Links sociais
        const socialLinks = document.querySelectorAll('.social-link');
        socialLinks.forEach(link => {
            removeColorClasses(link);
            // Aplica as cores primárias do tema de contato para os links sociais
            if(theme === themes['contact-section']) {
                link.classList.add(theme.primary, 'text-white', theme.primaryHover);
            } else {
                link.classList.add(theme.secondary, theme.secondaryText, theme.primaryHover);
            }
        });

        // Cards de serviços/projetos
        allCards.forEach(card => {
            removeColorClasses(card);
            card.classList.add(theme.cardBg);
            const cardHeading = card.querySelector('h3');
            if(cardHeading) {
                removeColorClasses(cardHeading);
                cardHeading.classList.add('text-lg', 'font-semibold', theme.primary.replace('bg-', 'text-'));
            }
            const cardLink = card.querySelector('a');
            if(cardLink) {
                removeColorClasses(cardLink);
                cardLink.classList.add('px-6', 'py-2', 'rounded-full', 'font-semibold', 'text-white', theme.primary, theme.primaryHover);
            }
        });
        
        // Formulário de contato
        allInputs.forEach(input => {
            removeColorClasses(input);
            input.classList.add(theme.containerText, theme.inputBorder, theme.inputFocus);
            if(theme.containerBg === 'rgba(17, 24, 39, 0.9)') { // Se for o tema escuro
                input.classList.add('bg-gray-800');
            } else {
                input.classList.add('bg-white');
            }
        });
        if(formButton) {
            removeColorClasses(formButton);
            formButton.classList.add(theme.primary, theme.primaryHover);
        }
    }

   
    function switchTab(targetTabId) {
        const targetTab = document.getElementById(targetTabId);

        if (targetTab) {
          
            applyTheme(themes[targetTabId]);

           
            tabContents.forEach(content => {
                content.classList.add('hidden');
                content.classList.remove('fade-in');
            });
            
           
            tabButtons.forEach(btn => {
                const currentTheme = themes[targetTabId];
                btn.classList.remove('bg-red-600', 'bg-blue-600', 'bg-fuchsia-600', 'bg-purple-600', 'text-white');
                btn.classList.add(currentTheme.secondary, currentTheme.secondaryText);
            });
            
          
            targetTab.classList.remove('hidden');
            targetTab.classList.add('fade-in');
            
       
            const mainTabButton = document.querySelector(`.tab-button[data-tab="${targetTabId}"]:not(#projects-button-2)`);
            if (mainTabButton) {
         
                if (targetTabId === 'projects-section') {
                    mainTabButton.classList.remove('hidden');
                }
             
                const currentTheme = themes[targetTabId];
                mainTabButton.classList.remove(currentTheme.secondary, currentTheme.secondaryText);
                mainTabButton.classList.add(currentTheme.primary, 'text-white', currentTheme.primaryHover);
            }
        }
    }

  
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTabId = button.getAttribute('data-tab');
            switchTab(targetTabId);
        });
    });

  
    
    
    let mouse = { x: 0, y: 0 };
    
    
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('stars-canvas'), antialias: true, alpha: true });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x0d1117, 1); // Cor de fundo do espaço

   
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 3, 5);
    scene.add(directionalLight);


    const sunGeometry = new THREE.SphereGeometry(2, 32, 32);
    const sunMaterial = new THREE.MeshBasicMaterial({ color: 0xffa500 }); // Luz própria
    const sun = new THREE.Mesh(sunGeometry, sunMaterial);
    scene.add(sun);
    
   
    const mercuryGroup = new THREE.Group();
    const venusGroup = new THREE.Group();
    const earthGroup = new THREE.Group();
    const marsGroup = new THREE.Group();
    const jupiterGroup = new THREE.Group();
    const saturnGroup = new THREE.Group();
    const uranusGroup = new THREE.Group();
    const neptuneGroup = new THREE.Group();

    // Adiciona os grupos à cena
    scene.add(mercuryGroup, venusGroup, earthGroup, marsGroup, jupiterGroup, saturnGroup, uranusGroup, neptuneGroup);

    // Criação dos planetas
    // Mercúrio
    const mercury = new THREE.Mesh(new THREE.SphereGeometry(0.2, 32, 32), new THREE.MeshStandardMaterial({ color: 0x8b8b8b }));
    mercury.position.x = 4;
    mercuryGroup.add(mercury);

    // Vênus
    const venus = new THREE.Mesh(new THREE.SphereGeometry(0.4, 32, 32), new THREE.MeshStandardMaterial({ color: 0xe5e1d6 }));
    venus.position.x = 6;
    venusGroup.add(venus);

    // Terra
    const earth = new THREE.Mesh(new THREE.SphereGeometry(0.5, 32, 32), new THREE.MeshStandardMaterial({ color: 0x47a9ff }));
    earth.position.x = 8;
    earthGroup.add(earth);

    // Marte
    const mars = new THREE.Mesh(new THREE.SphereGeometry(0.3, 32, 32), new THREE.MeshStandardMaterial({ color: 0xd9442a }));
    mars.position.x = 10;
    marsGroup.add(mars);

    // Júpiter
    const jupiter = new THREE.Mesh(new THREE.SphereGeometry(1.2, 32, 32), new THREE.MeshStandardMaterial({ color: 0xc18b57 }));
    jupiter.position.x = 14;
    jupiterGroup.add(jupiter);

    // Saturno
    const saturn = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 32), new THREE.MeshStandardMaterial({ color: 0xe0c19b }));
    saturn.position.x = 18;
    saturnGroup.add(saturn);
    
    // Anéis de Saturno
    const ringGeometry = new THREE.TorusGeometry(1.5, 0.2, 2, 50);
    const ringMaterial = new THREE.MeshStandardMaterial({ color: 0xcccccc, side: THREE.DoubleSide, transparent: true, opacity: 0.6 });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.rotation.x = Math.PI / 2; // Gira o anel para a posição correta
    saturn.add(ring);

    // Urano
    const uranus = new THREE.Mesh(new THREE.SphereGeometry(0.8, 32, 32), new THREE.MeshStandardMaterial({ color: 0x93b8e5 }));
    uranus.position.x = 22;
    uranusGroup.add(uranus);

    // Netuno
    const neptune = new THREE.Mesh(new THREE.SphereGeometry(0.7, 32, 32), new THREE.MeshStandardMaterial({ color: 0x2e66ff }));
    neptune.position.x = 26;
    neptuneGroup.add(neptune);


    
    camera.position.z = 30;
    camera.position.y = 10;
    camera.rotation.x = -Math.PI / 8;

 
    function animate() {
        requestAnimationFrame(animate);

       e
        const targetX = (mouse.x - window.innerWidth / 2) * 0.0005;
        const targetY = (mouse.y - window.innerHeight / 2) * 0.0005;

        camera.position.x += (targetX - camera.position.x) * 0.05;
        camera.position.y += (targetY - camera.position.y) * 0.05;

        
        sun.rotation.y += 0.002;

       
        mercuryGroup.rotation.y += 0.02;
        venusGroup.rotation.y += 0.015;
        earthGroup.rotation.y += 0.01;
        marsGroup.rotation.y += 0.008;
        jupiterGroup.rotation.y += 0.005;
        saturnGroup.rotation.y += 0.004;
        uranusGroup.rotation.y += 0.003;
        neptuneGroup.rotation.y += 0.002;

        camera.lookAt(scene.position);
        renderer.render(scene, camera);
    }

    
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

   
    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

  
    animate();
    
    
    switchTab('home-section');
};

