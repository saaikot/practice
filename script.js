// ============================================
// টাইপিং অ্যানিমেশন
// ============================================
const typingTexts = [
    'UI/UX Designer',
    'Web Developer',
    'Frontend Expert',
    'Creative Thinker'
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingElement = document.getElementById('typingText');

function typeEffect() {
    const currentText = typingTexts[textIndex];
    
    if (isDeleting) {
        typingElement.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }

    if (!isDeleting && charIndex === currentText.length) {
        isDeleting = true;
        setTimeout(typeEffect, 2000);
        return;
    }

    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % typingTexts.length;
        setTimeout(typeEffect, 500);
        return;
    }

    const speed = isDeleting ? 50 : 100;
    setTimeout(typeEffect, speed);
}

if (typingElement) {
    typeEffect();
}

// ============================================
// কোড ভিউ মডাল ফাংশন
// ============================================
const codeSnippets = {
    'ZenCafe': `
<span class="comment">// ZenCafe - মূল HTML স্ট্রাকচার</span>
<span class="tag">&lt;header</span> <span class="attr">class</span>=<span class="value">"hero"</span><span class="tag">&gt;</span>
    <span class="tag">&lt;div</span> <span class="attr">class</span>=<span class="value">"hero-content"</span><span class="tag">&gt;</span>
        <span class="tag">&lt;h1&gt;</span>Welcome to ZenCafe<span class="tag">&lt;/h1&gt;</span>
        <span class="tag">&lt;p&gt;</span>Where coffee meets tranquility<span class="tag">&lt;/p&gt;</span>
    <span class="tag">&lt;/div&gt;</span>
<span class="tag">&lt;/header&gt;</span>

<span class="comment">// CSS - মেইন স্টাইল</span>
<span class="selector">.hero</span> {
    <span class="attr">background</span>: <span class="value">linear-gradient(135deg, #2d1810, #4a2c1a)</span>;
    <span class="attr">min-height</span>: <span class="value">100vh</span>;
    <span class="attr">display</span>: <span class="value">flex</span>;
    <span class="attr">align-items</span>: <span class="value">center</span>;
    <span class="attr">justify-content</span>: <span class="value">center</span>;
}`,
    'TECIDO': `
<span class="comment">// TECIDO - নেভিগেশন কোড</span>
<span class="tag">&lt;nav</span> <span class="attr">class</span>=<span class="value">"navbar"</span><span class="tag">&gt;</span>
    <span class="tag">&lt;div</span> <span class="attr">class</span>=<span class="value">"logo"</span><span class="tag">&gt;</span>
        <span class="tag">&lt;img</span> <span class="attr">src</span>=<span class="value">"logo.svg"</span> <span class="attr">alt</span>=<span class="value">"TECIDO"</span> <span class="tag">/&gt;</span>
    <span class="tag">&lt;/div&gt;</span>
    <span class="tag">&lt;ul</span> <span class="attr">class</span>=<span class="value">"nav-links"</span><span class="tag">&gt;</span>
        <span class="tag">&lt;li&gt;&lt;a</span> <span class="attr">href</span>=<span class="value">"#home"</span><span class="tag">&gt;</span>Home<span class="tag">&lt;/a&gt;&lt;/li&gt;</span>
        <span class="tag">&lt;li&gt;&lt;a</span> <span class="attr">href</span>=<span class="value">"#shop"</span><span class="tag">&gt;</span>Shop<span class="tag">&lt;/a&gt;&lt;/li&gt;</span>
    <span class="tag">&lt;/ul&gt;</span>
<span class="tag">&lt;/nav&gt;</span>

<span class="comment">// CSS - টাইপোগ্রাফি</span>
<span class="selector">body</span> {
    <span class="attr">font-family</span>: <span class="value">'Playfair Display', serif</span>;
    <span class="attr">color</span>: <span class="value">#1a1a1a</span>;
    <span class="attr">background</span>: <span class="value">#faf6f0</span>;
}`,
    '3D Portfolio': `
<span class="comment">// Three.js - 3D সিন সেটআপ</span>
<span class="function">const scene</span> = <span class="keyword">new</span> THREE.Scene();
<span class="function">const camera</span> = <span class="keyword">new</span> THREE.PerspectiveCamera(
    <span class="number">75</span>, 
    <span class="function">window.innerWidth</span> / <span class="function">window.innerHeight</span>, 
    <span class="number">0.1</span>, 
    <span class="number">1000</span>
);
<span class="function">const renderer</span> = <span class="keyword">new</span> THREE.WebGLRenderer({
    <span class="attr">antialias</span>: <span class="value">true</span>
});
<span class="function">renderer.setSize</span>(<span class="function">window.innerWidth</span>, <span class="function">window.innerHeight</span>);

<span class="comment">// 3D অবজেক্ট তৈরি</span>
<span class="function">const geometry</span> = <span class="keyword">new</span> THREE.TorusKnotGeometry(<span class="number">1</span>, <span class="number">0.3</span>, <span class="number">100</span>, <span class="number">16</span>);
<span class="function">const material</span> = <span class="keyword">new</span> THREE.MeshPhysicalMaterial({
    <span class="attr">color</span>: <span class="value">#b8a9c9</span>,
    <span class="attr">metalness</span>: <span class="number">0.3</span>,
    <span class="attr">roughness</span>: <span class="number">0.4</span>
});`,
    'Weather App': `
<span class="comment">// Weather App - API কল</span>
<span class="function">async function getWeather</span>(city) {
    <span class="keyword">const</span> API_KEY = <span class="string">'your_api_key_here'</span>;
    <span class="keyword">const</span> url = <span class="string">\`https://api.openweathermap.org/data/2.5/weather?q=\${city}&appid=\${API_KEY}&units=metric\`</span>;
    
    <span class="keyword">try</span> {
        <span class="keyword">const</span> response = <span class="keyword">await</span> <span class="function">fetch</span>(url);
        <span class="keyword">const</span> data = <span class="keyword">await</span> <span class="function">response.json</span>();
        <span class="function">updateUI</span>(data);
    } <span class="keyword">catch</span>(error) {
        <span class="function">console.error</span>(error);
    }
}

<span class="comment">// UI আপডেট</span>
<span class="function">function updateUI</span>(data) {
    <span class="function">document.getElementById</span>(<span class="string">'temp'</span>).textContent = <span class="string">\${Math.round(data.main.temp)}°C</span>;
    <span class="function">document.getElementById</span>(<span class="string">'condition'</span>).textContent = data.weather[0].main;
}`,
    'E-Commerce Dashboard': `
<span class="comment">// React - Dashboard কম্পোনেন্ট</span>
<span class="keyword">import</span> React, { useState, useEffect } <span class="keyword">from</span> <span class="string">'react'</span>;
<span class="keyword">import</span> { LineChart, Line, XAxis, YAxis } <span class="keyword">from</span> <span class="string">'recharts'</span>;

<span class="function">const Dashboard</span> = () => {
    <span class="keyword">const</span> [data, setData] = <span class="function">useState</span>([]);

    <span class="function">useEffect</span>(() => {
        <span class="function">fetchData</span>();
    }, []);

    <span class="keyword">return</span> (
        <span class="tag">&lt;div</span> <span class="attr">className</span>=<span class="value">"dashboard"</span><span class="tag">&gt;</span>
            <span class="tag">&lt;h1&gt;</span>Sales Analytics<span class="tag">&lt;/h1&gt;</span>
            <span class="tag">&lt;LineChart</span> <span class="attr">data</span>=<span class="value">{data}</span><span class="tag">&gt;</span>
                <span class="tag">&lt;Line</span> <span class="attr">type</span>=<span class="value">"monotone"</span> <span class="attr">dataKey</span>=<span class="value">"sales"</span> <span class="tag">/&gt;</span>
            <span class="tag">&lt;/LineChart&gt;</span>
        <span class="tag">&lt;/div&gt;</span>
    );
};`,
    'Portfolio Builder': `
<span class="comment">// Vue.js - Drag & Drop Builder</span>
<span class="tag">&lt;template&gt;</span>
    <span class="tag">&lt;div</span> <span class="attr">class</span>=<span class="value">"builder"</span><span class="tag">&gt;</span>
        <span class="tag">&lt;div</span> <span class="attr">class</span>=<span class="value">"components"</span><span class="tag">&gt;</span>
            <span class="tag">&lt;div</span> <span class="attr">v-for</span>=<span class="value">"comp in components"</span>
                 <span class="attr">draggable</span>=<span class="value">"true"</span>
                 <span class="attr">@dragstart</span>=<span class="value">"dragStart(comp)"</span><span class="tag">&gt;</span>
                {{ comp.name }}
            <span class="tag">&lt;/div&gt;</span>
        <span class="tag">&lt;/div&gt;</span>
        <span class="tag">&lt;div</span> <span class="attr">class</span>=<span class="value">"canvas"</span>
             <span class="attr">@dragover</span>=<span class="value">"allowDrop"</span>
             <span class="attr">@drop</span>=<span class="value">"drop"</span><span class="tag">&gt;</span>
            <span class="tag">&lt;div</span> <span class="attr">v-for</span>=<span class="value">"item in canvasItems"</span><span class="tag">&gt;</span>
                {{ item.name }}
            <span class="tag">&lt;/div&gt;</span>
        <span class="tag">&lt;/div&gt;</span>
    <span class="tag">&lt;/div&gt;</span>
<span class="tag">&lt;/template&gt;</span>`
};

function openCodeModal(projectName, tech) {
    const modal = document.getElementById('codeModal');
    const projectTitle = document.getElementById('modalProjectName');
    const snippet = document.getElementById('codeSnippet');
    
    projectTitle.textContent = `${projectName} (${tech})`;
    
    // কোড স্নিপেট লোড করো
    const code = codeSnippets[projectName] || `
<span class="comment">// ${projectName} - কোড প্রিভিউ</span>
<span class="comment">// প্রযুক্তি: ${tech}</span>
<span class="comment">// এই প্রজেক্টের পুরো কোড GitHub-এ দেখতে পারো</span>
<span class="comment">// লিংক: https://github.com/saaikot</span>
    `;
    
    snippet.innerHTML = code;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCodeModal() {
    const modal = document.getElementById('codeModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// মডাল ক্লোজ বাটন
document.getElementById('modalClose').addEventListener('click', closeCodeModal);

// মডালের বাইরে ক্লিক করলে বন্ধ
document.getElementById('codeModal').addEventListener('click', function(e) {
    if (e.target === this) {
        closeCodeModal();
    }
});

// ESC কী প্রেস করলে বন্ধ
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeCodeModal();
    }
});

// ============================================
// কপি প্রটেকশন - Ctrl+C, Ctrl+A ডিজেবল
// ============================================
document.addEventListener('keydown', function(e) {
    // Ctrl+C বা Ctrl+A চেক করুন
    if ((e.ctrlKey || e.metaKey) && (e.key === 'c' || e.key === 'a')) {
        const modal = document.getElementById('codeModal');
        if (modal.classList.contains('active')) {
            e.preventDefault();
            // ছোট নোটিফিকেশন দেখাও
            showCopyProtectionNotice();
        }
    }
});

// ডান-ক্লিক (context menu) ডিজেবল
document.addEventListener('contextmenu', function(e) {
    const modal = document.getElementById('codeModal');
    if (modal.classList.contains('active')) {
        e.preventDefault();
        showCopyProtectionNotice();
    }
});

// কপি প্রটেকশন নোটিফিকেশন
function showCopyProtectionNotice() {
    const notice = document.createElement('div');
    notice.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(184, 169, 201, 0.15);
        border: 1px solid rgba(184, 169, 201, 0.2);
        color: #d4c6e0;
        padding: 14px 28px;
        border-radius: 16px;
        font-size: 0.9rem;
        font-family: 'Inter', sans-serif;
        z-index: 99999;
        backdrop-filter: blur(20px);
        animation: fadeInUp 0.4s ease;
        box-shadow: 0 10px 40px rgba(0,0,0,0.3);
    `;
    notice.innerHTML = `<i class="fas fa-lock" style="margin-right: 10px; color: #b8a9c9;"></i> কপি বা স্ক্রিনশট নেওয়া যাবে না`;
    document.body.appendChild(notice);
    
    setTimeout(() => {
        notice.style.opacity = '0';
        notice.style.transition = 'opacity 0.5s ease';
        setTimeout(() => notice.remove(), 500);
    }, 2500);
}

// ============================================
// পার্টিকেল সিস্টেম
// ============================================
const canvas = document.getElementById('particlesCanvas');
const ctx = canvas.getContext('2d');
let particles = [];
let mouseX = -1000;
let mouseY = -1000;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.speedY = (Math.random() - 0.5) * 0.5;
        this.opacity = Math.random() * 0.5 + 0.2;
    }
    
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        // মাউসের দিকে আকর্ষণ
        const dx = mouseX - this.x;
        const dy = mouseY - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 200) {
            const force = (200 - distance) / 1000;
            this.x += dx * force;
            this.y += dy * force;
        }
        
        // বাউন্ডারি চেক
        if (this.x < 0) this.x = canvas.width;
        if (this.x > canvas.width) this.x = 0;
        if (this.y < 0) this.y = canvas.height;
        if (this.y > canvas.height) this.y = 0;
    }
    
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(184, 169, 201, ${this.opacity})`;
        ctx.fill();
    }
}

// পার্টিকেল তৈরি
for (let i = 0; i < 150; i++) {
    particles.push(new Particle());
}

// কানেকশন লাইন
function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 150) {
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.strokeStyle = `rgba(184, 169, 201, ${0.1 * (1 - distance / 150)})`;
                ctx.lineWidth = 0.5;
                ctx.stroke();
            }
        }
    }
}

// অ্যানিমেশন লুপ
function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(particle => {
        particle.update();
        particle.draw();
    });
    
    drawConnections();
    requestAnimationFrame(animateParticles);
}

animateParticles();

// মাউস ট্র্যাকিং
document.addEventListener('mousemove', function(e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

// ============================================
// কাস্টম কার্সর
// ============================================
const cursorDot = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');

document.addEventListener('mousemove', function(e) {
    cursorDot.style.left = e.clientX + 'px';
    cursorDot.style.top = e.clientY + 'px';
    
    cursorRing.style.left = e.clientX + 'px';
    cursorRing.style.top = e.clientY + 'px';
});

// লিংক এবং বাটনে হোভার করলে
document.querySelectorAll('a, button, .btn-primary, .btn-secondary, .btn-preview, .btn-code-view, .nav-cta, .lang-btn, .work-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorDot.classList.add('active');
        cursorRing.classList.add('active');
    });
    el.addEventListener('mouseleave', () => {
        cursorDot.classList.remove('active');
        cursorRing.classList.remove('active');
    });
});

// ============================================
// স্ক্রল রিভিল অ্যানিমেশন
// ============================================
const revealElements = document.querySelectorAll('.work-card, .about-wrap, .contact-wrap, .section-title, .section-sub');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(60px)';
    el.style.transition = `all 0.8s cubic-bezier(0.2, 0.9, 0.4, 1) ${index * 0.1}s`;
    revealObserver.observe(el);
});

console.log('🚀 Portfolio loaded successfully!');
console.log('👨‍💻 Built with ❤️ by Md Labib Ferdous');