// ==========================================
// السفير في الفيزياء - API Service
// ==========================================

const API = {
  baseURL: (window.__APP_CONFIG__?.API_BASE_URL) || 'http://localhost:5000/api',
  token: null,

  // Initialize - load token from storage
  init() {
    this.token = localStorage.getItem('physics_token');
    return this;
  },

  // Set auth token
  setToken(token) {
    this.token = token;
    if (token) {
      localStorage.setItem('physics_token', token);
    } else {
      localStorage.removeItem('physics_token');
    }
  },

  // Get headers
  getHeaders() {
    const headers = { 'Content-Type': 'application/json' };
    if (this.token) {
      headers['Authorization'] = `Bearer ${this.token}`;
    }
    return headers;
  },

  // Generic request handler
  async request(endpoint, options = {}) {
    try {
      const url = `${this.baseURL}${endpoint}`;
      const config = {
        headers: this.getHeaders(),
        ...options
      };

      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        // Handle 401 - redirect to login
        if (response.status === 401) {
          this.setToken(null);
          localStorage.removeItem('physics_user');
          window.location.href = 'login.html';
          return;
        }
        throw new Error(data.error || 'حدث خطأ في الطلب');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  },

  // GET request
  get(endpoint) {
    return this.request(endpoint, { method: 'GET' });
  },

  // POST request
  post(endpoint, body) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(body)
    });
  },

  // PUT request
  put(endpoint, body) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(body)
    });
  },

  // DELETE request
  delete(endpoint) {
    return this.request(endpoint, { method: 'DELETE' });
  },

  // ==========================================
  // Auth endpoints
  // ==========================================
  auth: {
    async login(email, password) {
      const data = await API.post('/auth/login', { email, password });
      if (data.token) {
        API.setToken(data.token);
        localStorage.setItem('physics_user', JSON.stringify(data.user));
      }
      return data;
    },

    async register(name, email, password, role = 'STUDENT') {
      const data = await API.post('/auth/register', { name, email, password, role });
      if (data.token) {
        API.setToken(data.token);
        localStorage.setItem('physics_user', JSON.stringify(data.user));
      }
      return data;
    },

    logout() {
      API.setToken(null);
      localStorage.removeItem('physics_user');
      window.location.href = 'login.html';
    },

    getMe() {
      return API.get('/auth/me');
    },

    changePassword(currentPassword, newPassword) {
      return API.post('/auth/change-password', { currentPassword, newPassword });
    },

    // Get current user from storage
    getCurrentUser() {
      const user = localStorage.getItem('physics_user');
      return user ? JSON.parse(user) : null;
    },

    // Check if logged in
    isLoggedIn() {
      return !!API.token && !!this.getCurrentUser();
    },

    // Check if teacher/admin
    isTeacher() {
      const user = this.getCurrentUser();
      return user && ['ADMIN', 'TEACHER'].includes(user.role);
    },

    // Require auth - redirect if not logged in
    requireAuth(allowedRoles = ['ADMIN', 'TEACHER', 'STUDENT']) {
      if (!this.isLoggedIn()) {
        window.location.href = 'login.html';
        return false;
      }
      const user = this.getCurrentUser();
      if (!allowedRoles.includes(user.role)) {
        alert('ليس لديك صلاحية للوصول لهذه الصفحة');
        window.location.href = user.role === 'STUDENT' ? 'dashboard.html' : 'admin.html';
        return false;
      }
      return true;
    }
  },


  // ==========================================
  // Users endpoints
  // ==========================================
  users: {
    getAll(params = {}) {
      const query = new URLSearchParams(params).toString();
      return API.get(`/users${query ? '?' + query : ''}`);
    },
    getById(id) {
      return API.get(`/users/${id}`);
    },
    create(userData) {
      return API.post('/users', userData);
    },
    update(id, userData) {
      return API.put(`/users/${id}`, userData);
    },
    delete(id) {
      return API.delete(`/users/${id}`);
    }
  },

  // ==========================================
  // Classes endpoints
  // ==========================================
  classes: {
    getAll() {
      return API.get('/classes');
    },
    getById(id) {
      return API.get(`/classes/${id}`);
    },
    create(classData) {
      return API.post('/classes', classData);
    },
    update(id, classData) {
      return API.put(`/classes/${id}`, classData);
    },
    delete(id) {
      return API.delete(`/classes/${id}`);
    },
    getStudents(id) {
      return API.get(`/classes/${id}/students`);
    }
  },

  // ==========================================
  // Chapters endpoints
  // ==========================================
  chapters: {
    getAll(grade) {
      return API.get(`/chapters${grade ? '?grade=' + grade : ''}`);
    },
    getById(id) {
      return API.get(`/chapters/${id}`);
    },
    create(chapterData) {
      return API.post('/chapters', chapterData);
    },
    update(id, chapterData) {
      return API.put(`/chapters/${id}`, chapterData);
    },
    delete(id) {
      return API.delete(`/chapters/${id}`);
    }
  },

  // ==========================================
  // Lessons endpoints
  // ==========================================
  lessons: {
    getAll(params = {}) {
      const query = new URLSearchParams(params).toString();
      return API.get(`/lessons${query ? '?' + query : ''}`);
    },
    getById(id) {
      return API.get(`/lessons/${id}`);
    },
    create(lessonData) {
      return API.post('/lessons', lessonData);
    },
    update(id, lessonData) {
      return API.put(`/lessons/${id}`, lessonData);
    },
    delete(id) {
      return API.delete(`/lessons/${id}`);
    }
  },

  // ==========================================
  // Quizzes endpoints
  // ==========================================
  quizzes: {
    getAll(params = {}) {
      const query = new URLSearchParams(params).toString();
      return API.get(`/quizzes${query ? '?' + query : ''}`);
    },
    getById(id) {
      return API.get(`/quizzes/${id}`);
    },
    create(quizData) {
      return API.post('/quizzes', quizData);
    },
    update(id, quizData) {
      return API.put(`/quizzes/${id}`, quizData);
    },
    delete(id) {
      return API.delete(`/quizzes/${id}`);
    },
    addQuestion(quizId, questionData) {
      return API.post(`/quizzes/${quizId}/questions`, questionData);
    },
    deleteQuestion(quizId, questionId) {
      return API.delete(`/quizzes/${quizId}/questions/${questionId}`);
    },
    start(quizId) {
      return API.post(`/quizzes/${quizId}/start`, {});
    },
    submit(quizId, answers) {
      return API.post(`/quizzes/${quizId}/submit`, { answers });
    },
    getResult(quizId) {
      return API.get(`/quizzes/${quizId}/result`);
    }
  },

  // ==========================================
  // Grades endpoints
  // ==========================================
  grades: {
    getAll(params = {}) {
      const query = new URLSearchParams(params).toString();
      return API.get(`/grades${query ? '?' + query : ''}`);
    },
    getStudentGrades(studentId) {
      return API.get(`/grades/student/${studentId}`);
    },
    create(gradeData) {
      return API.post('/grades', gradeData);
    },
    update(id, gradeData) {
      return API.put(`/grades/${id}`, gradeData);
    },
    delete(id) {
      return API.delete(`/grades/${id}`);
    }
  },

  // ==========================================
  // Attendance endpoints
  // ==========================================
  attendance: {
    getByClass(classId, date) {
      return API.get(`/attendance/class/${classId}?date=${date}`);
    },
    getByStudent(studentId) {
      return API.get(`/attendance/student/${studentId}`);
    },
    record(classId, date, records) {
      return API.post('/attendance', { classId, date, records });
    },
    update(id, status, notes) {
      return API.put(`/attendance/${id}`, { status, notes });
    }
  },

  // ==========================================
  // Chat (Newton AI) endpoints
  // ==========================================
  chat: {
    getHistory(lessonId) {
      return API.get(`/chat/history${lessonId ? '?lessonId=' + lessonId : ''}`);
    },
    sendMessage(message, lessonId) {
      return API.post('/chat/message', { message, lessonId });
    },
    clearHistory() {
      return API.delete('/chat/history');
    }
  }
};

// Initialize API
API.init();
window.API = API;
