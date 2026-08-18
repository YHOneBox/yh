document.addEventListener('DOMContentLoaded', () => {
    const updateNotice = document.getElementById('update-notice');
    const updateNoticeClose = document.getElementById('update-notice-close');
    const themeToggle = document.getElementById('theme-toggle');
    const langToggle = document.getElementById('lang-toggle');
    const NOTICE_KEY = 'updateNoticeDismissed';
    const HTML_I18N = new Set(['name', 'exp1', 'exp2', 'exp3', 'edu1', 'edu2']);

    const I18N = {
        zh: {
            notice: '本網站持續更新中，內容尚未完成',
            closeNotice: '關閉公告',
            theme: '切換深色或淺色主題',
            themeToLight: '淺色',
            themeToDark: '深色',
            name: '張翊禾<br>Yi-Ho Chang',
            role: 'AI 工程師 · CTO Advisor',
            aboutTitle: '個人簡介',
            aboutBody: 'Oregon State University CS 碩士生，專注 Machine Learning、LLM 與 Computer Vision。現為 E-Ranyx Co., LTD. CTO Advisor，負責把 AI 做到公司平台裡，並帶領團隊從研究走到上線。',
            expTitle: '經歷',
            exp1: 'CTO Advisor · E-Ranyx<br>2025/8 – 至今 · ML / CV 平台整合',
            exp2: 'AI Engineer Intern · DHT Solution<br>2024/9 – 2025/7 · LLM、Machine Learning',
            exp3: 'AI Engineer Intern · Claireye Intelligence<br>2024/7 – 2024/8 · CNN、YOLO 即時視覺',
            eduTitle: '學歷',
            edu1: 'Oregon State University · MEng CS<br>2025/9 – 2026/12 · Machine Learning',
            edu2: '國立臺中教育大學 · BS<br>2021/9 – 2025/6 · 資訊工程 &amp; 數位內容科技 雙主修、AI 輔系',
            skillsTitle: '專長',
            certTitle: '證照',
            linksTitle: '連結',
            hint: '點擊行星看 AI / 網頁專案 · 點擊衛星看單一專案',
            canvas: '太陽系專案導覽',
            projectsOf: '{cat} 專案',
            clickProject: '點擊查看專案',
            clickCategory: '點擊查看分類',
            intro: '專案介紹',
            features: '主要功能',
            start: '開始時間',
            end: '結束時間',
            duration: '總時長',
            tech: '使用技術',
            links: '相關連結',
            github: 'GitHub 程式碼',
            demo: '線上展示',
            back: '← 返回',
            catAI: 'AI',
            catWeb: '網頁',
            present: '至今',
            ongoing: '進行中'
        },
        en: {
            notice: 'This site is still being updated — content is a work in progress.',
            closeNotice: 'Dismiss notice',
            theme: 'Switch between dark and light theme',
            themeToLight: 'Light',
            themeToDark: 'Dark',
            name: 'Yi-Ho Chang<br>張翊禾',
            role: 'AI Engineer · CTO Advisor',
            aboutTitle: 'About',
            aboutBody: 'CS master’s student at Oregon State University, focused on machine learning, LLMs, and computer vision. CTO Advisor at E-Ranyx Co., LTD., bringing AI into the company platform and taking research to production.',
            expTitle: 'Experience',
            exp1: 'CTO Advisor · E-Ranyx<br>Aug 2025 – Present · ML / CV platform integration',
            exp2: 'AI Engineer Intern · DHT Solution<br>Sep 2024 – Jul 2025 · LLMs, machine learning',
            exp3: 'AI Engineer Intern · Claireye Intelligence<br>Jul 2024 – Aug 2024 · CNN, YOLO realtime vision',
            eduTitle: 'Education',
            edu1: 'Oregon State University · MEng CS<br>Sep 2025 – Dec 2026 · Machine learning',
            edu2: 'National Taichung University of Education · BS<br>Sep 2021 – Jun 2025 · Dual major in Computer Science &amp; Digital Content Technology, AI minor',
            skillsTitle: 'Skills',
            certTitle: 'Certificates',
            linksTitle: 'Links',
            hint: 'Click a planet for AI / Web projects · Click a moon for a single project',
            canvas: 'Solar system project navigator',
            projectsOf: '{cat} projects',
            clickProject: 'Click to view project',
            clickCategory: 'Click to view category',
            intro: 'Overview',
            features: 'Highlights',
            start: 'Started',
            end: 'Ended',
            duration: 'Duration',
            tech: 'Tech stack',
            links: 'Links',
            github: 'GitHub repo',
            demo: 'Live demo',
            back: '← Back',
            catAI: 'AI',
            catWeb: 'Web',
            present: 'Present',
            ongoing: 'Ongoing'
        }
    };

    const projectData = {
        AI: {
            projects: [
                {
                    title: { zh: 'Interactive AI Avatar', en: 'Interactive AI Avatar' },
                    description: {
                        zh: '即時、低延遲的超寫實 AI 虛擬人互動系統。',
                        en: 'Realtime, low-latency interaction with a hyperrealistic AI avatar.'
                    },
                    tech: ['LLM', 'Multimodal AI', 'Realtime APIs'],
                    details: {
                        overview: {
                            zh: '打造多模態 AI 系統，讓超寫實虛擬人能即時與人互動。',
                            en: 'Architecting multimodal AI systems for realtime human interaction with hyperrealistic avatars.'
                        },
                        introduction: {
                            zh: '負責端到端架構：UI、多個複雜 API 整合，以及大規模低延遲調校。',
                            en: 'End-to-end architecture: UI, multiple complex API integrations, and large-scale latency tuning.'
                        },
                        timeline: { startDate: '2026/6', endDate: 'ongoing', duration: 'ongoing' },
                        features: [
                            { zh: '即時語音／影像互動', en: 'Realtime voice and video interaction' },
                            { zh: '多模態模型串接', en: 'Multimodal model orchestration' },
                            { zh: '低延遲架構', en: 'Low-latency architecture' },
                            { zh: '端到端產品流程', en: 'End-to-end product pipeline' }
                        ],
                        media: { images: [], videos: [] },
                        github: '',
                        demo: ''
                    }
                },
                {
                    title: { zh: 'Custom LINE Ecosystem', en: 'Custom LINE Ecosystem' },
                    description: {
                        zh: '以 LINE 為核心的可擴充營運平台，串接 AI 與公司流程。',
                        en: 'An extensible LINE-centered operations platform that connects AI to company workflows.'
                    },
                    tech: ['LINE Messaging API', 'Platform architecture', 'AI integration'],
                    details: {
                        overview: {
                            zh: '設計可在規模上支撐新創核心營運的 LINE 生態系。',
                            en: 'A LINE ecosystem that supports core startup operations at scale.'
                        },
                        introduction: {
                            zh: '設計可擴充的訊息與工作流平台，讓 AI 能力長在使用者已經在用的通訊層上。',
                            en: 'Extensible messaging and workflow platform, so AI lives where people already communicate.'
                        },
                        timeline: { startDate: '2026/5', endDate: 'ongoing', duration: 'ongoing' },
                        features: [
                            { zh: 'LINE 生態整合', en: 'LINE ecosystem integration' },
                            { zh: '可擴充平台架構', en: 'Extensible platform architecture' },
                            { zh: 'AI 服務接入', en: 'AI service integration' },
                            { zh: '營運流程自動化', en: 'Operations automation' }
                        ],
                        media: { images: [], videos: [] },
                        github: '',
                        demo: ''
                    }
                },
                {
                    title: { zh: '字跡智慧矯正系統', en: 'Intelligent Handwriting Correction' },
                    description: {
                        zh: '即時分析學生字跡並提供智能矯正建議，同時保留個人書寫風格。',
                        en: 'Realtime handwriting analysis and correction that preserves each student’s writing style.'
                    },
                    tech: ['Python', 'TensorFlow', 'CNN', 'cGAN', 'Pix2Pix'],
                    details: {
                        overview: {
                            zh: '透過 CNN 及 Pix2Pix，以不同書寫風格的標準中文字體為基礎學習，實現字跡即時評估與矯正。',
                            en: 'CNN and Pix2Pix trained on standard Chinese glyphs across writing styles for realtime evaluation and correction.'
                        },
                        introduction: {
                            zh: '用深度學習幫助學生在保持個人風格的同時提升字跡美觀度。',
                            en: 'Deep learning that improves handwriting while keeping a student’s personal style.'
                        },
                        timeline: { startDate: '2024/2', endDate: '2024/12', duration: { zh: '11個月', en: '11 months' } },
                        features: [
                            { zh: '分辨字體', en: 'Glyph recognition' },
                            { zh: '即時評估', en: 'Realtime evaluation' },
                            { zh: '字跡矯正', en: 'Stroke correction' },
                            { zh: '保留原書寫風格', en: 'Preserves original writing style' }
                        ],
                        media: { images: [], videos: [{ src: 'https://www.youtube-nocookie.com/embed/Q9f0xyXfUW4?si=_8QVoTD3kqgkoefL' }] },
                        github: '',
                        demo: ''
                    }
                },
                {
                    title: { zh: 'AI 生圖工具', en: 'AI Image Generation Tool' },
                    description: {
                        zh: '使用 Stable Diffusion 生成高品質圖片，提升設計迭代速度。',
                        en: 'Stable Diffusion image generation to speed up design iteration.'
                    },
                    tech: ['Python', 'PyTorch', 'Stable Diffusion', 'Hugging Face'],
                    details: {
                        overview: {
                            zh: '基於 Stable Diffusion 的生圖工具，提供多種風格與即時預覽。',
                            en: 'A Stable Diffusion tool with multiple styles and live preview.'
                        },
                        introduction: {
                            zh: '為加速美術探索，讓非 ML 使用者也能快速產出可用素材。',
                            en: 'Built so non-ML users can quickly produce usable art during exploration.'
                        },
                        timeline: { startDate: '2024/12', endDate: '2024/12', duration: { zh: '14天', en: '14 days' } },
                        features: [
                            { zh: '高品質圖片生成', en: 'High-quality image generation' },
                            { zh: '多種風格', en: 'Multiple styles' },
                            { zh: '即時預覽', en: 'Live preview' },
                            { zh: '簡易操作介面', en: 'Simple interface' }
                        ],
                        media: { images: [], videos: [{ src: 'https://www.youtube-nocookie.com/embed/A0r_gUpiiYs?si=Fu1xqa2CnK0OL3zr' }] },
                        github: 'https://github.com/YHOneBox/AI-Application-project',
                        demo: ''
                    }
                }
            ]
        },
        網頁: {
            projects: [
                {
                    title: { zh: '星際穿梭效果網站', en: 'Galaxy Travel Website' },
                    description: {
                        zh: '以 HTML / CSS / JavaScript 實作沉浸式星際穿梭體驗。',
                        en: 'An immersive galaxy-travel experience built with HTML, CSS, and JavaScript.'
                    },
                    tech: ['JavaScript', 'HTML', 'CSS'],
                    details: {
                        overview: {
                            zh: '前端高效能渲染的星際穿梭視覺，強調互動與沉浸感。',
                            en: 'High-performance front-end rendering focused on interaction and immersion.'
                        },
                        introduction: {
                            zh: '負責前端效果與效能，做出流暢的穿梭感。',
                            en: 'Owned the visual effects and performance work for a smooth fly-through.'
                        },
                        timeline: { startDate: '2025/6', endDate: '2025/6', duration: { zh: '2天', en: '2 days' } },
                        features: [
                            { zh: '星際穿梭效果', en: 'Galaxy travel effect' },
                            { zh: '互動體驗', en: 'Interactive experience' },
                            { zh: '響應式設計', en: 'Responsive layout' },
                            { zh: '高效能渲染', en: 'High-performance rendering' }
                        ],
                        media: { images: [], videos: [{ src: 'https://www.youtube-nocookie.com/embed/XzElYfpT45s?si=6BKaTkbZ94MTN3fq' }] },
                        github: 'https://github.com/ETnYH/Galaxy_experience',
                        demo: 'https://etnyh.github.io/Galaxy_experience/'
                    }
                },
                {
                    title: { zh: '心血管疾病預測網站', en: 'Cardiovascular Risk Prediction' },
                    description: {
                        zh: '含註冊、登入與資料管理的心血管風險預測 Web 應用。',
                        en: 'A cardiovascular risk prediction web app with registration, login, and data management.'
                    },
                    tech: ['JavaScript', 'HTML', 'CSS', 'PHP', 'MySQL'],
                    details: {
                        overview: {
                            zh: '完整前後端：帳號系統、資料庫，以及心血管風險預測結果展示。',
                            en: 'Full stack: accounts, database, and cardiovascular risk results.'
                        },
                        introduction: {
                            zh: '負責前後端功能與資料處理。',
                            en: 'Owned front-end, back-end, and data handling.'
                        },
                        timeline: { startDate: '2023/5', endDate: '2023/6', duration: { zh: '1個月', en: '1 month' } },
                        features: [
                            { zh: '用戶註冊', en: 'User registration' },
                            { zh: '登入系統', en: 'Login system' },
                            { zh: '資料庫管理', en: 'Database management' },
                            { zh: '風險預測', en: 'Risk prediction' }
                        ],
                        media: { images: [], videos: [{ src: 'https://www.youtube-nocookie.com/embed/UtwxLswCfac?si=X2DzOmtlsSbGSCam' }] },
                        github: 'https://github.com/YHOneBox/WebProgram_Final',
                        demo: 'https://adtfinalterm.000webhostapp.com/'
                    }
                }
            ]
        }
    };

    const canvas = document.getElementById('starfield');
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let mouseX = 0;
    let mouseY = 0;
    let hoveredBody = null;
    let selectedPlanet = null;
    let openDetail = null;
    const stars = [];
    const nebulae = [];
    const bodies = [];
    let lang = document.documentElement.getAttribute('data-lang') === 'en' ? 'en' : 'zh';
    let theme = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';

    function t(key, vars) {
        let value = I18N[lang][key] || I18N.en[key] || key;
        if (vars) {
            Object.keys(vars).forEach((name) => {
                value = value.replace(`{${name}}`, vars[name]);
            });
        }
        return value;
    }

    function loc(value) {
        if (value && typeof value === 'object' && ('zh' in value || 'en' in value)) {
            return value[lang] || value.en || value.zh;
        }
        if (value === 'ongoing') return t('ongoing');
        if (value === 'present') return t('present');
        return value;
    }

    function categoryLabel(type) {
        return type === 'AI' ? t('catAI') : t('catWeb');
    }

    function applyI18n() {
        document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';
        document.documentElement.setAttribute('data-lang', lang);
        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            const text = t(key);
            if (HTML_I18N.has(key) || text.includes('<')) el.innerHTML = text;
            else el.textContent = text;
        });
        document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
            el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
        });
        if (langToggle) langToggle.textContent = lang === 'zh' ? 'EN' : '中文';
        if (themeToggle) {
            themeToggle.textContent = theme === 'light' ? t('themeToDark') : t('themeToLight');
            themeToggle.setAttribute('aria-pressed', theme === 'light' ? 'true' : 'false');
            themeToggle.setAttribute('aria-label', t('theme'));
        }
        const meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.setAttribute('content', theme === 'light' ? '#e7f3fa' : '#030712');
    }

    function setLang(next) {
        lang = next === 'en' ? 'en' : 'zh';
        localStorage.setItem('lang', lang);
        applyI18n();
        if (selectedPlanet) createProjectPanel();
        if (openDetail) createProjectDetailPanel(openDetail.category, openDetail.index);
    }

    function setTheme(next) {
        theme = next === 'light' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        applyI18n();
    }

    function hash(n) {
        const x = Math.sin(n) * 43758.5453123;
        return x - Math.floor(x);
    }

    function valueNoise(x, y, seed) {
        const xi = Math.floor(x);
        const yi = Math.floor(y);
        const xf = x - xi;
        const yf = y - yi;
        const u = xf * xf * (3 - 2 * xf);
        const v = yf * yf * (3 - 2 * yf);
        const n00 = hash(xi * 19.19 + yi * 73.21 + seed);
        const n10 = hash((xi + 1) * 19.19 + yi * 73.21 + seed);
        const n01 = hash(xi * 19.19 + (yi + 1) * 73.21 + seed);
        const n11 = hash((xi + 1) * 19.19 + (yi + 1) * 73.21 + seed);
        return n00 * (1 - u) * (1 - v) + n10 * u * (1 - v) + n01 * (1 - u) * v + n11 * u * v;
    }

    function fbm(x, y, seed, octaves = 5) {
        let v = 0;
        let a = 0.5;
        let f = 1;
        for (let i = 0; i < octaves; i += 1) {
            v += a * valueNoise(x * f, y * f, seed + i * 17);
            f *= 2.02;
            a *= 0.5;
        }
        return v;
    }

    function attachPixels(tex, img) {
        tex._data = img.data;
        tex._size = tex.width;
        return tex;
    }

    function makeTexture(kind, size, seed) {
        const tex = document.createElement('canvas');
        tex.width = size;
        tex.height = size;
        const tctx = tex.getContext('2d');
        const img = tctx.createImageData(size, size);
        const d = img.data;
        for (let y = 0; y < size; y += 1) {
            for (let x = 0; x < size; x += 1) {
                const u = x / size;
                const v = y / size;
                const lat = (0.5 - v) * Math.PI;
                const n = fbm(x * 0.045 + seed, y * 0.045, seed);
                let r;
                let g;
                let b;
                if (kind === 'sun') {
                    const gran = fbm(x * 0.22, y * 0.22, seed + 9, 4);
                    const spot = fbm(x * 0.07, y * 0.07, seed + 21, 3);
                    const t = 0.55 + gran * 0.45;
                    r = 255;
                    g = 150 + t * 85;
                    b = 40 + gran * 50;
                    if (spot < 0.28) {
                        const cool = (0.28 - spot) / 0.28;
                        r = 120 + (1 - cool) * 80;
                        g = 70 + (1 - cool) * 50;
                        b = 30;
                    }
                } else if (kind === 'terra') {
                    const landMask = fbm(x * 0.03 + seed, y * 0.05, seed, 6);
                    const elev = fbm(x * 0.08, y * 0.08, seed + 8, 4);
                    const ice = Math.abs(lat) > 1.15 || (Math.abs(lat) > 0.95 && elev > 0.55);
                    const land = landMask > 0.5;
                    if (ice) {
                        r = 220 + elev * 30;
                        g = 235 + elev * 15;
                        b = 245;
                    } else if (!land) {
                        const deep = 0.35 + elev * 0.4;
                        r = 8 + deep * 18;
                        g = 40 + deep * 50;
                        b = 90 + deep * 90;
                    } else if (Math.abs(lat) < 0.35 && elev < 0.48) {
                        r = 194 + elev * 40;
                        g = 168 + elev * 30;
                        b = 92;
                    } else if (Math.abs(lat) > 0.85) {
                        r = 160 + elev * 40;
                        g = 170 + elev * 30;
                        b = 150;
                    } else {
                        r = 36 + elev * 70;
                        g = 90 + elev * 70;
                        b = 42 + elev * 30;
                    }
                    if (land && elev > 0.72 && !ice) {
                        r = 120 + elev * 40;
                        g = 110 + elev * 20;
                        b = 90;
                    }
                } else if (kind === 'gas') {
                    const band = Math.sin(v * Math.PI * 14 + n * 6) * 0.5 + 0.5;
                    const swirl = fbm(x * 0.06, y * 0.12, seed + 4, 4);
                    const mix = band * 0.65 + swirl * 0.35;
                    r = 168 + mix * 70;
                    g = 112 + mix * 48;
                    b = 62 + swirl * 28;
                    const dx = (u - 0.62) / 0.09;
                    const dy = (v - 0.58) / 0.055;
                    const spot = Math.exp(-(dx * dx + dy * dy));
                    r = r * (1 - spot) + (186 + swirl * 20) * spot;
                    g = g * (1 - spot) + (72 + swirl * 16) * spot;
                    b = b * (1 - spot) + 48 * spot;
                } else if (kind === 'ice') {
                    const crack = Math.abs(fbm(x * 0.09, y * 0.09, seed + 5, 4) - 0.5);
                    r = 150 + n * 80;
                    g = 200 + n * 40;
                    b = 230 + n * 25;
                    if (crack < 0.04) {
                        r *= 0.55;
                        g *= 0.7;
                        b *= 0.85;
                    }
                } else {
                    const crater = craterField(x, y, size, seed);
                    r = 110 + n * 70 + crater * 40;
                    g = 88 + n * 45 + crater * 28;
                    b = 70 + n * 30 + crater * 16;
                }
                const i = (y * size + x) * 4;
                d[i] = Math.max(0, Math.min(255, r));
                d[i + 1] = Math.max(0, Math.min(255, g));
                d[i + 2] = Math.max(0, Math.min(255, b));
                d[i + 3] = 255;
            }
        }
        tctx.putImageData(img, 0, 0);
        return attachPixels(tex, img);
    }

    function craterField(x, y, size, seed) {
        let s = 0;
        for (let i = 0; i < 9; i += 1) {
            const cx = hash(seed + i * 13.7) * size;
            const cy = hash(seed + i * 13.7 + 4) * size;
            const cr = 5 + hash(seed + i * 13.7 + 8) * size * 0.08;
            const dx = x - cx;
            const dy = y - cy;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < cr) {
                const rim = Math.abs(dist - cr * 0.82);
                if (rim < 1.4) s += 0.35;
                else s -= (1 - dist / cr) * 0.45;
            }
        }
        return s;
    }

    function makeCloudTexture(size, seed) {
        const tex = document.createElement('canvas');
        tex.width = size;
        tex.height = size;
        const tctx = tex.getContext('2d');
        const img = tctx.createImageData(size, size);
        const d = img.data;
        for (let y = 0; y < size; y += 1) {
            for (let x = 0; x < size; x += 1) {
                const n = fbm(x * 0.05 + seed, y * 0.04, seed, 5);
                const streak = fbm(x * 0.02, y * 0.09, seed + 11, 3);
                const c = Math.max(0, n * 0.7 + streak * 0.3 - 0.48) * 2.4;
                const i = (y * size + x) * 4;
                d[i] = 245;
                d[i + 1] = 248;
                d[i + 2] = 255;
                d[i + 3] = Math.max(0, Math.min(255, c * 220));
            }
        }
        tctx.putImageData(img, 0, 0);
        return attachPixels(tex, img);
    }

    function sampleTex(tex, u, v) {
        const s = tex._size;
        const data = tex._data;
        let x = ((u % 1) + 1) % 1 * (s - 1);
        let y = Math.max(0, Math.min(s - 1, v * (s - 1)));
        const x0 = x | 0;
        const y0 = y | 0;
        const i = (y0 * s + x0) * 4;
        return [data[i], data[i + 1], data[i + 2], data[i + 3]];
    }

    function resize() {
        width = canvas.width = canvas.offsetWidth;
        height = canvas.height = canvas.offsetHeight;
        ctx.imageSmoothingEnabled = true;
        initStars();
        initBodies();
    }

    function initStars() {
        stars.length = 0;
        nebulae.length = 0;
        const count = width < 600 ? 280 : 640;
        for (let i = 0; i < count; i += 1) {
            const layer = Math.random();
            const temp = Math.random();
            stars.push({
                x: Math.random() * width,
                y: Math.random() * height,
                r: layer > 0.92 ? 1.7 + Math.random() * 1.5 : layer > 0.7 ? 1.05 : 0.35 + Math.random() * 0.55,
                a: layer > 0.92 ? 0.92 : 0.18 + Math.random() * 0.55,
                tw: Math.random() * Math.PI * 2,
                flare: layer > 0.975,
                rgb: temp > 0.82 ? '180,210,255' : temp < 0.12 ? '255,210,170' : '240,245,255'
            });
        }
        nebulae.push(
            { x: width * 0.22, y: height * 0.28, r: Math.max(width, height) * 0.28, c: '70,50,120', a: 0.14 },
            { x: width * 0.72, y: height * 0.62, r: Math.max(width, height) * 0.32, c: '30,60,110', a: 0.12 },
            { x: width * 0.5, y: height * 0.18, r: Math.max(width, height) * 0.2, c: '90,40,70', a: 0.08 }
        );
    }

    function orbitSize() {
        return {
            cx: width * 0.5,
            cy: height * 0.52,
            rx: width * 0.46,
            ry: height * 0.40
        };
    }

    function initBodies() {
        bodies.length = 0;
        const scale = Math.min(width, height);
        const sunR = Math.max(52, scale * 0.14);
        bodies.push({
            id: 'sun', kind: 'sun', label: 'YH', r: sunR, orbit: 0, speed: 0, spin: 0.00012,
            tex: makeTexture('sun', 256, 1), angle: 0, x: 0, y: 0, tilt: 0.12, res: 144
        });
        bodies.push({
            id: 'ai', kind: 'gas', type: 'AI', label: 'AI', r: Math.max(36, scale * 0.10),
            orbit: 0.58, speed: 0.00022, spin: 0.0009, rings: true,
            tex: makeTexture('gas', 256, 33), angle: 0.6, x: 0, y: 0, tilt: 0.08, res: 112
        });
        bodies.push({
            id: 'web', kind: 'terra', type: '網頁', label: 'Web', r: Math.max(28, scale * 0.078),
            orbit: 0.92, speed: 0.00014, spin: 0.00045,
            tex: makeTexture('terra', 256, 22), clouds: makeCloudTexture(256, 41),
            angle: 2.4, x: 0, y: 0, tilt: 0.41, res: 112
        });

        const aiMoons = [
            { label: 'Avatar', type: 'AI', projectIndex: 0, kind: 'ice', dist: 2.05, speed: 0.0017, seed: 51 },
            { label: 'LINE', type: 'AI', projectIndex: 1, kind: 'rock', dist: 2.45, speed: 0.0013, seed: 62 },
            { label: 'Write', type: 'AI', projectIndex: 2, kind: 'terra', dist: 2.9, speed: 0.001, seed: 73 },
            { label: 'Image', type: 'AI', projectIndex: 3, kind: 'rock', dist: 3.35, speed: 0.0008, seed: 84 }
        ];
        aiMoons.forEach((moon, i) => {
            bodies.push({
                ...moon,
                id: `ai-moon-${i}`,
                parent: 'ai',
                r: Math.max(8, scale * 0.02),
                tex: makeTexture(moon.kind, 96, moon.seed),
                angle: i * 1.4,
                x: 0,
                y: 0,
                spin: 0.0008,
                tilt: 0.1,
                res: 48
            });
        });

        const webMoons = [
            { label: 'Galaxy', type: '網頁', projectIndex: 0, kind: 'ice', dist: 2.15, speed: 0.0015, seed: 91 },
            { label: 'Health', type: '網頁', projectIndex: 1, kind: 'rock', dist: 2.7, speed: 0.0011, seed: 92 }
        ];
        webMoons.forEach((moon, i) => {
            bodies.push({
                ...moon,
                id: `web-moon-${i}`,
                parent: 'web',
                r: Math.max(8, scale * 0.018),
                tex: makeTexture(moon.kind, 96, moon.seed),
                angle: i * 2.1,
                x: 0,
                y: 0,
                spin: 0.0007,
                tilt: 0.2,
                res: 48
            });
        });
    }

    function layout() {
        const { cx, cy, rx, ry } = orbitSize();
        const sun = bodies[0];
        sun.x = cx;
        sun.y = cy;
        bodies.forEach((body) => {
            if (body.kind === 'sun') return;
            body.angle += body.speed;
            if (body.parent) {
                const parent = bodies.find((b) => b.id === body.parent);
                const dist = parent.r * body.dist;
                body.x = parent.x + Math.cos(body.angle) * dist;
                body.y = parent.y + Math.sin(body.angle) * dist * 0.48;
                return;
            }
            body.x = cx + Math.cos(body.angle) * rx * body.orbit;
            body.y = cy + Math.sin(body.angle) * ry * body.orbit;
        });
    }

    function drawOrbit(cx, cy, rx, ry) {
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(186, 198, 230, 0.16)';
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 14]);
        ctx.stroke();
        ctx.setLineDash([]);
    }

    function drawSpace(now) {
        ctx.fillStyle = '#02040a';
        ctx.fillRect(0, 0, width, height);

        nebulae.forEach((cloud) => {
            const g = ctx.createRadialGradient(cloud.x, cloud.y, 0, cloud.x, cloud.y, cloud.r);
            g.addColorStop(0, `rgba(${cloud.c},${cloud.a})`);
            g.addColorStop(1, 'rgba(2,4,10,0)');
            ctx.fillStyle = g;
            ctx.fillRect(cloud.x - cloud.r, cloud.y - cloud.r, cloud.r * 2, cloud.r * 2);
        });

        const milky = ctx.createLinearGradient(0, height * 0.12, width, height * 0.92);
        milky.addColorStop(0, 'rgba(40, 50, 90, 0)');
        milky.addColorStop(0.42, 'rgba(120, 100, 160, 0.13)');
        milky.addColorStop(0.58, 'rgba(40, 70, 120, 0.1)');
        milky.addColorStop(1, 'rgba(20, 30, 70, 0)');
        ctx.fillStyle = milky;
        ctx.fillRect(0, 0, width, height);

        const glow = ctx.createRadialGradient(width * 0.5, height * 0.52, 12, width * 0.5, height * 0.52, Math.max(width, height) * 0.48);
        glow.addColorStop(0, 'rgba(255, 190, 90, 0.1)');
        glow.addColorStop(0.25, 'rgba(255, 140, 40, 0.04)');
        glow.addColorStop(1, 'rgba(2, 4, 10, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);

        stars.forEach((star) => {
            const tw = star.a * (0.55 + Math.sin(now * 0.002 + star.tw) * 0.45);
            ctx.fillStyle = `rgba(${star.rgb}, ${tw})`;
            ctx.beginPath();
            ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
            ctx.fill();
            if (star.flare) {
                ctx.strokeStyle = `rgba(${star.rgb}, ${tw * 0.45})`;
                ctx.lineWidth = 0.6;
                ctx.beginPath();
                ctx.moveTo(star.x - 5, star.y);
                ctx.lineTo(star.x + 5, star.y);
                ctx.moveTo(star.x, star.y - 5);
                ctx.lineTo(star.x, star.y + 5);
                ctx.stroke();
            }
        });
    }

    function ensureSphereBuf(body, res) {
        if (!body.buf || body.buf.width !== res) {
            body.buf = document.createElement('canvas');
            body.buf.width = body.buf.height = res;
            body.bctx = body.buf.getContext('2d');
            body.img = body.bctx.createImageData(res, res);
        }
        return body;
    }

    function renderSphere(body, sun, now) {
        const res = body.res || 96;
        ensureSphereBuf(body, res);
        const data = body.img.data;
        const spin = (now * body.spin) % 1;
        const cloudSpin = (now * (body.spin * 1.35 + 0.00012)) % 1;
        const tilt = body.tilt || 0;
        const cosT = Math.cos(tilt);
        const sinT = Math.sin(tilt);
        let lx = sun.x - body.x;
        let ly = sun.y - body.y;
        let lz = body.kind === 'sun' ? 0.2 : 0.32;
        const llen = Math.hypot(lx, ly, lz) || 1;
        lx /= llen;
        ly /= llen;
        lz /= llen;
        const isSun = body.kind === 'sun';
        const isTerra = body.kind === 'terra' && body.clouds;

        for (let py = 0; py < res; py += 1) {
            for (let px = 0; px < res; px += 1) {
                const nx = (px + 0.5) / res * 2 - 1;
                const ny = (py + 0.5) / res * 2 - 1;
                const r2 = nx * nx + ny * ny;
                const i = (py * res + px) * 4;
                if (r2 > 1) {
                    data[i + 3] = 0;
                    continue;
                }
                const nz = Math.sqrt(1 - r2);
                const ty = ny * cosT - nz * sinT;
                const tz = ny * sinT + nz * cosT;
                const lon = Math.atan2(nx, tz) + spin * Math.PI * 2;
                const lat = Math.asin(Math.max(-1, Math.min(1, ty)));
                const u = ((lon / (Math.PI * 2)) + 1) % 1;
                const v = 0.5 + lat / Math.PI;
                const col = sampleTex(body.tex, u, v);
                let r = col[0];
                let g = col[1];
                let b = col[2];

                if (isSun) {
                    const limb = 0.38 + nz * 0.72;
                    r *= limb;
                    g *= limb * 0.98;
                    b *= limb * 0.85;
                    const glow = Math.pow(nz, 3) * 40;
                    r = Math.min(255, r + glow);
                    g = Math.min(255, g + glow * 0.6);
                } else {
                    const ndotl = nx * lx + ny * ly + nz * lz;
                    const day = Math.max(0, ndotl);
                    const ambient = 0.035;
                    const wrap = Math.max(0, ndotl + 0.08);
                    const light = ambient + Math.pow(wrap, 1.15) * 0.95;
                    r *= light;
                    g *= light;
                    b *= light;

                    if (isTerra) {
                        const cloud = sampleTex(body.clouds, u + cloudSpin, v);
                        const ca = cloud[3] / 255;
                        if (ca > 0.05) {
                            const shade = ambient + day * 1.05;
                            r = r * (1 - ca) + 236 * ca * shade;
                            g = g * (1 - ca) + 242 * ca * shade;
                            b = b * (1 - ca) + 255 * ca * shade;
                        }
                        if (col[2] > col[1] && col[2] > col[0] && day > 0.35) {
                            const hx = lx - 2 * ndotl * nx;
                            const hy = ly - 2 * ndotl * ny;
                            const hz = lz - 2 * ndotl * nz;
                            const spec = Math.pow(Math.max(0, hx * 0 + hy * 0 + hz * 1), 28) * 90;
                            r += spec;
                            g += spec;
                            b += spec * 0.9;
                        }
                        if (day < 0.04 && col[1] > 70 && hash(u * 180 + v * 210 + 3) > 0.985) {
                            r += 90;
                            g += 75;
                            b += 40;
                        }
                    }

                    const fres = Math.pow(1 - nz, 2.35);
                    const atm = body.kind === 'ice'
                        ? [150, 200, 255]
                        : body.kind === 'terra'
                            ? [90, 160, 255]
                            : [255, 186, 120];
                    const atmAmt = fres * (0.18 + day * 0.55);
                    r += atm[0] * atmAmt;
                    g += atm[1] * atmAmt;
                    b += atm[2] * atmAmt;
                }

                data[i] = Math.max(0, Math.min(255, r));
                data[i + 1] = Math.max(0, Math.min(255, g));
                data[i + 2] = Math.max(0, Math.min(255, b));
                data[i + 3] = 255;
            }
        }
        body.bctx.putImageData(body.img, 0, 0);
        return body.buf;
    }

    function drawRings(body, rad, phase, sun) {
        ctx.save();
        ctx.translate(body.x, body.y);
        ctx.rotate(-0.42);
        ctx.scale(1, 0.3);
        const start = phase === 'back' ? Math.PI : 0;
        const end = phase === 'back' ? Math.PI * 2 : Math.PI;
        const alpha = phase === 'back' ? 0.28 : 0.62;
        const bands = [
            { s: 1.38, w: rad * 0.07, c: `rgba(196,168,120,${alpha * 0.7})` },
            { s: 1.55, w: rad * 0.12, c: `rgba(220,190,145,${alpha})` },
            { s: 1.82, w: rad * 0.16, c: `rgba(186,154,108,${alpha * 0.85})` },
            { s: 2.08, w: rad * 0.06, c: `rgba(160,138,108,${alpha * 0.55})` }
        ];
        bands.forEach((band) => {
            ctx.beginPath();
            ctx.ellipse(0, 0, rad * band.s, rad * band.s, 0, start, end);
            ctx.strokeStyle = band.c;
            ctx.lineWidth = band.w;
            ctx.stroke();
        });

        if (phase === 'back') {
            const lx = sun.x - body.x;
            const ly = sun.y - body.y;
            const len = Math.hypot(lx, ly) || 1;
            ctx.fillStyle = 'rgba(0,0,0,0.32)';
            ctx.beginPath();
            ctx.ellipse((-lx / len) * rad * 0.55, (-ly / len) * rad * 0.12, rad * 1.05, rad * 0.5, 0, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
    }

    function drawSunCorona(body, rad, now) {
        const outer = ctx.createRadialGradient(body.x, body.y, rad * 0.7, body.x, body.y, rad * 3.2);
        outer.addColorStop(0, 'rgba(255, 210, 110, 0.38)');
        outer.addColorStop(0.35, 'rgba(255, 140, 40, 0.12)');
        outer.addColorStop(1, 'rgba(255, 80, 0, 0)');
        ctx.fillStyle = outer;
        ctx.beginPath();
        ctx.arc(body.x, body.y, rad * 3.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.translate(body.x, body.y);
        for (let i = 0; i < 10; i += 1) {
            const a = now * 0.00005 + i * (Math.PI * 2 / 10);
            const len = rad * (1.7 + Math.sin(now * 0.0009 + i * 1.7) * 0.55);
            const grd = ctx.createLinearGradient(Math.cos(a) * rad, Math.sin(a) * rad, Math.cos(a) * len, Math.sin(a) * len);
            grd.addColorStop(0, 'rgba(255, 200, 90, 0.35)');
            grd.addColorStop(1, 'rgba(255, 80, 20, 0)');
            ctx.strokeStyle = grd;
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.moveTo(Math.cos(a) * rad * 0.92, Math.sin(a) * rad * 0.92);
            ctx.lineTo(Math.cos(a) * len, Math.sin(a) * len);
            ctx.stroke();
        }
        ctx.restore();
    }

    function drawAtmosphere(body, rad) {
        if (body.kind === 'sun') return;
        const tint = body.kind === 'ice' ? '140,190,255' : body.kind === 'terra' ? '80,150,255' : '255,180,120';
        const atm = ctx.createRadialGradient(body.x, body.y, rad * 0.86, body.x, body.y, rad * 1.18);
        atm.addColorStop(0, `rgba(${tint},0)`);
        atm.addColorStop(0.72, `rgba(${tint},0.08)`);
        atm.addColorStop(1, `rgba(${tint},0.28)`);
        ctx.fillStyle = atm;
        ctx.beginPath();
        ctx.arc(body.x, body.y, rad * 1.18, 0, Math.PI * 2);
        ctx.fill();
    }

    function drawLabel(body, rad) {
        if (hoveredBody === body) {
            ctx.beginPath();
            ctx.arc(body.x, body.y, rad + 4, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(226, 232, 240, 0.85)';
            ctx.lineWidth = 1.2;
            ctx.stroke();
        }
        ctx.fillStyle = 'rgba(226, 232, 240, 0.95)';
        ctx.font = body.kind === 'sun'
            ? '700 18px Segoe UI, sans-serif'
            : '600 14px Segoe UI, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(body.label, body.x, body.y + rad + 14);
        if (hoveredBody === body && body.kind !== 'sun') {
            ctx.font = '12px Segoe UI, sans-serif';
            ctx.fillText(body.projectIndex != null ? t('clickProject') : t('clickCategory'), body.x, body.y + rad + 28);
        }
    }

    function drawBody(body, sun, now) {
        const depth = 0.84 + (body.y / Math.max(height, 1)) * 0.26;
        const rad = body.r * depth;
        if (body.kind === 'sun') drawSunCorona(body, rad, now);
        if (body.rings) drawRings(body, rad, 'back', sun);

        const sphere = renderSphere(body, sun, now);
        ctx.save();
        if (body.kind === 'gas') {
            ctx.translate(body.x, body.y);
            ctx.scale(1, 0.94);
            ctx.drawImage(sphere, -rad, -rad, rad * 2, rad * 2);
            ctx.restore();
        } else {
            ctx.drawImage(sphere, body.x - rad, body.y - rad, rad * 2, rad * 2);
            ctx.restore();
        }

        drawAtmosphere(body, rad);
        if (body.rings) drawRings(body, rad, 'front', sun);
        drawLabel(body, rad);

        body.screenX = body.x;
        body.screenY = body.y;
        body.screenRadius = rad;
    }

    function hit(x, y) {
        return [...bodies].sort((a, b) => b.y - a.y)
            .find((body) => Math.hypot(body.x - x, body.y - y) <= body.screenRadius + 8);
    }

    function animate(now) {
        drawSpace(now);
        const { cx, cy, rx, ry } = orbitSize();
        drawOrbit(cx, cy, rx * 0.58, ry * 0.58);
        drawOrbit(cx, cy, rx * 0.92, ry * 0.92);
        layout();
        const sun = bodies[0];
        [...bodies].sort((a, b) => a.y - b.y).forEach((body) => drawBody(body, sun, now));
        requestAnimationFrame(animate);
    }

    function handleMouseMove(event) {
        const rect = canvas.getBoundingClientRect();
        mouseX = event.clientX - rect.left;
        mouseY = event.clientY - rect.top;
        hoveredBody = hit(mouseX, mouseY);
        canvas.style.cursor = hoveredBody && hoveredBody.kind !== 'sun' ? 'pointer' : 'default';
    }

    function handleMouseClick() {
        const body = hit(mouseX, mouseY);
        if (!body || body.kind === 'sun') return;
        if (body.projectIndex != null) {
            showProjectDetail(body.type, body.projectIndex);
            return;
        }
        selectedPlanet = body;
        createProjectPanel();
    }

    function createProjectPanel() {
        const existingPanel = document.querySelector('.project-panel');
        if (existingPanel) existingPanel.remove();
        if (!selectedPlanet) return;
        const cat = categoryLabel(selectedPlanet.type);
        const panel = document.createElement('div');
        panel.className = 'project-panel';
        panel.innerHTML = `
            <div class="project-panel-content">
                <div class="project-panel-header">
                    <h2>${t('projectsOf', { cat })}</h2>
                    <button type="button" class="close-btn" onclick="closeProjectPanel()">×</button>
                </div>
                <div class="project-list">
                    ${projectData[selectedPlanet.type].projects.map((project, index) => `
                        <div class="project-item" onclick="showProjectDetail('${selectedPlanet.type}', ${index})">
                            <h3>${loc(project.title)}</h3>
                            <p>${loc(project.description)}</p>
                            <div class="tech-tags">
                                ${project.tech.map((tech) => `<span class="tech-tag">${tech}</span>`).join('')}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        document.body.appendChild(panel);
        panel.addEventListener('click', (e) => {
            if (e.target === panel) window.closeProjectPanel();
        });
    }

    window.closeProjectPanel = function () {
        document.querySelector('.project-panel')?.remove();
        document.querySelector('.project-detail-panel')?.remove();
        selectedPlanet = null;
        openDetail = null;
    };

    window.showProjectDetail = function (category, projectIndex) {
        createProjectDetailPanel(category, projectIndex);
    };

    function createProjectDetailPanel(category, projectIndex) {
        const project = projectData[category].projects[projectIndex];
        document.querySelector('.project-detail-panel')?.remove();
        openDetail = { category, index: projectIndex };
        const title = loc(project.title);

        const hasMedia = project.details.media && (
            (project.details.media.videos && project.details.media.videos.length > 0) ||
            (project.details.media.images && project.details.media.images.length > 0)
        );
        let mediaSection = '';
        if (hasMedia && project.details.media.videos?.length) {
            mediaSection = `<div class="project-media-hero"><div class="hero-video"><div class="video-wrapper">
                <iframe src="${project.details.media.videos[0].src}" title="${title}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
            </div></div></div>`;
        } else if (hasMedia && project.details.media.images?.length) {
            mediaSection = `<div class="project-media-hero"><div class="hero-image">
                <img src="${project.details.media.images[0].src}" alt="${project.details.media.images[0].alt || title}">
            </div></div>`;
        }

        const introSec = (project.details.overview || project.details.introduction) ?
            `<div class="project-introduction"><h3>${t('intro')}</h3>
                ${project.details.overview ? `<p>${loc(project.details.overview)}</p>` : ''}
                ${project.details.introduction ? `<p>${loc(project.details.introduction)}</p>` : ''}
            </div>` : '';
        const featSec = project.details.features?.length ?
            `<div class="project-features"><h3>${t('features')}</h3><ul>${project.details.features.map((f) => `<li>${loc(f)}</li>`).join('')}</ul></div>` : '';

        let rightColumnContent = '';
        if (project.details.timeline) {
            const items = [];
            if (project.details.timeline.startDate) items.push(`<div class="timeline-item"><span class="timeline-label">${t('start')}</span><span class="timeline-value">${loc(project.details.timeline.startDate)}</span></div>`);
            if (project.details.timeline.endDate) items.push(`<div class="timeline-item"><span class="timeline-label">${t('end')}</span><span class="timeline-value">${loc(project.details.timeline.endDate)}</span></div>`);
            if (project.details.timeline.duration) items.push(`<div class="timeline-item"><span class="timeline-label">${t('duration')}</span><span class="timeline-value">${loc(project.details.timeline.duration)}</span></div>`);
            if (items.length) rightColumnContent = `<div class="right-column"><div class="project-timeline-compact"><div class="timeline-summary">${items.join('')}</div></div></div>`;
        }

        const techSection = project.tech?.length ?
            `<div class="project-tech"><h3>${t('tech')}</h3><div class="tech-tags">${project.tech.map((item) => `<span class="tech-tag">${item}</span>`).join('')}</div></div>` : '';

        let linkButtons = '';
        if (project.details.github) linkButtons += `<a href="${project.details.github}" target="_blank" rel="noopener noreferrer" class="link-btn github-btn"><span>📁</span> ${t('github')}</a>`;
        if (project.details.demo) linkButtons += `<a href="${project.details.demo}" target="_blank" rel="noopener noreferrer" class="link-btn demo-btn"><span>🚀</span> ${t('demo')}</a>`;
        const linksSection = linkButtons ? `<div class="project-links"><h3>${t('links')}</h3><div class="link-buttons">${linkButtons}</div></div>` : '';

        const detailPanel = document.createElement('div');
        detailPanel.className = 'project-detail-panel';
        detailPanel.innerHTML = `
            <div class="project-detail-content">
                <div class="project-detail-header">
                    <button type="button" class="back-btn" onclick="closeProjectDetail()">${t('back')}</button>
                    <h2>${title}</h2>
                    <button type="button" class="close-btn" onclick="closeProjectPanel()">×</button>
                </div>
                ${mediaSection}
                <div class="project-detail-body">
                    <div class="two-column-layout">
                        <div class="left-column">${introSec}${featSec}</div>
                        ${rightColumnContent}
                    </div>
                    ${techSection}
                    ${linksSection}
                </div>
            </div>
        `;
        document.body.appendChild(detailPanel);
        window.closeProjectDetail = function () {
            document.querySelector('.project-detail-panel')?.remove();
            openDetail = null;
        };
        detailPanel.addEventListener('click', (e) => {
            if (e.target === detailPanel) window.closeProjectDetail();
        });
    }

    if (updateNotice) {
        if (sessionStorage.getItem(NOTICE_KEY) === '1') {
            updateNotice.classList.add('is-hidden');
        } else {
            document.body.classList.add('has-update-notice');
        }
        updateNoticeClose?.addEventListener('click', () => {
            updateNotice.classList.add('is-hidden');
            document.body.classList.remove('has-update-notice');
            sessionStorage.setItem(NOTICE_KEY, '1');
            window.dispatchEvent(new Event('resize'));
        });
    }

    themeToggle?.addEventListener('click', () => setTheme(theme === 'light' ? 'dark' : 'light'));
    langToggle?.addEventListener('click', () => setLang(lang === 'zh' ? 'en' : 'zh'));

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') window.closeProjectPanel();
    });

    window.addEventListener('resize', resize);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('click', handleMouseClick);
    applyI18n();
    resize();
    requestAnimationFrame(animate);
});
