// ==========================================
// السفير في الفيزياء - قاعدة البيانات
// ==========================================

const DB = {
  // تحميل وحفظ البيانات
  load: (key, def) => {
    try {
      const d = localStorage.getItem('physics_' + key);
      return d ? JSON.parse(d) : def;
    } catch { return def; }
  },
  save: (key, data) => localStorage.setItem('physics_' + key, JSON.stringify(data)),

  // البيانات الافتراضية
  defaults: {
    teacher: { name: 'أ. محمد عبدالله', email: 'teacher@school.com', phone: '0501234567', school: 'ثانوية الملك فهد' },
    
    classes: [
      { id: 'c1', name: 'أول ثانوي أ', grade: '10' },
      { id: 'c2', name: 'أول ثانوي ب', grade: '10' },
      { id: 'c3', name: 'ثاني ثانوي أ', grade: '11' },
      { id: 'c4', name: 'ثاني ثانوي ب', grade: '11' },
      { id: 'c5', name: 'ثالث ثانوي أ', grade: '12' },
      { id: 'c6', name: 'ثالث ثانوي ب', grade: '12' },
    ],

    students: [
      { id: 's1', name: 'أحمد محمد العتيبي', classId: 'c3', phone: '0551111111' },
      { id: 's2', name: 'خالد عبدالله الشهري', classId: 'c3', phone: '0552222222' },
      { id: 's3', name: 'محمد فهد القحطاني', classId: 'c3', phone: '0553333333' },
      { id: 's4', name: 'عبدالرحمن سالم', classId: 'c1', phone: '0554444444' },
      { id: 's5', name: 'فيصل ناصر الغامدي', classId: 'c5', phone: '0555555555' },
      { id: 's6', name: 'سعود خالد الحربي', classId: 'c1', phone: '0556666666' },
      { id: 's7', name: 'عبدالعزيز المالكي', classId: 'c5', phone: '0557777777' },
      { id: 's8', name: 'ماجد سعد الزهراني', classId: 'c3', phone: '0558888888' },
      { id: 's9', name: 'تركي فهد العنزي', classId: 'c4', phone: '0559999999' },
      { id: 's10', name: 'نايف سعيد الشمري', classId: 'c4', phone: '0550000000' },
    ],

    chapters: [
      { id: 'ch1', name: 'الميكانيكا', grade: '10', icon: '🎯' },
      { id: 'ch2', name: 'الحركة والقوة', grade: '10', icon: '🚀' },
      { id: 'ch3', name: 'الكهرباء الساكنة', grade: '11', icon: '⚡' },
      { id: 'ch4', name: 'التيار الكهربائي', grade: '11', icon: '🔌' },
      { id: 'ch5', name: 'الموجات', grade: '12', icon: '🌊' },
      { id: 'ch6', name: 'البصريات', grade: '12', icon: '💡' },
    ],

    lessons: [
      { id: 'l1', chapterId: 'ch1', title: 'قوانين نيوتن', duration: 45, content: 'شرح قوانين نيوتن الثلاثة للحركة' },
      { id: 'l2', chapterId: 'ch1', title: 'السرعة والتسارع', duration: 40, content: 'حساب السرعة والتسارع' },
      { id: 'l3', chapterId: 'ch3', title: 'الشحنة الكهربائية', duration: 45, content: 'مفهوم الشحنة وأنواعها' },
      { id: 'l4', chapterId: 'ch3', title: 'قانون كولوم', duration: 50, content: 'القوة بين الشحنات' },
      { id: 'l5', chapterId: 'ch5', title: 'خصائص الموجات', duration: 45, content: 'التردد والطول الموجي' },
    ],

    formulas: [
      { id: 'f1', name: 'قانون نيوتن الثاني', formula: 'F = ma', unit: 'N', chapter: 'الميكانيكا' },
      { id: 'f2', name: 'السرعة', formula: 'v = d/t', unit: 'm/s', chapter: 'الميكانيكا' },
      { id: 'f3', name: 'التسارع', formula: 'a = Δv/Δt', unit: 'm/s²', chapter: 'الميكانيكا' },
      { id: 'f4', name: 'الطاقة الحركية', formula: 'KE = ½mv²', unit: 'J', chapter: 'الميكانيكا' },
      { id: 'f5', name: 'قانون كولوم', formula: 'F = kq₁q₂/r²', unit: 'N', chapter: 'الكهرباء' },
      { id: 'f6', name: 'قانون أوم', formula: 'V = IR', unit: 'V', chapter: 'الكهرباء' },
      { id: 'f7', name: 'سرعة الموجة', formula: 'v = fλ', unit: 'm/s', chapter: 'الموجات' },
      { id: 'f8', name: 'طاقة الفوتون', formula: 'E = hf', unit: 'J', chapter: 'الفيزياء الحديثة' },
      { id: 'f9', name: 'أينشتاين', formula: 'E = mc²', unit: 'J', chapter: 'الفيزياء الحديثة' },
    ],

    quizzes: [
      { id: 'q1', title: 'اختبار قوانين نيوتن', chapterId: 'ch1', type: 'quiz', maxScore: 10, duration: 15 },
      { id: 'q2', title: 'اختبار الكهرباء', chapterId: 'ch3', type: 'midterm', maxScore: 20, duration: 30 },
      { id: 'q3', title: 'اختبار نهائي', chapterId: 'ch1', type: 'final', maxScore: 50, duration: 60 },
    ],

    grades: [],
    attendance: [],
    announcements: [
      { id: 'a1', title: 'موعد الاختبار', content: 'الاختبار النهائي يوم الأحد', date: '2024-12-20', priority: 'high' },
    ]
  },

  // تهيئة
  init() {
    if (!localStorage.getItem('physics_initialized')) {
      Object.keys(this.defaults).forEach(k => this.save(k, this.defaults[k]));
      localStorage.setItem('physics_initialized', '1');
    }
  },

  // CRUD للطلاب
  getStudents: () => DB.load('students', DB.defaults.students),
  addStudent(s) {
    const list = DB.getStudents();
    s.id = 's' + Date.now();
    list.push(s);
    DB.save('students', list);
    return s;
  },
  updateStudent(id, data) {
    const list = DB.getStudents();
    const i = list.findIndex(s => s.id === id);
    if (i > -1) { list[i] = {...list[i], ...data}; DB.save('students', list); }
  },
  deleteStudent(id) {
    DB.save('students', DB.getStudents().filter(s => s.id !== id));
  },

  // الصفوف
  getClasses: () => DB.load('classes', DB.defaults.classes),
  
  // الفصول والدروس
  getChapters: () => DB.load('chapters', DB.defaults.chapters),
  addChapter(ch) {
    const list = DB.getChapters();
    ch.id = 'ch' + Date.now();
    list.push(ch);
    DB.save('chapters', list);
    return ch;
  },
  updateChapter(id, data) {
    const list = DB.getChapters();
    const i = list.findIndex(c => c.id === id);
    if (i > -1) { list[i] = {...list[i], ...data}; DB.save('chapters', list); }
  },
  deleteChapter(id) {
    DB.save('chapters', DB.getChapters().filter(c => c.id !== id));
    // حذف الدروس المرتبطة
    DB.save('lessons', DB.getLessons().filter(l => l.chapterId !== id));
  },
  getLessons: () => DB.load('lessons', DB.defaults.lessons),
  addLesson(l) {
    const list = DB.getLessons();
    l.id = 'l' + Date.now();
    list.push(l);
    DB.save('lessons', list);
    return l;
  },
  updateLesson(id, data) {
    const list = DB.getLessons();
    const i = list.findIndex(l => l.id === id);
    if (i > -1) { list[i] = {...list[i], ...data}; DB.save('lessons', list); }
  },
  deleteLesson(id) {
    DB.save('lessons', DB.getLessons().filter(l => l.id !== id));
  },

  // القوانين
  getFormulas: () => DB.load('formulas', DB.defaults.formulas),
  addFormula(f) {
    const list = DB.getFormulas();
    f.id = 'f' + Date.now();
    list.push(f);
    DB.save('formulas', list);
    return f;
  },
  deleteFormula(id) {
    DB.save('formulas', DB.getFormulas().filter(f => f.id !== id));
  },

  // الاختبارات
  getQuizzes: () => DB.load('quizzes', DB.defaults.quizzes),
  addQuiz(q) {
    const list = DB.getQuizzes();
    q.id = 'q' + Date.now();
    list.push(q);
    DB.save('quizzes', list);
    return q;
  },

  // الدرجات
  getGrades: () => DB.load('grades', []),
  addGrade(g) {
    const list = DB.getGrades();
    g.id = 'g' + Date.now();
    g.date = new Date().toISOString().split('T')[0];
    // تحديث إذا موجود
    const i = list.findIndex(x => x.studentId === g.studentId && x.quizId === g.quizId);
    if (i > -1) list[i] = g; else list.push(g);
    DB.save('grades', list);
  },
  getStudentGrades(studentId) {
    return DB.getGrades().filter(g => g.studentId === studentId);
  },

  // الحضور
  getAttendance: () => DB.load('attendance', []),
  recordAttendance(classId, date, records) {
    const list = DB.getAttendance();
    records.forEach(r => {
      const i = list.findIndex(a => a.studentId === r.studentId && a.date === date);
      if (i > -1) list[i] = {...r, classId, date};
      else list.push({id: 'at' + Date.now() + Math.random(), classId, date, ...r});
    });
    DB.save('attendance', list);
  },
  getClassAttendance(classId, date) {
    return DB.getAttendance().filter(a => a.classId === classId && a.date === date);
  },

  // الإعلانات
  getAnnouncements: () => DB.load('announcements', DB.defaults.announcements),
  addAnnouncement(a) {
    const list = DB.getAnnouncements();
    a.id = 'a' + Date.now();
    a.date = new Date().toISOString().split('T')[0];
    list.unshift(a);
    DB.save('announcements', list);
    return a;
  },
  deleteAnnouncement(id) {
    DB.save('announcements', DB.getAnnouncements().filter(a => a.id !== id));
  },

  // المعلم
  getTeacher: () => DB.load('teacher', DB.defaults.teacher),
  saveTeacher: (t) => DB.save('teacher', t),

  // إعادة تعيين
  reset() {
    localStorage.clear();
    this.init();
    location.reload();
  },

  // تصدير/استيراد
  export() {
    const data = {};
    Object.keys(this.defaults).forEach(k => data[k] = this.load(k, this.defaults[k]));
    return JSON.stringify(data, null, 2);
  },
  import(json) {
    try {
      const data = JSON.parse(json);
      Object.keys(data).forEach(k => this.save(k, data[k]));
      return true;
    } catch { return false; }
  }
};

DB.init();
window.DB = DB;
