/*
 * 中英文字對照表
 * ------------------------------------------------------------
 * 想改網站上的文字，改這裡就好：
 *   en = 英文版，zh = 中文版
 * 左邊的 key（例如 "hero.tagline"）對應 index.html 裡的 data-i18n="hero.tagline"。
 * 注意：每一行結尾要有逗號，文字要用雙引號包起來。
 */
const translations = {
  en: {
    "nav.about": "About",
    "nav.projects": "Projects",
    "nav.skills": "Skills",
    "nav.contact": "Contact",

    "hero.eyebrow": "Hello, I'm",
    "hero.tagline": "Bridging language, technology, and data to turn information into clear insight.",
    "hero.sub": "Applied Foreign Languages (English) student at Ling Tung University · Programming background · Builder of AI tools",
    "hero.cta1": "View Projects",
    "hero.cta2": "Get in Touch",

    "about.title": "About Me",
    "about.p1": "I'm a senior in the Department of Applied Foreign Languages (English Program) at Ling Tung University, graduating in June 2027. Before majoring in English, I studied information technology in high school, where I learned C++ and developed a habit of breaking problems into logical steps.",
    "about.p2": "Today I combine both sides: strong English communication skills and hands-on experience building AI-powered tools. I enjoy collecting information, organizing it, and presenting it in a way people can act on.",
    "about.f1.label": "Education",
    "about.f1.value": "B.A., Applied Foreign Languages (English), Ling Tung University · Expected Jun 2027",
    "about.f2.label": "Experience",
    "about.f2.value": "Teaching Assistant, Giraffe English · Also support the branch's Facebook page management",
    "about.f3.label": "Background",
    "about.f3.value": "High school Information Technology program · C++",

    "projects.title": "Projects",
    "projects.p1.desc": "An AI platform that helps Taiwanese investors access and understand U.S. stock information, bridging the language and information gap between the two markets.",
    "projects.p2.desc": "A personal AI assistant on Telegram that I designed and built myself, running serverless on Cloudflare Workers.",
    "projects.p3.title": "Capstone: Internship Experience in Buxibans",
    "projects.p3.desc": "A research project on practical training and internship experiences in Taiwanese cram schools (buxibans), drawing on my own work as a teaching assistant.",
    "projects.demo": "Live Demo →",
    "projects.code": "GitHub →",
    "projects.report": "Read Report →",
    "tag.finance": "Finance",
    "tag.data": "Data",
    "tag.research": "Research",
    "tag.education": "Education",
    "tag.writing": "Academic Writing",

    "skills.title": "Skills",
    "skills.g1": "Languages",
    "skills.g2": "Technical",
    "skills.g3": "Data & Communication",
    "skills.en": "English (Professional)",
    "skills.zh": "Mandarin Chinese (Native)",
    "skills.ai": "AI / LLM Applications",
    "skills.research": "Research Methods",
    "skills.info": "Information Gathering & Synthesis",
    "skills.social": "Social Media Management",
    "skills.teach": "Teaching & Presentation",

    "contact.title": "Contact",
    "contact.lead": "I'm open to internships and entry-level opportunities. Feel free to reach out."
  },

  zh: {
    "nav.about": "關於我",
    "nav.projects": "作品",
    "nav.skills": "技能",
    "nav.contact": "聯絡",

    "hero.eyebrow": "你好，我是",
    "hero.tagline": "結合語言、科技與資料，把資訊轉化為清楚的洞察。",
    "hero.sub": "嶺東科技大學 應用外語系英語組 · 資訊背景 · 動手打造 AI 工具",
    "hero.cta1": "看我的作品",
    "hero.cta2": "聯絡我",

    "about.title": "關於我",
    "about.p1": "我是嶺東科技大學應用外語系英語組大四學生，預計 2027 年 6 月畢業。高中就讀資訊相關科系，學過 C++，也養成了把問題拆解成邏輯步驟的習慣。",
    "about.p2": "現在的我結合兩種能力：扎實的英語溝通能力，以及實際動手打造 AI 工具的經驗。我喜歡蒐集資訊、整理資訊，並用別人能直接拿來行動的方式呈現出來。",
    "about.f1.label": "學歷",
    "about.f1.value": "嶺東科技大學 應用外語系英語組 學士 · 預計 2027 年 6 月畢業",
    "about.f2.label": "經歷",
    "about.f2.value": "長頸鹿美語 助教 · 協助分校 Facebook 粉絲專頁經營",
    "about.f3.label": "背景",
    "about.f3.value": "高中資訊科 · C++",

    "projects.title": "作品",
    "projects.p1.desc": "協助台灣投資人取得並理解美股資訊的 AI 平台，降低兩地市場之間的語言與資訊落差。",
    "projects.p2.desc": "我自己設計、開發的 Telegram AI 個人助理，以 Serverless 方式架設在 Cloudflare Workers 上。",
    "projects.p3.title": "畢業專題：補習班實習經驗研究",
    "projects.p3.desc": "探討台灣補習班實務訓練與實習經驗的研究，結合我自己擔任助教的實際觀察。",
    "projects.demo": "線上展示 →",
    "projects.code": "GitHub →",
    "projects.report": "閱讀報告 →",
    "tag.finance": "金融",
    "tag.data": "資料",
    "tag.research": "研究",
    "tag.education": "教育",
    "tag.writing": "學術寫作",

    "skills.title": "技能",
    "skills.g1": "語言",
    "skills.g2": "技術",
    "skills.g3": "資料與溝通",
    "skills.en": "英語（專業程度）",
    "skills.zh": "中文（母語）",
    "skills.ai": "AI / LLM 應用",
    "skills.research": "研究方法",
    "skills.info": "資訊蒐集與統整",
    "skills.social": "社群媒體經營",
    "skills.teach": "教學與簡報",

    "contact.title": "聯絡我",
    "contact.lead": "我正在尋找實習與入門職缺的機會，歡迎與我聯繫。"
  }
};
