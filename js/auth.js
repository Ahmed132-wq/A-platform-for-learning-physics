// ==========================================
// نظام المصادقة والأمان - السفير في الفيزياء
// ==========================================

const Auth = {
  // مفتاح التشفير
  SECRET: 'physics_safir_2024_secret_key',

  // تشفير كلمة المرور
  hash(password) {
    let hash = 0;
    const str = password + this.SECRET;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return Math.abs(hash).toString(16);
  },

  // الحسابات الافتراضية
  defaultUsers: [
    { id: 'teacher1', email: 'teacher@physics.com', password: '', name: 'أ. محمد عبدالله', role: 'teacher' },
    { id: 'assistant1', email: 'assistant@physics.com', password: '', name: 'أ. سارة أحمد', role: 'assistant' },
    { id: 'student1', email: 'student@physics.com', password: '', name: 'أحمد محمد', role: 'student' }
  ],

  // تهيئة النظام
  init() {
    if (!localStorage.getItem('physics_users')) {
      // تعيين كلمات مرور افتراضية مشفرة
      this.defaultUsers[0].password = this.hash('teacher123');
      this.defaultUsers[1].password = this.hash('assistant123');
      this.defaultUsers[2].password = this.hash('student123');
      localStorage.setItem('physics_users', JSON.stringify(this.defaultUsers));
    }
  },

  // الحصول على المستخدمين
  getUsers() {
    return JSON.parse(localStorage.getItem('physics_users') || '[]');
  },

  // حفظ المستخدمين
  saveUsers(users) {
    localStorage.setItem('physics_users', JSON.stringify(users));
  },

  // تسجيل الدخول
  login(email, password) {
    const users = this.getUsers();
    const hashedPassword = this.hash(password);
    const user = users.find(u => u.email === email && u.password === hashedPassword);
    
    if (user) {
      // إنشاء جلسة
      const session = {
        userId: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        loginTime: Date.now(),
        token: this.generateToken()
      };
      localStorage.setItem('physics_session', JSON.stringify(session));
      return { success: true, user: session };
    }
    return { success: false, error: 'البريد الإلكتروني أو كلمة المرور غير صحيحة' };
  },

  // إنشاء حساب جديد
  register(name, email, password, role = 'student') {
    const users = this.getUsers();
    
    // التحقق من وجود البريد
    if (users.find(u => u.email === email)) {
      return { success: false, error: 'البريد الإلكتروني مستخدم بالفعل' };
    }

    // التحقق من قوة كلمة المرور
    if (password.length < 6) {
      return { success: false, error: 'كلمة المرور يجب أن تكون 6 أحرف على الأقل' };
    }

    const newUser = {
      id: 'user_' + Date.now(),
      email: email,
      password: this.hash(password),
      name: name,
      role: role,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    this.saveUsers(users);

    return { success: true, message: 'تم إنشاء الحساب بنجاح' };
  },

  // تسجيل الخروج
  logout() {
    localStorage.removeItem('physics_session');
  },

  // التحقق من الجلسة
  getSession() {
    const session = localStorage.getItem('physics_session');
    if (!session) return null;
    
    const data = JSON.parse(session);
    // التحقق من صلاحية الجلسة (24 ساعة)
    if (Date.now() - data.loginTime > 24 * 60 * 60 * 1000) {
      this.logout();
      return null;
    }
    return data;
  },

  // التحقق من تسجيل الدخول
  isLoggedIn() {
    return this.getSession() !== null;
  },

  // التحقق من صلاحية المعلم أو المساعد
  isTeacher() {
    const session = this.getSession();
    return session && (session.role === 'teacher' || session.role === 'assistant');
  },

  // حماية الصفحة
  requireAuth(allowedRoles = ['teacher', 'assistant', 'student']) {
    const session = this.getSession();
    if (!session) {
      window.location.href = 'login.html';
      return false;
    }
    if (!allowedRoles.includes(session.role)) {
      alert('ليس لديك صلاحية للوصول لهذه الصفحة');
      if (session.role === 'teacher' || session.role === 'assistant') {
        window.location.href = 'admin.html';
      } else {
        window.location.href = 'dashboard.html';
      }
      return false;
    }
    return true;
  },

  // إنشاء رمز عشوائي
  generateToken() {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
  },

  // تغيير كلمة المرور
  changePassword(oldPassword, newPassword) {
    const session = this.getSession();
    if (!session) return { success: false, error: 'يجب تسجيل الدخول أولاً' };

    const users = this.getUsers();
    const userIndex = users.findIndex(u => u.id === session.userId);
    
    if (userIndex === -1) return { success: false, error: 'المستخدم غير موجود' };
    
    if (users[userIndex].password !== this.hash(oldPassword)) {
      return { success: false, error: 'كلمة المرور الحالية غير صحيحة' };
    }

    if (newPassword.length < 6) {
      return { success: false, error: 'كلمة المرور الجديدة يجب أن تكون 6 أحرف على الأقل' };
    }

    users[userIndex].password = this.hash(newPassword);
    this.saveUsers(users);

    return { success: true, message: 'تم تغيير كلمة المرور بنجاح' };
  }
};

// تهيئة النظام
Auth.init();
window.Auth = Auth;
