const profileData = {
    name: "Pedro Roger",
    role: "Desenvolvedor Full Stack",
    location: "Fortaleza, Ceará - BR",
    phone: "+55 85 99865-3476",
    email: "eng.pedrodev@gmail.com",
    avatar: "https://github.com/pedro-roger.png",
    skills: ["JavaScript", "TypeScript", "NestJS", "Node.js", "React", "Next.js", "Electron", "SQL", "Prisma", "Git", "Docker", "Python"],
    languages: ["Português (Nativo)", "Inglês (Técnico)"],
    portfolio: [
        {
            title: "Pro Gamers",
            date: "2024",
            description: "Plataforma SaaS com mais de 3.000 usuários ativos. Gerenciamento de campeonatos, pagamentos e automação.",
            url: "https://app.progamers.com.br/"
        },
        {
            title: "Link de Cadastro System",
            date: "2024",
            description: "Sistema completo com +50 usuários cadastrados. Next.js 14, TypeScript, Prisma e validação robusta.",
            url: "http://www.linkdecadastro.com.br"
        },
        {
            title: "TCC Engenharia de Pesca",
            date: "2025",
            description: "Projeto acadêmico focado em tecnologia e automação para aquicultura.",
            url: "https://tcc-eng-pesca.vercel.app/"
        },
        {
            title: "ZapCron Chatbot",
            date: "2024",
            description: "Aplicação Desktop (Electron + React) para automação de atendimento via WhatsApp e banco de dados local.",
            url: "https://github.com/pedro-roger/Chatbot-Whatsapp"
        },
        {
            title: "Aqua Backend",
            date: "2025",
            description: "API robusta em NestJS para gestão de dispositivos IoT em aquicultura, com arquitetura modular.",
            url: "https://github.com/pedro-roger/aqua-backend"
        }
    ],
    experience: [
        {
            role: "Desenvolvedor de Software",
            company: "Rovester AI",
            period: "Ago 2025 - Atual",
            description: "Liderança técnica em soluções IoT para aquicultura, desenvolvendo APIs NestJS e dashboards React."
        },
        {
            role: "Desenvolvedor Full Stack",
            company: "Pro Gamers",
            period: "Jun 2024 - Atual",
            description: "Arquiteto de plataforma SaaS (Next.js), integrando pagamentos, autenticação e automação."
        },
        {
            role: "Analista de Suporte",
            company: "Connect Já",
            period: "Maio 2025 - Ago 2025",
            description: "Atendimento consultivo e resolução de incidentes críticos de rede e servidores."
        }
    ]
};

function Profile(context) {
    this.name = context.name;
    this.role = context.role;
    this.location = context.location;
    this.phone = context.phone;
    this.email = context.email;
    this.avatar = context.avatar;
}

Profile.prototype.render = function() {

    document.getElementById('profile-name').innerText = this.name;
    document.getElementById('profile-role').innerText = this.role;
    document.getElementById('profile-location').innerText = this.location;
    document.getElementById('profile-phone').innerText = this.phone;
    document.getElementById('profile-email').innerText = this.email;
    document.getElementById('profile-img').src = this.avatar;
};

function Accordion(containerId) {
    this.container = document.getElementById(containerId);
    this.sections = [];
}

Accordion.prototype.addSection = function(title, contentHtml, isOpen = false) {
    const sectionId = `section-${this.sections.length}`;
    

    const item = document.createElement('div');
    item.className = `accordion-item ${isOpen ? 'active' : ''}`;
    
    item.innerHTML = `
        <div class="accordion-header" onclick="toggleSection(this)">
            ${title}
        </div>
        <div class="accordion-content">
            ${contentHtml}
        </div>
    `;

    this.container.appendChild(item);
    this.sections.push(item);
};

window.toggleSection = function(header) {
    const item = header.parentElement;
    const isActive = item.classList.contains('active');
    

    document.querySelectorAll('.accordion-item').forEach(el => el.classList.remove('active'));
    

    if (!isActive) {
        item.classList.add('active');

        const content = item.querySelector('.accordion-content');
        content.style.maxHeight = content.scrollHeight + "px";
    } else {
        const content = item.querySelector('.accordion-content');
        content.style.maxHeight = null;
    }
    

    document.querySelectorAll('.accordion-item:not(.active) .accordion-content').forEach(el => {
        el.style.maxHeight = null;
    });
};




function buildContent(data, type) {
    
    if (type === 'list') {
        return `<ul class="skill-list">${data.map(item => `<li class="skill-tag">${item}</li>`).join('')}</ul>`;
    }
    
    if (type === 'projects') {
        return data.map(project => {
            const linkHtml = project.url 
                ? `<a href="${project.url}" target="_blank" class="project-link">Ver Projeto ↗</a>` 
                : '';
                
            return `
            <div class="project-item">
                <div class="project-header">
                    <h4>${project.title || project.role + ' @ ' + project.company}</h4>
                    ${linkHtml}
                </div>
                <span class="date">${project.date || project.period}</span>
                <p>${project.description}</p>
            </div>
            `;
        }).join('');
    }
    return '';
}

(function init() {
    const myProfile = new Profile(profileData);
    myProfile.render();


    const myAccordion = new Accordion('sections-wrapper');

    const skillsHtml = buildContent(profileData.skills, 'list');
    const languagesHtml = buildContent(profileData.languages, 'list');
    
    const portfolioHtml = buildContent(profileData.portfolio, 'projects');
    const experienceHtml = buildContent(profileData.experience, 'projects');

    // Adicionar Seções
    myAccordion.addSection('Skills', skillsHtml, false);
    myAccordion.addSection('Projetos', portfolioHtml, true); // Começa aberto
    myAccordion.addSection('Experiência Profissional', experienceHtml, false);
    myAccordion.addSection('Idiomas', languagesHtml, false);

    // Ajustar altura inicial do item aberto
    setTimeout(() => {
        const openItem = document.querySelector('.accordion-item.active .accordion-content');
        if(openItem) {
            openItem.style.maxHeight = openItem.scrollHeight + "px";
        }
    }, 100);

})();
