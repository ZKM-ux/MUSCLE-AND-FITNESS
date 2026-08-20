/* Shared header & footer markup, injected into every page.
   Works from file:// with no build step or fetch() calls. */

const SITE_HEADER_HTML = `
<div class="container header-inner">
  <a href="index.html" class="logo">
    <svg class="logo-mark" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="24" cy="24" r="22" stroke="url(#lg1)" stroke-width="2"/>
      <path d="M12 30V18M12 24h6M18 30V18M30 30V18h5.5a3.5 3.5 0 1 1 0 7H30M36 30l-3-5" stroke="url(#lg2)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      <defs>
        <linearGradient id="lg1" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop stop-color="#f2d879"/><stop offset="1" stop-color="#a9842a"/>
        </linearGradient>
        <linearGradient id="lg2" x1="0" y1="0" x2="40" y2="12" gradientUnits="userSpaceOnUse">
          <stop stop-color="#ff4d57"/><stop offset="1" stop-color="#d4af37"/>
        </linearGradient>
      </defs>
    </svg>
    <span class="logo-text">
      <span data-ar="بناء<span class=&quot;accent&quot;>ولياقة</span>" data-en="BINAA<span class=&quot;accent&quot;>FITNESS</span>" data-html="true"></span>
      <small data-ar="نادي رجالي متكامل" data-en="MEN'S FITNESS CLUB">نادي رجالي متكامل</small>
    </span>
  </a>

  <nav class="nav" id="mainNav">
    <a href="index.html" data-page="home" data-ar="الرئيسية" data-en="Home">الرئيسية</a>
    <a href="branches.html" data-page="branches" data-ar="الفروع" data-en="Branches">الفروع</a>
    <a href="plans.html" data-page="plans" data-ar="الباقات" data-en="Plans">الباقات</a>
    <a href="trainers.html" data-page="trainers" data-ar="المدربون" data-en="Trainers">المدربون</a>
    <a href="gallery.html" data-page="gallery" data-ar="المعرض" data-en="Gallery">المعرض</a>
    <a href="about.html" data-page="about" data-ar="من نحن" data-en="About">من نحن</a>
    <a href="faq.html" data-page="faq" data-ar="الأسئلة الشائعة" data-en="FAQ">الأسئلة الشائعة</a>
    <a href="contact.html" data-page="contact" data-ar="تواصل معنا" data-en="Contact">تواصل معنا</a>
  </nav>

  <div class="header-actions">
    <div class="lang-switch" id="langSwitch">
      <button type="button" data-lang="ar">AR</button>
      <button type="button" data-lang="en">EN</button>
    </div>
    <a href="plans.html" class="btn btn-gold btn-sm" data-ar="اشترك الآن" data-en="Join Now">اشترك الآن</a>
    <button class="burger" id="burgerBtn" aria-label="menu">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
    </button>
  </div>
</div>

<div class="mobile-nav" id="mobileNav">
  <div class="mobile-nav-panel">
    <button class="mobile-nav-close" id="mobileNavClose">&times;</button>
    <a href="index.html" data-ar="الرئيسية" data-en="Home">الرئيسية</a>
    <a href="branches.html" data-ar="الفروع" data-en="Branches">الفروع</a>
    <a href="plans.html" data-ar="الباقات" data-en="Plans">الباقات</a>
    <a href="trainers.html" data-ar="المدربون" data-en="Trainers">المدربون</a>
    <a href="gallery.html" data-ar="المعرض" data-en="Gallery">المعرض</a>
    <a href="about.html" data-ar="من نحن" data-en="About">من نحن</a>
    <a href="faq.html" data-ar="الأسئلة الشائعة" data-en="FAQ">الأسئلة الشائعة</a>
    <a href="contact.html" data-ar="تواصل معنا" data-en="Contact">تواصل معنا</a>
    <a href="admin/login.html" data-ar="دخول الإدارة" data-en="Admin Login">دخول الإدارة</a>
  </div>
</div>
`;

const SITE_FOOTER_HTML = `
<div class="container">
  <div class="footer-grid">
    <div>
      <a href="index.html" class="logo" style="margin-bottom:16px;">
        <svg class="logo-mark" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="24" cy="24" r="22" stroke="url(#fg1)" stroke-width="2"/>
          <path d="M12 30V18M12 24h6M18 30V18M30 30V18h5.5a3.5 3.5 0 1 1 0 7H30M36 30l-3-5" stroke="url(#fg2)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
          <defs>
            <linearGradient id="fg1" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse"><stop stop-color="#f2d879"/><stop offset="1" stop-color="#a9842a"/></linearGradient>
            <linearGradient id="fg2" x1="0" y1="0" x2="40" y2="12" gradientUnits="userSpaceOnUse"><stop stop-color="#ff4d57"/><stop offset="1" stop-color="#d4af37"/></linearGradient>
          </defs>
        </svg>
        <span class="logo-text">
          <span data-ar="بناء<span class=&quot;accent&quot;>ولياقة</span>" data-en="BINAA<span class=&quot;accent&quot;>FITNESS</span>" data-html="true"></span>
        </span>
      </a>
      <p data-ar="نادٍ رياضي رجالي متكامل بفروع في منطقة جازان، يجمع بين الأجهزة الحديثة والتدريب الاحترافي في بيئة ملتزمة بالأنظمة السعودية." data-en="A full men's fitness club with branches across the Jazan region, combining modern equipment and professional coaching in an environment compliant with Saudi regulations.">نادٍ رياضي رجالي متكامل بفروع في منطقة جازان.</p>
      <div class="footer-social">
        <a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24" fill="none" stroke="#d4af37" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1"/></svg></a>
        <a href="#" aria-label="Twitter"><svg viewBox="0 0 24 24" fill="none" stroke="#d4af37" stroke-width="1.8"><path d="M22 5.8c-.7.3-1.5.5-2.3.6.8-.5 1.4-1.3 1.7-2.3-.8.5-1.7.8-2.6 1a4 4 0 0 0-6.9 3.7A11.5 11.5 0 0 1 3.4 4.6a4 4 0 0 0 1.2 5.4c-.6 0-1.2-.2-1.7-.5 0 2 1.4 3.6 3.2 4a4 4 0 0 1-1.8.1 4 4 0 0 0 3.7 2.8A8 8 0 0 1 2 18.4a11.4 11.4 0 0 0 6.3 1.8c7.5 0 11.7-6.4 11.7-11.9v-.5c.8-.6 1.5-1.3 2-2.1Z"/></svg></a>
        <a href="#" aria-label="Snapchat"><svg viewBox="0 0 24 24" fill="none" stroke="#d4af37" stroke-width="1.8"><path d="M12 3c3 0 5 2.2 5 5.3 0 1.6-.1 2.7.3 3.4.4.6 1.4.9 2.2 1-.1.9-1.2 1.4-2 1.7-.4.2-.5.4-.4.8.3.9 1.4 1.4 2.4 1.6-.2.7-1.6 1.1-2.6 1.2-.6 0-.9.2-1.3.6-.9.9-1.9 1.4-3.6 1.4s-2.7-.5-3.6-1.4c-.4-.4-.7-.6-1.3-.6-1 0-2.4-.5-2.6-1.2 1-.2 2.1-.7 2.4-1.6.1-.4 0-.6-.4-.8-.8-.3-1.9-.8-2-1.7.8-.1 1.8-.4 2.2-1 .4-.7.3-1.8.3-3.4C7 5.2 9 3 12 3Z"/></svg></a>
      </div>
    </div>
    <div>
      <h4 data-ar="روابط سريعة" data-en="Quick Links">روابط سريعة</h4>
      <div class="footer-links">
        <a href="branches.html" data-ar="الفروع" data-en="Branches">الفروع</a>
        <a href="plans.html" data-ar="الباقات والأسعار" data-en="Plans & Pricing">الباقات والأسعار</a>
        <a href="trainers.html" data-ar="المدربون" data-en="Trainers">المدربون</a>
        <a href="faq.html" data-ar="الأسئلة الشائعة" data-en="FAQ">الأسئلة الشائعة</a>
      </div>
    </div>
    <div>
      <h4 data-ar="الشركة" data-en="Company">الشركة</h4>
      <div class="footer-links">
        <a href="about.html" data-ar="من نحن" data-en="About Us">من نحن</a>
        <a href="contact.html" data-ar="تواصل معنا" data-en="Contact">تواصل معنا</a>
        <a href="admin/login.html" data-ar="دخول الإدارة" data-en="Admin Login">دخول الإدارة</a>
        <a href="#" data-ar="الشروط والأحكام" data-en="Terms & Conditions">الشروط والأحكام</a>
        <a href="#" data-ar="سياسة الخصوصية" data-en="Privacy Policy">سياسة الخصوصية</a>
      </div>
    </div>
    <div>
      <h4 data-ar="تواصل" data-en="Contact">تواصل</h4>
      <div class="footer-links">
        <a href="tel:+966500000000" dir="ltr">+966 50 000 0000</a>
        <a href="mailto:info@binaa-fitness.sa">info@binaa-fitness.sa</a>
        <span data-ar="منطقة جازان، المملكة العربية السعودية" data-en="Jazan Region, Saudi Arabia">منطقة جازان، المملكة العربية السعودية</span>
      </div>
    </div>
  </div>
  <div class="footer-bottom">
    <span data-ar="© 2026 بناء ولياقة. جميع الحقوق محفوظة. سجل تجاري رقم: 0000000000" data-en="© 2026 Binaa Fitness. All rights reserved. C.R. No: 0000000000">© 2026 بناء ولياقة. جميع الحقوق محفوظة.</span>
    <span data-ar="الرقم الضريبي: 300000000000003 — منتج متوافق مع أنظمة هيئة الزكاة والضريبة والجمارك" data-en="VAT No: 300000000000003 — Built in line with ZATCA regulations">الرقم الضريبي: 300000000000003</span>
  </div>
</div>
`;

function injectPartials(){
  const headerEl = document.getElementById('site-header');
  const footerEl = document.getElementById('site-footer');
  if(headerEl) headerEl.innerHTML = SITE_HEADER_HTML;
  if(footerEl) footerEl.innerHTML = SITE_FOOTER_HTML;

  // active nav link
  const page = document.body.getAttribute('data-page');
  if(page){
    document.querySelectorAll(`.nav a[data-page="${page}"]`).forEach(a=>a.classList.add('active'));
  }

  // mobile nav toggle
  const burger = document.getElementById('burgerBtn');
  const mobileNav = document.getElementById('mobileNav');
  const mobileClose = document.getElementById('mobileNavClose');
  if(burger && mobileNav){
    burger.addEventListener('click', ()=> mobileNav.classList.add('open'));
    mobileClose.addEventListener('click', ()=> mobileNav.classList.remove('open'));
    mobileNav.addEventListener('click', (e)=>{ if(e.target === mobileNav) mobileNav.classList.remove('open'); });
  }
}
