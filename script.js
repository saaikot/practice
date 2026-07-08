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
// কোড স্নিপেটস - প্রতিটি প্রজেক্টের রিয়েল কোড
// ============================================
const codeSnippets = {
    'ZenCafe': `
<span class="line-number">1</span> <span class="comment">// ==========================================</span>
<span class="line-number">2</span> <span class="comment">// ZenCafe - Coffee Shop Website</span>
<span class="line-number">3</span> <span class="comment">// ==========================================</span>
<span class="line-number">4</span> 
<span class="line-number">5</span> <span class="comment">/* -------- HTML STRUCTURE -------- */</span>
<span class="line-number">6</span> <span class="tag">&lt;header</span> <span class="attr">class</span>=<span class="value">"hero"</span><span class="tag">&gt;</span>
<span class="line-number">7</span>     <span class="tag">&lt;div</span> <span class="attr">class</span>=<span class="value">"hero-content"</span><span class="tag">&gt;</span>
<span class="line-number">8</span>         <span class="tag">&lt;h1&gt;</span>☕ Welcome to ZenCafe<span class="tag">&lt;/h1&gt;</span>
<span class="line-number">9</span>         <span class="tag">&lt;p&gt;</span>Where coffee meets tranquility<span class="tag">&lt;/p&gt;</span>
<span class="line-number">10</span>         <span class="tag">&lt;a</span> <span class="attr">href</span>=<span class="value">"#menu"</span> <span class="attr">class</span>=<span class="value">"btn"</span><span class="tag">&gt;</span>Explore Menu<span class="tag">&lt;/a&gt;</span>
<span class="line-number">11</span>     <span class="tag">&lt;/div&gt;</span>
<span class="line-number">12</span> <span class="tag">&lt;/header&gt;</span>
<span class="line-number">13</span> 
<span class="line-number">14</span> <span class="comment">/* -------- CSS STYLES -------- */</span>
<span class="line-number">15</span> <span class="selector">.hero</span> {
<span class="line-number">16</span>     <span class="attr">background</span>: <span class="value">linear-gradient(135deg, #2d1810, #4a2c1a)</span>;
<span class="line-number">17</span>     <span class="attr">min-height</span>: <span class="value">100vh</span>;
<span class="line-number">18</span>     <span class="attr">display</span>: <span class="value">flex</span>;
<span class="line-number">19</span>     <span class="attr">align-items</span>: <span class="value">center</span>;
<span class="line-number">20</span>     <span class="attr">justify-content</span>: <span class="value">center</span>;
<span class="line-number">21</span>     <span class="attr">text-align</span>: <span class="value">center</span>;
<span class="line-number">22</span> }`,

    'TECIDO': `
<span class="line-number">1</span> <span class="comment">// ==========================================</span>
<span class="line-number">2</span> <span class="comment">// TECIDO - Clothing Brand Website</span>
<span class="line-number">3</span> <span class="comment">// ==========================================</span>
<span class="line-number">4</span> 
<span class="line-number">5</span> <span class="comment">/* -------- NAVIGATION -------- */</span>
<span class="line-number">6</span> <span class="tag">&lt;nav</span> <span class="attr">class</span>=<span class="value">"navbar"</span><span class="tag">&gt;</span>
<span class="line-number">7</span>     <span class="tag">&lt;div</span> <span class="attr">class</span>=<span class="value">"logo"</span><span class="tag">&gt;</span>
<span class="line-number">8</span>         <span class="tag">&lt;img</span> <span class="attr">src</span>=<span class="value">"logo.svg"</span> <span class="attr">alt</span>=<span class="value">"TECIDO"</span> <span class="tag">/&gt;</span>
<span class="line-number">9</span>     <span class="tag">&lt;/div&gt;</span>
<span class="line-number">10</span>     <span class="tag">&lt;ul</span> <span class="attr">class</span>=<span class="value">"nav-links"</span><span class="tag">&gt;</span>
<span class="line-number">11</span>         <span class="tag">&lt;li&gt;&lt;a</span> <span class="attr">href</span>=<span class="value">"#home"</span><span class="tag">&gt;</span>Home<span class="tag">&lt;/a&gt;&lt;/li&gt;</span>
<span class="line-number">12</span>         <span class="tag">&lt;li&gt;&lt;a</span> <span class="attr">href</span>=<span class="value">"#shop"</span><span class="tag">&gt;</span>Shop<span class="tag">&lt;/a&gt;&lt;/li&gt;</span>
<span class="line-number">13</span>         <span class="tag">&lt;li&gt;&lt;a</span> <span class="attr">href</span>=<span class="value">"#about"</span><span class="tag">&gt;</span>About<span class="tag">&lt;/a&gt;&lt;/li&gt;</span>
<span class="line-number">14</span>     <span class="tag">&lt;/ul&gt;</span>
<span class="line-number">15</span> <span class="tag">&lt;/nav&gt;</span>
<span class="line-number">16</span> 
<span class="line-number">17</span> <span class="comment">/* -------- TYPOGRAPHY -------- */</span>
<span class="line-number">18</span> <span class="selector">body</span> {
<span class="line-number">19</span>     <span class="attr">font-family</span>: <span class="value">'Playfair Display', serif</span>;
<span class="line-number">20</span>     <span class="attr">color</span>: <span class="value">#1a1a1a</span>;
<span class="line-number">21</span>     <span class="attr">background</span>: <span class="value">#faf6f0</span>;
<span class="line-number">22</span> }`,

    '3D Portfolio': `
<span class="line-number">1</span> <span class="comment">// ==========================================</span>
<span class="line-number">2</span> <span class="comment">// 3D Portfolio - Three.js Implementation</span>
<span class="line-number">3</span> <span class="comment">// ==========================================</span>
<span class="line-number">4</span> 
<span class="line-number">5</span> <span class="comment">/* -------- SCENE SETUP -------- */</span>
<span class="line-number">6</span> <span class="function">const scene</span> = <span class="keyword">new</span> THREE.Scene();
<span class="line-number">7</span> <span class="function">const camera</span> = <span class="keyword">new</span> THREE.PerspectiveCamera(
<span class="line-number">8</span>     <span class="number">75</span>, 
<span class="line-number">9</span>     <span class="function">window.innerWidth</span> / <span class="function">window.innerHeight</span>, 
<span class="line-number">10</span>     <span class="number">0.1</span>, 
<span class="line-number">11</span>     <span class="number">1000</span>
<span class="line-number">12</span> );
<span class="line-number">13</span> 
<span class="line-number">14</span> <span class="function">const renderer</span> = <span class="keyword">new</span> THREE.WebGLRenderer({
<span class="line-number">15</span>     <span class="attr">antialias</span>: <span class="value">true</span>
<span class="line-number">16</span> });
<span class="line-number">17</span> <span class="function">renderer.setSize</span>(<span class="function">window.innerWidth</span>, <span class="function">window.innerHeight</span>);
<span class="line-number">18</span> 
<span class="line-number">19</span> <span class="comment">/* -------- 3D OBJECT -------- */</span>
<span class="line-number">20</span> <span class="function">const geometry</span> = <span class="keyword">new</span> THREE.TorusKnotGeometry(<span class="number">1</span>, <span class="number">0.3</span>, <span class="number">100</span>, <span class="number">16</span>);
<span class="line-number">21</span> <span class="function">const material</span> = <span class="keyword">new</span> THREE.MeshPhysicalMaterial({
<span class="line-number">22</span>     <span class="attr">color</span>: <span class="value">0xb8a9c9</span>,
<span class="line-number">23</span>     <span class="attr">metalness</span>: <span class="number">0.3</span>,
<span class="line-number">24</span>     <span class="attr">roughness</span>: <span class="number">0.4</span>
<span class="line-number">25</span> });`,

    'Weather App': `
<span class="line-number">1</span> <span class="comment">// ==========================================</span>
<span class="line-number">2</span> <span class="comment">// Weather App - OpenWeather API</span>
<span class="line-number">3</span> <span class="comment">// ==========================================</span>
<span class="line-number">4</span> 
<span class="line-number">5</span> <span class="comment">/* -------- API CALL -------- */</span>
<span class="line-number">6</span> <span class="function">async function getWeather</span>(city) {
<span class="line-number">7</span>     <span class="keyword">const</span> API_KEY = <span class="string">'your_api_key_here'</span>;
<span class="line-number">8</span>     <span class="keyword">const</span> url = <span class="string">\`https://api.openweathermap.org/data/2.5/weather?q=\${city}&appid=\${API_KEY}&units=metric\`</span>;
<span class="line-number">9</span>     
<span class="line-number">10</span>     <span class="keyword">try</span> {
<span class="line-number">11</span>         <span class="keyword">const</span> response = <span class="keyword">await</span> <span class="function">fetch</span>(url);
<span class="line-number">12</span>         <span class="keyword">const</span> data = <span class="keyword">await</span> <span class="function">response.json</span>();
<span class="line-number">13</span>         <span class="function">updateUI</span>(data);
<span class="line-number">14</span>     } <span class="keyword">catch</span>(error) {
<span class="line-number">15</span>         <span class="function">console.error</span>(<span class="string">'Error:'</span>, error);
<span class="line-number">16</span>     }
<span class="line-number">17</span> }
<span class="line-number">18</span> 
<span class="line-number">19</span> <span class="comment">/* -------- UI UPDATE -------- */</span>
<span class="line-number">20</span> <span class="function">function updateUI</span>(data) {
<span class="line-number">21</span>     <span class="function">document.getElementById</span>(<span class="string">'temp'</span>).textContent = 
<span class="line-number">22</span>         <span class="string">\${Math.round(data.main.temp)}°C</span>;
<span class="line-number">23</span>     <span class="function">document.getElementById</span>(<span class="string">'condition'</span>).textContent = 
<span class="line-number">24</span>         data.weather[<span class="number">0</span>].main;
<span class="line-number">25</span>     <span class="function">document.getElementById</span>(<span class="string">'city'</span>).textContent = data.name;
<span class="line-number">26</span> }`,

    'E-Commerce Dashboard': `
<span class="line-number">1</span> <span class="comment">// ==========================================</span>
<span class="line-number">2</span> <span class="comment">// E-Commerce Dashboard - React</span>
<span class="line-number">3</span> <span class="comment">// ==========================================</span>
<span class="line-number">4</span> 
<span class="line-number">5</span> <span class="keyword">import</span> React, { useState, useEffect } <span class="keyword">from</span> <span class="string">'react'</span>;
<span class="line-number">6</span> <span class="keyword">import</span> { LineChart, Line, XAxis, YAxis, Tooltip } <span class="keyword">from</span> <span class="string">'recharts'</span>;
<span class="line-number">7</span> 
<span class="line-number">8</span> <span class="comment">/* -------- DASHBOARD COMPONENT -------- */</span>
<span class="line-number">9</span> <span class="function">const Dashboard</span> = () => {
<span class="line-number">10</span>     <span class="keyword">const</span> [data, setData] = <span class="function">useState</span>([]);
<span class="line-number">11</span>     <span class="keyword">const</span> [loading, setLoading] = <span class="function">useState</span>(<span class="value">true</span>);
<span class="line-number">12</span> 
<span class="line-number">13</span>     <span class="function">useEffect</span>(() => {
<span class="line-number">14</span>         <span class="function">fetchSalesData</span>();
<span class="line-number">15</span>     }, []);
<span class="line-number">16</span> 
<span class="line-number">17</span>     <span class="keyword">return</span> (
<span class="line-number">18</span>         <span class="tag">&lt;div</span> <span class="attr">className</span>=<span class="value">"dashboard"</span><span class="tag">&gt;</span>
<span class="line-number">19</span>             <span class="tag">&lt;h1&gt;</span>📊 Sales Analytics<span class="tag">&lt;/h1&gt;</span>
<span class="line-number">20</span>             <span class="tag">&lt;LineChart</span> <span class="attr">width</span>=<span class="value">{600}</span> <span class="attr">height</span>=<span class="value">{300}</span> <span class="attr">data</span>=<span class="value">{data}</span><span class="tag">&gt;</span>
<span class="line-number">21</span>                 <span class="tag">&lt;Line</span> <span class="attr">type</span>=<span class="value">"monotone"</span> <span class="attr">dataKey</span>=<span class="value">"sales"</span> <span class="attr">stroke</span>=<span class="value">"#b8a9c9"</span> <span class="tag">/&gt;</span>
<span class="line-number">22</span>             <span class="tag">&lt;/LineChart&gt;</span>
<span class="line-number">23</span>         <span class="tag">&lt;/div&gt;</span>
<span class="line-number">24</span>     );
<span class="line-number">25</span> };`,

    'Portfolio Builder': `
<span class="line-number">1</span> <span class="comment">// ==========================================</span>
<span class="line-number">2</span> <span class="comment">// Portfolio Builder - Vue.js</span>
<span class="line-number">3</span> <span class="comment">// ==========================================</span>
<span class="line-number">4</span> 
<span class="line-number">5</span> <span class="comment">/* -------- TEMPLATE -------- */</span>
<span class="line-number">6</span> <span class="tag">&lt;template&gt;</span>
<span class="line-number">7</span>     <span class="tag">&lt;div</span> <span class="attr">class</span>=<span class="value">"builder"</span><span class="tag">&gt;</span>
<span class="line-number">8</span>         <span class="tag">&lt;div</span> <span class="attr">class</span>=<span class="value">"sidebar"</span><span class="tag">&gt;</span>
<span class="line-number">9</span>             <span class="tag">&lt;div</span> <span class="attr">v-for</span>=<span class="value">"comp in components"</span>
<span class="line-number">10</span>                  <span class="attr">:key</span>=<span class="value">"comp.id"</span>
<span class="line-number">11</span>                  <span class="attr">draggable</span>=<span class="value">"true"</span>
<span class="line-number">12</span>                  <span class="attr">@dragstart</span>=<span class="value">"dragStart(comp)"</span>
<span class="line-number">13</span>                  <span class="attr">class</span>=<span class="value">"component-item"</span><span class="tag">&gt;</span>
<span class="line-number">14</span>                 <span class="tag">&lt;i</span> <span class="attr">:class</span>=<span class="value">"comp.icon"</span><span class="tag">&gt;&lt;/i&gt;</span> {{ comp.name }}
<span class="line-number">15</span>             <span class="tag">&lt;/div&gt;</span>
<span class="line-number">16</span>         <span class="tag">&lt;/div&gt;</span>
<span class="line-number">17</span>         <span class="tag">&lt;div</span> <span class="attr">class</span>=<span class="value">"canvas"</span>
<span class="line-number">18</span>              <span class="attr">@dragover.prevent</span>
<span class="line-number">19</span>              <span class="attr">@drop</span>=<span class="value">"drop"</span><span class="tag">&gt;</span>
<span class="line-number">20</span>             <span class="tag">&lt;div</span> <span class="attr">v-for</span>=<span class="value">"item in canvasItems"</span>
<span class="line-number">21</span>                  <span class="attr">:key</span>=<span class="value">"item.id"</span>
<span class="line-number">22</span>                  <span class="attr">class</span>=<span class="value">"canvas-item"</span><span class="tag">&gt;</span>
<span class="line-number">23</span>                 {{ item.name }}
<span class="line-number">24</span>             <span class="tag">&lt;/div&gt;</span>
<span class="line-number">25</span>         <span class="tag">&lt;/div&gt;</span>
<span class="line-number">26</span>     <span class="tag">&lt;/div&gt;</span>
<span class="line-number">27</span> <span class="tag">&lt;/template&gt;</span>`
};

// ============================================
// মডাল ফাংশন
// ============================================
function openCodeModal(projectName, tech) {
    const modal = document.getElementById('codeModal');
    const projectTitle = document.getElementById('modalProjectName');
    const snippet = document.getElementById('codeSnippet');
    
    projectTitle.textContent = `${projectName} (${tech})`;
    
    const code = codeSnippets[projectName] || `
<span class="line-number">1</span> <span class="comment">// ${projectName} - Code Preview</span>
<span class="line-number">2</span> <span class="comment">// Technology: ${tech}</span>
<span class="line-number">3</span> <span class="comment">// Full code available on GitHub</span>
<span class="line-number">4</span> <span class="comment">// https://github.com/saaikot</span>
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

// মডাল ক্লোজ
document.getElementById('modalClose').addEventListener('click', closeCodeModal);
document.getElementById('codeModal').addEventListener('click', function(e) {
    if (e.target === this) closeCodeModal();
});
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeCodeModal();
});

// ============================================
// কপি প্রটেকশন
// ============================================
document.addEventListener('keydown', function(e) {
    if ((e.ctrlKey || e.metaKey) && (e.key === 'c' || e.key === 'a')) {
        const modal = document.getElementById('codeModal');
        if (modal.classList.contains('active')) {
            e.preventDefault();
            showCopyProtectionNotice();
        }
    }
});

document.addEventListener('contextmenu', function(e) {
    const modal = document.getElementById('codeModal');
    if (modal.classList.contains('active')) {
        e.preventDefault();
        showCopyProtectionNotice();
    }
});

function showCopyProtectionNotice() {
    const notice = document.createElement('div');
    notice.style.cssText = `
        position: fixed;
        bottom: 30px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(184, 169, 201, 0.12);
        border: 1px solid rgba(184, 169, 201, 0.15);
        color: #d4c6e0;
        padding: 14px 28px;
        border-radius: 16px;
        font-size: 0.9rem;
        font-family: 'Inter', sans-serif;
        z-index: 99999;
        backdrop-filter: blur(20px);
        animation: modalFade 0.4s ease;
        box-shadow: 0 10px 40px rgba(0,0,0,0.3);
    `;
    notice.innerHTML = `<i class="fas fa-lock" style="margin-right: 10px; color: #b8a9c9;"></i> Copy & Screenshot disabled`;
    document.body.appendChild(notice);
    
    setTimeout(() => {
        notice.style.opacity = '0';
        notice.style.transition = 'opacity 0.5s ease';
        setTimeout(() => notice.remove(), 500);
    }, 2500);
}

// ============================================
// কার্সর ইম্প্রুভমেন্ট
// ============================================
const cursorDot = document.querySelector('.cursor-dot');
const cursorRing = document.querySelector('.cursor-ring');

document.addEventListener('mousemove', function(e) {
    cursorDot.style.left = e.clientX + 'px';
    cursorDot.style.top = e.clientY + 'px';
    cursorRing.style.left = e.clientX + 'px';
    cursorRing.style.top = e.clientY + 'px';
});

// এলিমেন্ট ডিটেক্ট করে কার্সর পরিবর্তন
document.querySelectorAll('a, button, .btn-primary, .btn-secondary, .btn-preview, .btn-code-view, .nav-cta, .work-card, .project-card, .lang-btn').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorDot.classList.add('active');
        cursorRing.classList.add('active');
    });
    el.addEventListener('mouseleave', () => {
        cursorDot.classList.remove('active');
        cursorRing.classList.remove('active');
    });
});

// টেক্সট এলিমেন্টের জন্য
document.querySelectorAll('p, h1, h2, h3, h4, span, .hero p, .about p, .section-title').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursorDot.classList.add('text-hover');
        cursorRing.classList.add('text-hover');
    });
    el.addEventListener('mouseleave', () => {
        cursorDot.classList.remove('text-hover');
        cursorRing.classList.remove('text-hover');
    });
});

// ============================================
// পার্টিকেল সিস্টেম - ইম্প্রুভড
// ============================================
const canvas = document.getElementById('particlesCanvas');
const ctx = canvas.getContext('2d');
let particles = [];
let mouseX = -1000;
let mouseY = -1000;
let isMouseOnContent = false;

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
        this.size = Math.random() * 2.5 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.speedY = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random() * 0.4 + 0.15;
        this.originalSize = this.size;
    }
    
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        // মাউসের দিকে আকর্ষণ (যখন কন্টেন্টের উপরে না)
        if (!isMouseOnContent) {
            const dx = mouseX - this.x;
            const dy = mouseY - this.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 250) {
                const force = (250 - distance) / 1500;
                this.x += dx * force;
                this.y += dy * force;
                this.size = this.originalSize * 1.5;
            } else {
                this.size += (this.originalSize - this.size) * 0.05;
            }
        } else {
            this.size += (this.originalSize - this.size) * 0.05;
        }
        
        // বাউন্ডারি
        if (this.x < -50) this.x = canvas.width + 50;
        if (this.x > canvas.width + 50) this.x = -50;
        if (this.y < -50) this.y = canvas.height + 50;
        if (this.y > canvas.height + 50) this.y = -50;
    }
    
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(184, 169, 201, ${this.opacity})`;
        ctx.fill();
    }
}

// পার্টিকেল তৈরি
for (let i = 0; i < 120; i++) {
    particles.push(new Particle());
}

// কানেকশন লাইন
function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 180) {
                const opacity = 0.08 * (1 - distance / 180);
                ctx.beginPath();
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.strokeStyle = `rgba(184, 169, 201, ${opacity})`;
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
    
    // চেক করি মাউস কন্টেন্টের উপরে কিনা
    const elements = document.querySelectorAll('a, button, p, h1, h2, h3, h4, span, .hero, .about, .work-card, .project-card, .contact-item, .section-title');
    let onContent = false;
    elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (e.clientX >= rect.left && e.clientX <= rect.right &&
            e.clientY >= rect.top && e.clientY <= rect.bottom) {
            onContent = true;
        }
    });
    isMouseOnContent = onContent;
});

// ============================================
// স্ক্রল অ্যানিমেশন
// ============================================
const revealElements = document.querySelectorAll('.work-card, .about-wrap, .contact-wrap, .section-title, .section-sub');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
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