// ==========================================
// نظام الثيم - السفير في الفيزياء
// ==========================================

const Theme = {
  // الحصول على الثيم الحالي
  get() {
    return localStorage.getItem('physics_theme') || 'dark';
  },

  // تعيين الثيم
  set(theme) {
    localStorage.setItem('physics_theme', theme);
    this.apply(theme);
  },

  // تطبيق الثيم
  apply(theme) {
    const root = document.documentElement;
    const body = document.body;
    
    if (theme === 'light') {
      root.classList.add('light-mode');
      root.setAttribute('data-theme', 'light');
      body.classList.add('light-mode');
    } else {
      root.classList.remove('light-mode');
      root.setAttribute('data-theme', 'dark');
      body.classList.remove('light-mode');
    }
    
    // تحديث أيقونة الزر
    const toggleBtn = document.getElementById('themeToggle');
    if (toggleBtn) {
      toggleBtn.innerHTML = theme === 'light' ? '🌙' : '☀️';
      toggleBtn.title = theme === 'light' ? 'الوضع الليلي' : 'الوضع النهاري';
    }
  },

  // تبديل الثيم
  toggle() {
    const current = this.get();
    const newTheme = current === 'dark' ? 'light' : 'dark';
    this.set(newTheme);
  },

  // تهيئة
  init() {
    this.apply(this.get());
  }
};

// تهيئة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', () => Theme.init());
Theme.init();

window.Theme = Theme;
