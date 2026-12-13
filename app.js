const $ = (selector, scope = document) => scope.querySelector(selector);

const defaults = {
  notices: [
    { id: 1, title: "বার্ষিক পরীক্ষার নোটিশ", date: "2026-12-18", category: "পরীক্ষা", description: "দশম শ্রেণির প্রাক-নির্বাচনী পরীক্ষার সময়সূচি প্রকাশিত হয়েছে।" },
    { id: 2, title: "শীতকালীন উৎসব ২০২৭", date: "2026-12-22", category: "অনুষ্ঠান", description: "স্কুল প্রাঙ্গণে সাংস্কৃতিক ও ক্রীড়া উৎসব অনুষ্ঠিত হবে।" },
    { id: 3, title: "ভর্তি বিজ্ঞপ্তি", date: "2027-01-05", category: "ভর্তি", description: "২০২৭ শিক্ষাবর্ষের শিশু থেকে পঞ্চম শ্রেণির ভর্তি কার্যক্রম শুরু।" }
  ],
  applications: [
    { id: 101, name: "আরিফ হোসেন", phone: "01710000001", className: "৩য় শ্রেণি", date: "২০২৬-১২-১০", status: "নতুন" },
    { id: 102, name: "নুসরাত জাহান", phone: "01810000002", className: "৬ষ্ঠ শ্রেণি", date: "২০২৬-১২-09", status: "চলমান" }
  ],
  contacts: []
};

const store = {
  get(key) {
    const saved = localStorage.getItem(`udayan-${key}`);
    return saved ? JSON.parse(saved) : defaults[key];
  },
  set(key, value) { localStorage.setItem(`udayan-${key}`, JSON.stringify(value)); }
};

function formatDate(iso) {
  const date = new Date(`${iso}T00:00:00`);
  return {
    day: date.toLocaleDateString("bn-BD", { day: "2-digit" }),
    month: date.toLocaleDateString("bn-BD", { month: "short" })
  };
}

function shell(content, page = "") {
  return `
    <header class="topbar">
      <div class="container">
        <div>শিক্ষাবর্ষ ২০২৭ • সকাল ৮:০০ - বিকাল ৪:০০</div>
        <div class="topbar-links"><a href="#about">আমাদের সম্পর্কে</a><a href="#notice">নোটিশ</a><a href="#admin">অ্যাডমিন লগইন</a></div>
      </div>
    </header>
    <nav class="navbar">
      <div class="container nav-inner">
        <a class="brand" href="#home" aria-label="হোম">
          <span class="brand-mark">উ</span>
          <span class="brand-text"><strong>উদয়ন মডেল স্কুল</strong><span>JOURNEY OF EXCELLENCE</span></span>
        </a>
        <button class="menu-btn" id="menuBtn" aria-label="মেনু">☰</button>
        <div class="nav-links" id="navLinks">
          ${navLink("home","হোম")}${navLink("about","আমাদের সম্পর্কে")}${navLink("academics","একাডেমিক")}${navLink("admission","ভর্তি")}${navLink("notice","নোটিশ")}${navLink("teachers","শিক্ষকবৃন্দ")}${navLink("contact","যোগাযোগ")}
        </div>
      </div>
    </nav>
    ${content}
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="brand"><span class="brand-mark">উ</span><span class="brand-text"><strong>উদয়ন মডেল স্কুল</strong><span>JOURNEY OF EXCELLENCE</span></span></div>
            <p>জ্ঞান, নৈতিকতা এবং সৃজনশীলতার মাধ্যমে প্রতিটি শিক্ষার্থীর সম্ভাবনাকে বিস্তৃত করা আমাদের লক্ষ্য।</p>
          </div>
          <div><h3>গুরুত্বপূর্ণ লিংক</h3><div class="footer-links"><a href="#about">আমাদের সম্পর্কে</a><a href="#academics">একাডেমিক কার্যক্রম</a><a href="#admission">ভর্তি নির্দেশিকা</a><a href="#notice">নোটিশ বোর্ড</a></div></div>
          <div><h3>একাডেমিক</h3><div class="footer-links"><a href="#academics">প্রাথমিক বিদ্যালয়</a><a href="#academics">নিম্ন মাধ্যমিক</a><a href="#academics">উচ্চ মাধ্যমিক</a><a href="#teachers">শিক্ষকমণ্ডলী</a></div></div>
          <div><h3>যোগাযোগ</h3><div class="footer-links"><span>১২৩ শিক্ষা রোড, ঢাকা</span><span>০১৭০০-০০০০০০</span><span>info@udayanschool.edu.bd</span></div></div>
        </div>
        <div class="copyright"><span>© ২০২৭ উদয়ন মডেল স্কুল। সর্বস্বত্ব সংরক্ষিত।</span><span>Privacy Policy&nbsp;&nbsp; Terms</span></div>
      </div>
    </footer>
  `;
}

function navLink(id, label) {
  return `<a href="#${id}" data-page="${id}">${label}</a>`;
}

function home() {
  return shell(`
    <main>
      <section class="hero">
        <div class="container">
          <div class="hero-content">
            <div class="eyebrow">শিক্ষা • সংস্কৃতি • নৈতিকতা</div>
            <h1>জ্ঞানই আলোকিত ভবিষ্যৎ</h1>
            <p>শিশুদের সৃজনশীল চিন্তাশক্তি, মূল্যবোধ ও আত্মবিশ্বাস গড়ে তোলার জন্য উদয়ন মডেল স্কুল নিয়ে এসেছে নিরাপদ ও আধুনিক শিক্ষাপরিবেশ।</p>
            <div class="hero-actions"><a class="btn btn-primary" href="#admission">ভর্তি আবেদন →</a><a class="btn btn-outline" href="#about">আমাদের সম্পর্কে</a></div>
          </div>
        </div>
      </section>
      <div class="stats">
        <div class="stat"><strong>২৫+</strong><span>অভিজ্ঞ শিক্ষক</span></div>
        <div class="stat"><strong>১২৫০+</strong><span>সক্রিয় শিক্ষার্থী</span></div>
        <div class="stat"><strong>৯৮%</strong><span>পাসের হার</span></div>
        <div class="stat"><strong>৩০+</strong><span>ক্রীড়া ও সাংস্কৃতিক ক্লাব</span></div>
      </div>
      <section class="section">
        <div class="container welcome-grid">
          <div class="welcome-image"><img src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=900&q=85" alt="বিদ্যালয়ে পাঠদান" /></div>
          <div class="welcome-copy">
            <div class="eyebrow">উদয়ন মডেল স্কুলে স্বাগতম</div>
            <h2>শিখনে সৃজনশীলতা, জীবনে সফলতা</h2>
            <p>আমরা বিশ্বাস করি, প্রতিটি শিশুই অনন্য। আধুনিক পাঠদান, সহপাঠক্রমিক কার্যক্রম এবং ব্যক্তিকেন্দ্রিক সহায়তার মাধ্যমে আমরা শিক্ষার্থীদের জন্য একটি আনন্দময় ও মানবিক স্কুল পরিবেশ নিশ্চিত করি।</p>
            <div class="feature-row">
              <div class="feature"><strong>আধুনিক শিক্ষনীয়</strong><span>ডিজিটাল ক্লাস ও ল্যাব</span></div>
              <div class="feature"><strong>সুরক্ষিত ক্যাম্পাস</strong><span>চারপাশে নিরাপত্তা</span></div>
              <div class="feature"><strong>বিস্তৃত শিক্ষানীতি</strong><span>মনন ও সৃজনশীলতা</span></div>
            </div>
          </div>
        </div>
      </section>
      <section class="section section-soft">
        <div class="container">
          <div class="section-head"><div><div class="eyebrow">একাডেমিক বিভাগ</div><h2>শিক্ষা আরচিত্র</h2></div><a class="text-link" href="#academics">সব বিভাগ দেখুন →</a></div>
          <div class="card-grid">
            ${programCard("https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=700&q=80","প্রাথমিক বিদ্যালয়","১ম – ৫ম শ্রেণি","খেলার মাধ্যমে শেখা এবং মৌলিক দক্ষতার ভিত্তি গড়ি।")}
            ${programCard("https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=700&q=80","নিম্ন মাধ্যমিক","৬ষ্ঠ – ৮ম শ্রেণি","শৃঙ্খলা ও অনুসন্ধানের মাধ্যমে শিক্ষার্থীদের ভবিষ্যৎ প্রস্তুতি।")}
            ${programCard("https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=700&q=80","উচ্চ মাধ্যমিক","৯ম – ১২শ শ্রেণি","বিজ্ঞান, মানবিক ও ব্যবসায় শিক্ষা বিভাগে গভীর প্রস্তুতি।")}
          </div>
        </div>
      </section>
      ${noticePreview()}
    </main>
  `, "home");
}

function programCard(img, title, meta, text) {
  return `<article class="card"><img src="${img}" alt="${title}" /><div class="card-body"><span class="meta">${meta}</span><h3>${title}</h3><p>${text}</p></div></article>`;
}

function noticePreview() {
  const notices = store.get("notices").slice(0, 3);
  return `<section class="section"><div class="container"><div class="section-head"><div><div class="eyebrow">আপডেট ও ঘোষণা</div><h2>সাম্প্রতিক নোটিশ</h2></div><a class="text-link" href="#notice">নোটিশ বোর্ড →</a></div><div class="notice-list">${notices.map(noticeItem).join("")}</div></div></section>`;
}

function noticeItem(n) {
  const d = formatDate(n.date);
  return `<article class="notice-item"><div class="date-box"><strong>${d.day}</strong><span>${d.month}</span></div><div><h3>${n.title}</h3><p>${n.description}</p></div><a class="text-link" href="#notice">বিস্তারিত</a></article>`;
}

function about() {
  return shell(`
    <main>
      <section class="page-head" style="--page-image:url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1800&q=80')"><div class="container"><div class="eyebrow">আমাদের পরিচয়</div><h1>শিক্ষার সাথে মানুষের বিকাশ</h1></div></section>
      <section class="section"><div class="container about-grid">
        <div class="about-copy"><div class="eyebrow">আমাদের গল্প</div><h2>২০০৫ সাল থেকে বিশ্বস্ত শিক্ষাপ্রতিষ্ঠান</h2><p>উদয়ন মডেল স্কুল শুরু হয়েছিল একটি সাধারণ লক্ষ্য নিয়ে—শিক্ষার মান উন্নত করা এবং প্রতিটি শিক্ষার্থীর জন্য সমান সুযোগ নিশ্চিত করা। আজ এই প্রতিষ্ঠান এলাকার অন্যতম বিশ্বস্ত ও আধুনিক শিক্ষাপ্রতিষ্ঠানে পরিণত হয়েছে।</p><p>আমাদের অভিজ্ঞ শিক্ষকবৃন্দ পাঠ্যপুস্তকের বাইরে অনুশীলনভিত্তিক, প্রযুক্তিনির্ভর ও মানবিক শিক্ষা নিশ্চিত করেন।</p><div class="quote-card"><strong>“শিক্ষা শুধু পরীক্ষার প্রস্তুতি নয়; এটি চরিত্র, সাহস এবং দায়িত্ব গঠনের প্রক্রিয়া।”</strong></div></div>
        <div class="value-grid"><div class="value-card"><strong>আমাদের লক্ষ্য</strong><p>দক্ষ, নৈতিক ও সৃজনশীল নাগরিক তৈরি করা।</p></div><div class="value-card"><strong>আমাদের দৃষ্টি</strong><p>বাংলাদেশের আদর্শ শিক্ষা প্রতিষ্ঠানে পরিণত হওয়া।</p></div><div class="value-card"><strong>আমাদের মূল্যবোধ</strong><p>সততা, শ্রদ্ধা, দায়িত্ব ও সহযোগিতা।</p></div><div class="value-card"><strong>আমাদের অঙ্গীকার</strong><p>প্রতিটি শিশুকে নিরাপদভাবে এগিয়ে নেওয়া।</p></div></div>
      </div></section>
    </main>
  `, "about");
}

function academics() {
  return shell(`
    <main><section class="page-head" style="--page-image:url('https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1800&q=80')"><div class="container"><div class="eyebrow">একাডেমিক কার্যক্রম</div><h1>শেখার প্রতিটি ধাপ</h1></div></section>
    <section class="section"><div class="container"><div class="card-grid">
      ${programCard("https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=700&q=80","প্রাথমিক বিদ্যালয়","১ম – ৫ম শ্রেণি","বাংলা, ইংরেজি, গণিত, সাধারণ বিজ্ঞান ও সৃজনশীল কার্যক্রমে প্রাথমিক দক্ষতা।")}
      ${programCard("https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=700&q=80","নিম্ন মাধ্যমিক","৬ষ্ঠ – ৮ম শ্রেণি","গবেষণামূলক পাঠদানের মাধ্যমে ধারণা ও সমস্যা সমাধান দক্ষতা।")}
      ${programCard("https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=700&q=80","উচ্চ মাধ্যমিক","৯ম – ১২শ শ্রেণি","বিজ্ঞান, মানবিক ও ব্যবসায় শিক্ষা বিভাগে বিশেষ প্রস্তুতি।")}
    </div></div></section></main>
  `, "academics");
}

function notice() {
  const notices = store.get("notices");
  return shell(`
    <main><section class="page-head" style="--page-image:url('https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1800&q=80')"><div class="container"><div class="eyebrow">জানতে থাকুন</div><h1>নোটিশ বোর্ড</h1></div></section>
    <section class="section"><div class="container notice-layout"><div class="notice-list">${notices.map(noticeItem).join("")}</div><aside class="side-panel"><h3>দ্রুত লিংক</h3><a class="quick-link" href="#admission"><span>ভর্তি তথ্য</span><span>→</span></a><a class="quick-link" href="#academics"><span>একাডেমিক ক্যালেন্ডার</span><span>→</span></a><a class="quick-link" href="#contact"><span>পরামর্শ নেওয়া</span><span>→</span></a></aside></div></section></main>
  `, "notice");
}

function teachers() {
  const list = [
    ["https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80","মোহাম্মদ জাকারিয়া","প্রধান শিক্ষক"],
    ["https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80","সালমা বেগম","বিজ্ঞান বিভাগ"],
    ["https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80","রাশেদ আলী","গণিত বিভাগ"],
    ["https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80","নাজনীন আক্তার","ইংরেজি বিভাগ"]
  ];
  return shell(`<main><section class="page-head" style="--page-image:url('https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1800&q=80')"><div class="container"><div class="eyebrow">আমাদের পরিবার</div><h1>অভিজ্ঞ শিক্ষকবৃন্দ</h1></div></section><section class="section"><div class="container teacher-grid">${list.map(t=>`<article class="teacher-card"><img src="${t[0]}" alt="${t[1]}" /><div><h3>${t[1]}</h3><span>${t[2]}</span></div></article>`).join("")}</div></section></main>`, "teachers");
}

function admission() {
  return shell(`
    <main><section class="page-head" style="--page-image:url('https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1800&q=80')"><div class="container"><div class="eyebrow">২০২৭ শিক্ষাবর্ষ</div><h1>ভর্তি কার্যক্রম</h1></div></section>
    <section class="section"><div class="container admission-grid"><div><div class="eyebrow">আবেদন পদ্ধতি</div><h2 style="font-size:38px">সহজ ও স্বচ্ছ ভর্তি প্রক্রিয়া</h2><div class="process">
      ${step("১","আবেদন ফর্ম পূরণ","অনলাইনে বা অফিস থেকে আবেদন ফর্ম সংগ্রহ করুন।")}
      ${step("২","কাগজপত্র জমা","জন্মনিবন্ধন, ছবি ও পূর্বের বিদ্যালয়ের কাগজপত্র দিন।")}
      ${step("৩","ভর্তি পরীক্ষা","প্রয়োজনীয় শ্রেণির জন্য সংক্ষিপ্ত পরিচয়মূলক পরীক্ষা নেয়া হবে।")}
      ${step("৪","ভর্তির নিশ্চয়তা","নির্বাচিত শিক্ষার্থীর জন্য ভর্তি ফি ও তালিকা প্রদান করা হবে।")}
    </div></div><form class="admission-form" id="admissionForm"><h2>অনলাইন আবেদন</h2><div class="form-grid"><div class="field"><label>শিক্ষার্থীর নাম</label><input name="name" required placeholder="পূর্ণ নাম" /></div><div class="field"><label>পিতার মোবাইল</label><input name="phone" required placeholder="০১XXXXXXXXX" /></div></div><div class="form-grid"><div class="field"><label>শ্রেণি</label><select name="className"><option>শিশু শ্রেণি</option><option>১ম শ্রেণি</option><option>২য় শ্রেণি</option><option>৩য় শ্রেণি</option><option>৪র্থ শ্রেণি</option><option>৫ম শ্রেণি</option><option>৬ষ্ঠ শ্রেণি</option><option>৭ম শ্রেণি</option><option>৮ম শ্রেণি</option><option>৯ম শ্রেণি</option></select></div><div class="field"><label>জন্ম তারিখ</label><input name="birth" type="date" required /></div></div><button class="btn btn-green" type="submit" style="width:100%">আবেদন জমা দিন</button></form></div></section></main>
  `, "admission");
}
function step(n,title,text){return `<div class="process-step"><span>${n}</span><div><h3>${title}</h3><p>${text}</p></div></div>`;}

function contact() {
  return shell(`
    <main><section class="page-head" style="--page-image:url('https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1800&q=80')"><div class="container"><div class="eyebrow">আমাদের সাথে যোগাযোগ</div><h1>কোনো প্রশ্ন আছে?</h1></div></section>
    <section class="section"><div class="container contact-grid"><div><div class="eyebrow">যোগাযোগের ঠিকানা</div><h2 style="font-size:38px">আমরা কথা বলি</h2><div class="contact-info">
      ${contactItem("📍","ঠিকানা","১২৩ শিক্ষা রোড, ধানমন্ডি, ঢাকা")}${contactItem("☎","ফোন","০১৭০০-০০০০০০")}${contactItem("✉","ইমেইল","info@udayanschool.edu.bd")}${contactItem("◷","কার্যসময়","রবি – বৃহস্পতি, সকাল ৮টা – বিকাল ৪টা")}
    </div></div><form class="contact-form" id="contactForm"><div class="form-grid"><div class="field"><label>নাম</label><input name="name" required /></div><div class="field"><label>ইমেইল</label><input name="email" type="email" required /></div></div><div class="field"><label>বিষয়</label><input name="subject" required /></div><div class="field"><label>বার্তা</label><textarea name="message" required></textarea></div><button class="btn btn-green" type="submit">বার্তা পাঠান</button></form></div></section></main>
  `, "contact");
}
function contactItem(icon,title,text){return `<div class="contact-item"><div class="contact-icon">${icon}</div><div><strong>${title}</strong><span>${text}</span></div></div>`;}

function login() {
  document.body.innerHTML = `<main class="login-page"><form class="login-card" id="loginForm"><a class="brand" href="#home"><span class="brand-mark">উ</span><span class="brand-text"><strong>উদয়ন মডেল স্কুল</strong></span></a><h1>অ্যাডমিন লগইন</h1><div class="field"><label>ইউজারনেম</label><input name="username" required value="admin" /></div><div class="field"><label>পাসওয়ার্ড</label><input name="password" type="password" required value="school123" /></div><div class="login-error" id="loginError"></div><button class="btn btn-green" type="submit" style="width:100%">লগইন</button><p style="text-align:center;color:var(--muted);font-size:12px">ডেমো: admin / school123</p></form></main>`;
  $("#loginForm").addEventListener("submit", e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    if (fd.get("username") === "admin" && fd.get("password") === "school123") {
      sessionStorage.setItem("udayan-admin","true");
      location.hash = "#dashboard";
    } else $("#loginError").textContent = "ইউজারনেম বা পাসওয়ার্ড সঠিক নয়।";
  });
}

function admin() {
  if (sessionStorage.getItem("udayan-admin") !== "true") { location.hash = "#admin"; return; }
  document.body.innerHTML = `<main class="admin-page"><aside class="admin-sidebar"><div class="admin-brand"><span class="brand-mark" style="width:42px;height:42px">উ</span><div><b>উদয়ন স্কুল</b><small>Admin Panel</small></div></div><nav class="admin-nav"><button class="active" data-admin-view="dashboard">▦ ড্যাশবোর্ড</button><button data-admin-view="applications">◫ ভর্তি আবেদন</button><button data-admin-view="notices">▤ নোটিশ ম্যানেজমেন্ট</button><button data-admin-view="messages">✉ বার্তা</button><button data-admin-view="settings">⚙ সেটিংস</button><button id="logoutBtn">↪ লগআউট</button></nav></aside><section class="admin-main"><header class="admin-header"><strong>অ্যাডমিন কন্ট্রোল প্যানেল</strong><span>প্রধান অ্যাডমিন</span></header><div class="admin-content" id="adminContent"></div></section></main>`;
  renderAdminView("dashboard");
  $(".admin-nav").addEventListener("click", e => {
    const btn = e.target.closest("button[data-admin-view]");
    if (!btn) return;
    document.querySelectorAll(".admin-nav button").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderAdminView(btn.dataset.adminView);
  });
  $("#logoutBtn").addEventListener("click", () => { sessionStorage.removeItem("udayan-admin"); location.hash = "#admin"; });
}

function renderAdminView(view) {
  const el = $("#adminContent");
  if (view === "dashboard") {
    const apps = store.get("applications");
    el.innerHTML = `<h1>ড্যাশবোর্ড</h1><div class="kpi-grid">${kpi("মোট শিক্ষার্থী","১,২৫০")}${kpi("নোটিশ",store.get("notices").length)}${kpi("আবেদন",apps.length)}${kpi("অপঠিত বার্তা",store.get("contacts").length)}</div><div class="admin-panel"><div class="panel-head"><h2>সাম্প্রতিক ভর্তি আবেদন</h2><button class="btn btn-green" id="allApplications">সব আবেদন</button></div>${applicationTable(apps.slice(0,5))}</div>`;
    $("#allApplications").onclick = () => {
      document.querySelectorAll(".admin-nav button").forEach(b => b.classList.remove("active"));
      document.querySelector('[data-admin-view="applications"]').classList.add("active");
      renderAdminView("applications");
    };
  } else if (view === "applications") {
    el.innerHTML = `<h1>ভর্তি আবেদন</h1><div class="admin-panel"><div class="panel-head"><h2>সকল আবেদন</h2><span class="status">${store.get("applications").length}টি</span></div>${applicationTable(store.get("applications"))}</div>`;
  } else if (view === "notices") {
    const notices = store.get("notices");
    el.innerHTML = `<h1>নোটিশ ম্যানেজমেন্ট</h1><div class="admin-panel"><div class="panel-head"><h2>নোটিশ তালিকা</h2><button class="btn btn-green" id="addNotice">+ নতুন নোটিশ</button></div><div class="table-wrap"><table><thead><tr><th>শিরোনাম</th><th>তারিখ</th><th>বিভাগ</th><th>কাজ</th></tr></thead><tbody>${notices.map(n=>`<tr><td>${n.title}</td><td>${n.date}</td><td>${n.category}</td><td><button class="icon-btn delete-notice" data-id="${n.id}" title="মুছুন">🗑</button></td></tr>`).join("")}</tbody></table></div></div>`;
    $("#addNotice").onclick = () => openNoticeModal();
    el.querySelectorAll(".delete-notice").forEach(b => b.onclick = () => {
      store.set("notices", store.get("notices").filter(n => n.id !== Number(b.dataset.id)));
      renderAdminView("notices"); toast("নোটিশ মুছে দেওয়া হয়েছে");
    });
  } else if (view === "messages") {
    const contacts = store.get("contacts");
    el.innerHTML = `<h1>যোগাযোগের বার্তা</h1><div class="admin-panel"><div class="panel-head"><h2>ইনবক্স</h2><span class="status">${contacts.length}টি</span></div>${contacts.length ? `<div class="table-wrap"><table><thead><tr><th>নাম</th><th>ইমেইল</th><th>বিষয়</th><th>বার্তা</th></tr></thead><tbody>${contacts.map(c=>`<tr><td>${c.name}</td><td>${c.email}</td><td>${c.subject}</td><td>${c.message}</td></tr>`).join("")}</tbody></table></div>` : `<div style="padding:28px;color:var(--muted)">এখনও কোনো বার্তা নেই।</div>`}</div>`;
  } else {
    el.innerHTML = `<h1>সেটিংস</h1><div class="admin-panel"><div style="padding:24px"><div class="field"><label>বিদ্যালয়ের নাম</label><input value="উদয়ন মডেল স্কুল" /></div><div class="field"><label>স্কুল ইমেইল</label><input value="info@udayanschool.edu.bd" /></div><div class="field"><label>ফোন নম্বর</label><input value="০১৭০০-০০০০০০" /></div><button class="btn btn-green" onclick="toast('সেটিংস সংরক্ষিত হয়েছে')">পরিবর্তন সংরক্ষণ</button></div></div>`;
  }
}
function kpi(label,value){return `<div class="kpi"><span>${label}</span><strong>${value}</strong></div>`;}
function applicationTable(apps) {
  return `<div class="table-wrap"><table><thead><tr><th>শিক্ষার্থীর নাম</th><th>মোবাইল</th><th>শ্রেণি</th><th>তারিখ</th><th>অবস্থা</th></tr></thead><tbody>${apps.map(a=>`<tr><td>${a.name}</td><td>${a.phone}</td><td>${a.className}</td><td>${a.date}</td><td><span class="status">${a.status}</span></td></tr>`).join("")}</tbody></table></div>`;
}
function openNoticeModal() {
  const backdrop = document.createElement("div");
  backdrop.className = "modal-backdrop";
  backdrop.innerHTML = `<form class="modal" id="noticeForm"><div class="modal-head"><h2>নতুন নোটিশ যোগ করুন</h2><button type="button" class="close-btn" id="closeModal">×</button></div><div class="field"><label>শিরোনাম</label><input name="title" required /></div><div class="form-grid"><div class="field"><label>তারিখ</label><input name="date" type="date" required /></div><div class="field"><label>বিভাগ</label><select name="category"><option>পরীক্ষা</option><option>ভর্তি</option><option>অনুষ্ঠান</option><option>সাধারণ</option></select></div></div><div class="field"><label>বিস্তারিত</label><textarea name="description" required></textarea></div><button class="btn btn-green" type="submit">নোটিশ প্রকাশ করুন</button></form>`;
  document.body.append(backdrop);
  $("#closeModal").onclick = () => backdrop.remove();
  $("#noticeForm").onsubmit = e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const notices = store.get("notices");
    notices.unshift({ id: Date.now(), title: fd.get("title"), date: fd.get("date"), category: fd.get("category"), description: fd.get("description") });
    store.set("notices", notices); backdrop.remove(); renderAdminView("notices"); toast("নোটিশ প্রকাশিত হয়েছে");
  };
}

function toast(message) {
  const old = $(".toast"); if (old) old.remove();
  const el = document.createElement("div"); el.className = "toast"; el.textContent = message; document.body.append(el);
  setTimeout(() => el.remove(), 3000);
}

function bindPublicEvents() {
  applyImageFallback();
  $("#menuBtn")?.addEventListener("click", () => $("#navLinks").classList.toggle("open"));
  document.querySelectorAll(".nav-links a").forEach(a => a.addEventListener("click", () => $("#navLinks")?.classList.remove("open")));
  $("#admissionForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const apps = store.get("applications");
    apps.unshift({ id: Date.now(), name: fd.get("name"), phone: fd.get("phone"), className: fd.get("className"), date: new Date().toISOString().slice(0,10).replaceAll("-","-"), status:"নতুন" });
    store.set("applications", apps); e.target.reset(); toast("আপনার আবেদন সফলভাবে জমা হয়েছে");
  });
  $("#contactForm")?.addEventListener("submit", e => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const contacts = store.get("contacts");
    contacts.unshift({ name:fd.get("name"),email:fd.get("email"),subject:fd.get("subject"),message:fd.get("message") });
    store.set("contacts", contacts); e.target.reset(); toast("আপনার বার্তা পাঠানো হয়েছে");
  });
}

function applyImageFallback() {
  document.querySelectorAll("img").forEach(img => {
    img.addEventListener("error", () => {
      img.onerror = null;
      img.src = "./assets/fallback.svg";
    });
    if (!img.complete) return;
    if (img.naturalWidth === 0) img.src = "./assets/fallback.svg";
  });
}

function route() {
  let page = location.hash.replace("#","") || "home";
  if (page === "admin") { login(); return; }
  if (page === "dashboard") { admin(); return; }
  const routes = { home, about, academics, admission, notice, teachers, contact };
  document.body.innerHTML = (routes[page] || home)();
  document.querySelectorAll(".nav-links a").forEach(a => a.classList.toggle("active", a.dataset.page === page));
  bindPublicEvents();
  window.scrollTo({ top:0, behavior:"instant" });
}

window.addEventListener("hashchange", route);
route();
