/* Bilingual toggle (AR default / EN). Arabic-first RTL, no page reload. */

const BinaaI18n = {
  STORAGE_KEY: 'binaa-lang',

  getLang(){
    return localStorage.getItem(this.STORAGE_KEY) || 'ar';
  },

  setLang(lang){
    localStorage.setItem(this.STORAGE_KEY, lang);
    this.apply();
  },

  apply(){
    const lang = this.getLang();
    const isAr = lang === 'ar';

    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', isAr ? 'rtl' : 'ltr');

    document.querySelectorAll('[data-ar]').forEach(el=>{
      const val = isAr ? el.getAttribute('data-ar') : (el.getAttribute('data-en') || el.getAttribute('data-ar'));
      if(el.hasAttribute('data-html')){
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });

    document.querySelectorAll('[data-ar-placeholder]').forEach(el=>{
      const val = isAr ? el.getAttribute('data-ar-placeholder') : (el.getAttribute('data-en-placeholder') || '');
      el.setAttribute('placeholder', val);
    });

    document.querySelectorAll('.lang-switch button').forEach(btn=>{
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });
  },

  bind(){
    document.querySelectorAll('.lang-switch').forEach(group=>{
      group.addEventListener('click', (e)=>{
        const btn = e.target.closest('button[data-lang]');
        if(!btn) return;
        this.setLang(btn.getAttribute('data-lang'));
      });
    });
  }
};
