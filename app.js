/* MFL - Mood, Focus, League - Shared App Logic */

const MFL = {
  STORAGE_KEY: 'mfl_data',

  GRADES: ['5', '6', '7', '8'],

  GRADE_LABELS: {
    '5': '5. Sınıf',
    '6': '6. Sınıf',
    '7': '7. Sınıf',
    '8': '8. Sınıf'
  },

  SUBJECTS_BY_GRADE: {
    '5': ['Matematik', 'Türkçe', 'Fen Bilimleri', 'Sosyal Bilgiler', 'İngilizce', 'Din Kültürü', 'Bilişim Teknolojileri'],
    '6': ['Matematik', 'Türkçe', 'Fen Bilimleri', 'Sosyal Bilgiler', 'İngilizce', 'Din Kültürü', 'Bilişim Teknolojileri'],
    '7': ['Matematik', 'Türkçe', 'Fen Bilimleri', 'Sosyal Bilgiler', 'İngilizce', 'Din Kültürü', 'Bilişim Teknolojileri'],
    '8': ['Matematik', 'Türkçe', 'Fen Bilimleri', 'İnkılap Tarihi', 'İngilizce', 'Din Kültürü', 'Bilişim Teknolojileri']
  },

  MOODS: [
    { id: 'enerjik', label: 'Enerjik', emoji: '⚡', color: '#ffd700' },
    { id: 'mutlu', label: 'Mutlu', emoji: '😊', color: '#00d68f' },
    { id: 'yorgun', label: 'Yorgun', emoji: '😴', color: '#8888a0' },
    { id: 'stresli', label: 'Stresli', emoji: '😰', color: '#ff6b6b' },
    { id: 'odaksiz', label: 'Odaksız', emoji: '🌀', color: '#6c5ce7' },
    { id: 'motive', label: 'Motive', emoji: '🔥', color: '#ff8c00' }
  ],

  AI_TUTORS: [
    { id: 'matematik', name: 'Matematik AI', emoji: '📐', subject: 'Matematik', greeting: 'Merhaba! Matematik konusunda sana yardımcı olabilirim. Hangi konuda takıldın?' },
    { id: 'turkce', name: 'Türkçe AI', emoji: '📖', subject: 'Türkçe', greeting: 'Selam! Paragraf, dil bilgisi veya yazım konusunda sorularını bekliyorum.' },
    { id: 'fen', name: 'Fen AI', emoji: '🔬', subject: 'Fen Bilimleri', greeting: 'Merhaba! Fen bilimleri sorularında yanındayım. Ne öğrenmek istiyorsun?' },
    { id: 'sosyal', name: 'Sosyal AI', emoji: '🌍', subject: 'Sosyal Bilgiler', greeting: 'Selam! Tarih, coğrafya veya vatandaşlık konularında sorabilirsin.' },
    { id: 'ingilizce', name: 'İngilizce AI', emoji: '🇬🇧', subject: 'İngilizce', greeting: 'Hello! I can help you with English grammar, vocabulary and reading.' },
    { id: 'motivasyon', name: 'Motivasyon AI', emoji: '💪', subject: 'Genel', greeting: 'Hey! Bugün nasılsın? Çalışma motivasyonun düştüyse konuşabiliriz.' },
    { id: 'program', name: 'Program AI', emoji: '📅', subject: 'Planlama', greeting: 'Merhaba! Ders programı ve çalışma planı konusunda sana öneriler sunabilirim.' }
  ],

  LEAGUES: [
    { id: 'champions', name: 'Şampiyonlar Ligi', tier: 1, promote: 0, relegate: 3, champion: 1 },
    { id: 'europa', name: 'Avrupa Ligi', tier: 2, promote: 3, relegate: 3 },
    { id: 'conference', name: 'Konferans Ligi', tier: 3, promote: 3, relegate: 0 }
  ],

  LEAGUE_AI: {
    name: 'Lig Koçu AI',
    emoji: '🏆',
    greeting: 'Merhaba! Lig sıralaman, küme düşme/yükselme kuralları ve XP stratejileri hakkında sorularını yanıtlayabilirim.'
  },

  /* Ligde görünen sanal öğrenciler — her okul farklı karakterler alır, gerçek kayıt olunca silinir */
  LEAGUE_AI_POOL: [
    { name: 'Elif', surname: 'Demir', avatar: '👧', personality: 'Gece kuşu — gece en verimli' },
    { name: 'Can', surname: 'Öztürk', avatar: '👦', personality: 'Matematik dehası' },
    { name: 'Selin', surname: 'Arslan', avatar: '👩', personality: 'Paragraf ustası' },
    { name: 'Burak', surname: 'Yıldız', avatar: '🧑', personality: 'Fen deneyleri sever' },
    { name: 'Deniz', surname: 'Kaya', avatar: '🧒', personality: 'Sakin ve istikrarlı' },
    { name: 'Merve', surname: 'Ak', avatar: '👱‍♀️', personality: 'Türkçe kurallarını ezberlemiş' },
    { name: 'Emre', surname: 'Çelik', avatar: '👨', personality: 'Rekabetçi ruh' },
    { name: 'Ayşe', surname: 'Şahin', avatar: '👩‍🦱', personality: 'Sabah erken kalkan' },
    { name: 'Oğuz', surname: 'Tan', avatar: '👦🏻', personality: 'LGS odaklı çalışır' },
    { name: 'Zeynep', surname: 'Koç', avatar: '👧🏻', personality: 'Not tutmayı sever' },
    { name: 'Kerem', surname: 'Polat', avatar: '🧑‍🎓', personality: 'Hafta sonu maratoncu' },
    { name: 'Defne', surname: 'Eren', avatar: '👩‍🎓', personality: 'Motive modunun kraliçesi' },
    { name: 'Arda', surname: 'Güneş', avatar: '⚽', personality: 'Fen ve spor dengesi' },
    { name: 'Ece', surname: 'Yılmaz', avatar: '📚', personality: 'Kütüphane müdavimi' },
    { name: 'Baran', surname: 'Aydın', avatar: '🎮', personality: 'Ödül sistemiyle çalışır' },
    { name: 'İrem', surname: 'Bulut', avatar: '☁️', personality: 'Sosyal bilgiler tutkunu' },
    { name: 'Kaan', surname: 'Tekin', avatar: '🔥', personality: 'Streak avcısı' },
    { name: 'Sude', surname: 'Karaca', avatar: '🦋', personality: 'Hafif müzikle çalışır' },
    { name: 'Tolga', surname: 'Erdoğan', avatar: '🏀', personality: 'Kısa ama yoğun seanslar' },
    { name: 'Naz', surname: 'Özkan', avatar: '🌸', personality: 'İngilizce kelime avcısı' },
    { name: 'Berk', surname: 'Aslan', avatar: '🦁', personality: 'Zor soruları sever' },
    { name: 'Ceren', surname: 'Dağ', avatar: '⛰️', personality: 'Planlı çalışır' },
    { name: 'Doruk', surname: 'Şimşek', avatar: '⚡', personality: 'Enerjik modda üstün' },
    { name: 'Gizem', surname: 'Uçar', avatar: '✨', personality: 'Geometri uzmanı' },
    { name: 'Hakan', surname: 'Kurt', avatar: '🐺', personality: 'Gece 11\'den sonra aktif' },
    { name: 'Jale', surname: 'Özdemir', avatar: '🎨', personality: 'Görsel hafıza güçlü' },
    { name: 'Koray', surname: 'Yavuz', avatar: '🎯', personality: 'Hedef odaklı' },
    { name: 'Lara', surname: 'Çetin', avatar: '🌊', personality: 'Sakin ve düzenli' },
    { name: 'Mete', surname: 'Horoz', avatar: '🐓', personality: 'Sabah 6\'da çalışır' },
    { name: 'Nil', surname: 'Sarı', avatar: '🌟', personality: 'Yeni başlayan ama hızlı' },
    { name: 'Pelin', surname: 'Acar', avatar: '🎵', personality: 'Din Kültürü iyidir' },
    { name: 'Rüzgar', surname: 'Deniz', avatar: '🌬️', personality: 'İnkılap tarihi meraklısı' },
    { name: 'Sena', surname: 'Işık', avatar: '💡', personality: 'Bilişim ve kodlama' },
    { name: 'Tuna', surname: 'Bayrak', avatar: '🚩', personality: 'Haftalık plan yapar' },
    { name: 'Umut', surname: 'Sezer', avatar: '🌈', personality: 'Pozitif enerji' },
    { name: 'Yasemin', surname: 'Toprak', avatar: '🌿', personality: 'Off Day\'i bilir kullanır' }
  ],

  BOTS_PER_SCHOOL: 24,

  BADGES: [
    { id: 'ilk_adim', name: 'İlk Adım', emoji: '👣', desc: 'İlk çalışma seansını tamamla', check: (u, d) => d.sessions.filter(s => s.userId === u.id).length >= 1 },
    { id: 'saat_1', name: '1 Saat Ustası', emoji: '⏱️', desc: 'Toplam 1 saat çalış', check: (u, d) => MFL.getTotalStudySeconds(u.id, d) >= 3600 },
    { id: 'saat_10', name: '10 Saat Kahramanı', emoji: '🦸', desc: 'Toplam 10 saat çalış', check: (u, d) => MFL.getTotalStudySeconds(u.id, d) >= 36000 },
    { id: 'seri_3', name: '3 Gün Seri', emoji: '🔥', desc: '3 gün üst üste çalış', check: (u) => (u.streak || 0) >= 3 },
    { id: 'seri_7', name: 'Haftalık Savaşçı', emoji: '⚔️', desc: '7 gün seri yap', check: (u) => (u.streak || 0) >= 7 },
    { id: 'xp_500', name: 'XP Avcısı', emoji: '⭐', desc: '500 XP topla', check: (u) => (u.xp || 0) >= 500 },
    { id: 'xp_2000', name: 'XP Efsanesi', emoji: '🌟', desc: '2000 XP topla', check: (u) => (u.xp || 0) >= 2000 },
    { id: 'mood_10', name: 'Duygu Ustası', emoji: '😊', desc: '10 farklı mood ile çalış', check: (u, d) => new Set(d.sessions.filter(s => s.userId === u.id).map(s => s.mood)).size >= 5 },
    { id: 'konferans', name: 'Konferans Yolcusu', emoji: '🎯', desc: 'Konferans Ligi\'ne katıl', check: (u) => u.league === 'conference' || u.league === 'europa' || u.league === 'champions' },
    { id: 'avrupa', name: 'Avrupa Yıldızı', emoji: '⭐', desc: 'Avrupa Ligi\'ne yüksel', check: (u) => u.league === 'europa' || u.league === 'champions' },
    { id: 'sampiyon', name: 'Şampiyon Adayı', emoji: '🏆', desc: 'Şampiyonlar Ligi\'ne çık', check: (u) => u.league === 'champions' },
    { id: 'klan_uye', name: 'Klan Üyesi', emoji: '⚔️', desc: 'Bir klana katıl', check: (u) => !!u.clanId }
  ],

  EVENT_TYPES: [
    { id: 'sinav', label: 'Sınav', emoji: '📝' },
    { id: 'odev', label: 'Ödev', emoji: '📋' },
    { id: 'deneme', label: 'Deneme Sınavı', emoji: '📊' },
    { id: 'not', label: 'Kişisel Not', emoji: '📌' },
    { id: 'hatirlatici', label: 'Hatırlatıcı', emoji: '⏰' }
  ],

  getData() {
    const raw = localStorage.getItem(this.STORAGE_KEY);
    if (raw) {
      const data = JSON.parse(raw);
      // Eksik alanları tamamla
      if (!data.calendarEvents) data.calendarEvents = [];
      if (!data.offDays) data.offDays = [];
      if (!data.aiChats) data.aiChats = {};
      if (!data.teacherLinks) data.teacherLinks = [];
      if (!data.clanJoinRequests) data.clanJoinRequests = [];
      if (!data.badges) data.badges = {};
      if (!data.schoolLeagueBots) data.schoolLeagueBots = {};
      data.clans.forEach(c => { if (!c.joinCode) c.joinCode = MFL.generateClanCode(); });
      data.users.forEach(u => {
        if (u.role === 'teacher' && !u.teacherCode) u.teacherCode = MFL.generateTeacherCode();
        if (u.role === 'student' && !u.studentCode) u.studentCode = 'OGR-' + String(1000 + data.users.indexOf(u));
        if (u.role === 'student' && !u.league) u.league = 'conference';
        if (u.school && !u.schoolId) u.schoolId = u.school;
        if (!u.weeklyXp) u.weeklyXp = u.xp || 0;
        if (u.clanId) {
          const clan = data.clans.find(c => c.id === u.clanId);
          if (!clan || !clan.members.includes(u.username)) u.clanId = null;
        }
      });
      if (data.currentUser) {
        const fresh = data.users.find(u => u.id === data.currentUser.id);
        if (fresh) data.currentUser = fresh;
      }
      return data;
    }
    return this.initData();
  },

  saveData(data) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(data));
  },

  initData() {
    const data = {
      users: [],
      currentUser: null,
      sessions: [],
      calendarEvents: [],
      offDays: [],
      aiChats: {},
      teacherLinks: [],
      clanJoinRequests: [],
      badges: {},
      schoolLeagueBots: {},
      clans: [
        { id: 'clan1', joinCode: 'GRP-OWL01', name: 'Gece Kuşları', description: 'Gece geç saatlere kadar çalışanlar', logo: '🦉', visibility: 'open', members: [], creator: 'system' },
        { id: 'clan2', joinCode: 'GRP-LGS01', name: 'LGS Şampiyonları', description: '8. sınıf LGS hazırlık grubu', logo: '🏆', visibility: 'open', members: [], creator: 'system' },
        { id: 'clan3', joinCode: 'GRP-MAT01', name: 'Matematik Kahramanları', description: 'Matematik sevenler bir arada', logo: '📐', visibility: 'open', members: [], creator: 'system' },
        { id: 'clan4', joinCode: 'GRP-ELT01', name: 'Elit Çalışanlar', description: 'Sadece davet ile katılım', logo: '🔒', visibility: 'private', members: [], creator: 'system' }
      ],
      messages: {
        clan1: [{ sender: 'Sistem', text: 'Gece Kuşları klanına hoş geldiniz! 🦉', time: '00:00' }],
        clan2: [{ sender: 'Sistem', text: 'LGS yolunda birlikte başaracağız! 🏆', time: '00:00' }],
        clan3: [{ sender: 'Sistem', text: 'Matematik sorularını burada paylaşabilirsiniz.', time: '00:00' }],
        clan4: []
      },
      assignments: [],
      activeSession: null,
      streak: 0,
      xp: 0,
      currentLeague: 'conference'
    };
    this.saveData(data);
    return data;
  },

  getSubjectsForUser(user) {
    if (!user || !user.grade) return this.SUBJECTS_BY_GRADE['8'];
    return this.SUBJECTS_BY_GRADE[user.grade] || this.SUBJECTS_BY_GRADE['8'];
  },

  getCurrentUser() {
    const data = this.getData();
    if (!data.currentUser) return null;
    const fresh = data.users.find(u => u.id === data.currentUser.id);
    if (fresh) data.currentUser = fresh;
    return data.currentUser;
  },

  requireAuth(role) {
    const user = this.getCurrentUser();
    if (!user) {
      window.location.href = 'index.html';
      return null;
    }
    if (role && user.role !== role) {
      window.location.href = user.role === 'teacher' ? 'ogretmen.html' : 'ogrenci.html';
      return null;
    }
    return user;
  },

  generateTeacherCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = 'OGRT-';
    for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
    return code;
  },

  register({ name, surname, username, email, password, role, grade, school }) {
    const data = this.getData();
    if (data.users.find(u => u.email === email)) return { error: 'Bu e-posta zaten kayıtlı.' };
    if (data.users.find(u => u.username === username)) return { error: 'Bu kullanıcı adı alınmış.' };
    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(password)) {
      return { error: 'Şifre en az 8 karakter, büyük harf, küçük harf ve rakam içermeli.' };
    }
    if (role === 'student' && !grade) return { error: 'Lütfen sınıfınızı seçin.' };
    if (role === 'student' && !school) return { error: 'Lütfen okulunuzu seçin.' };

    const user = {
      id: 'user_' + Date.now(),
      name,
      surname,
      username,
      email,
      password,
      role,
      studentCode: role === 'student' ? 'OGR-' + String(1000 + data.users.filter(u => u.role === 'student').length) : null,
      teacherCode: role === 'teacher' ? this.generateTeacherCode() : null,
      linkedTeacherId: null,
      grade: role === 'student' ? grade : null,
      school: role === 'student' ? school : (school || ''),
      schoolId: role === 'student' ? school : null,
      avatar: role === 'student' ? '🎓' : '👨‍🏫',
      xp: 0,
      weeklyXp: 0,
      streak: 0,
      league: 'conference',
      clanId: null,
      badges: []
    };
    data.users.push(user);
    data.currentUser = user;
    if (role === 'student' && school) {
      this.ensureSchoolBots(school);
      this.removeBotOnStudentSignup(school, grade);
    }
    this.saveData(data);
    return { user };
  },

  login(email, password) {
    const data = this.getData();
    const user = data.users.find(u => u.email === email && u.password === password);
    if (!user) return { error: 'E-posta veya şifre hatalı.' };
    data.currentUser = user;
    this.saveData(data);
    return { user };
  },

  logout() {
    const data = this.getData();
    data.currentUser = null;
    this.saveData(data);
    window.location.href = 'index.html';
  },

  linkTeacher(studentUserId, teacherCode) {
    const data = this.getData();
    const teacher = data.users.find(u => u.role === 'teacher' && u.teacherCode === teacherCode.trim().toUpperCase());
    if (!teacher) return { error: 'Geçersiz öğretmen kodu. Kodu kontrol edin.' };

    const student = data.users.find(u => u.id === studentUserId);
    if (!student) return { error: 'Öğrenci bulunamadı.' };
    if (student.linkedTeacherId === teacher.id) return { error: 'Bu öğretmene zaten bağlısın.' };

    student.linkedTeacherId = teacher.id;
    const existing = data.teacherLinks.find(l => l.studentId === student.id && l.teacherId === teacher.id);
    if (!existing) {
      data.teacherLinks.push({ studentId: student.id, teacherId: teacher.id, linkedAt: new Date().toISOString() });
    }
    if (data.currentUser?.id === student.id) data.currentUser = student;
    this.saveData(data);
    return { success: true, teacherName: teacher.name + ' ' + teacher.surname };
  },

  getLinkedStudents(teacherId) {
    const data = this.getData();
    const links = data.teacherLinks.filter(l => l.teacherId === teacherId);
    return links.map(link => {
      const student = data.users.find(u => u.id === link.studentId);
      if (!student) return null;
      const sessions = data.sessions.filter(s => s.userId === student.id);
      const totalSeconds = sessions.reduce((sum, s) => sum + s.duration, 0);
      const subjects = {};
      sessions.forEach(s => { subjects[s.subject] = (subjects[s.subject] || 0) + Math.round(s.duration / 3600 * 10) / 10; });
      const moods = {};
      sessions.forEach(s => { if (s.mood) moods[s.mood] = (moods[s.mood] || 0) + 1; });
      const topMood = Object.entries(moods).sort((a, b) => b[1] - a[1])[0];
      const moodLabel = topMood ? this.MOODS.find(m => m.id === topMood[0])?.label || topMood[0] : '—';
      return {
        id: student.id,
        code: student.studentCode,
        name: student.name + ' ' + student.surname,
        grade: this.GRADE_LABELS[student.grade] || student.grade,
        totalHours: Math.round(totalSeconds / 3600 * 10) / 10,
        streak: student.streak || 0,
        topMood: moodLabel,
        subjects,
        sessions,
        xp: student.xp || 0
      };
    }).filter(Boolean);
  },

  generateClanCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = 'GRP-';
    for (let i = 0; i < 5; i++) code += chars[Math.floor(Math.random() * chars.length)];
    return code;
  },

  getSchoolName(schoolId) {
    const school = typeof BUYUKCEKMECE_SCHOOLS !== 'undefined' ? BUYUKCEKMECE_SCHOOLS.find(s => s.id === schoolId) : null;
    return school?.name || schoolId || '—';
  },

  ensureSchoolBots(schoolId) {
    if (!schoolId) return;
    const data = this.getData();
    if (!data.schoolLeagueBots) data.schoolLeagueBots = {};
    if (data.schoolLeagueBots[schoolId]?.length > 0) return;

    const pool = [...this.LEAGUE_AI_POOL];
    const seed = schoolId.split('').reduce((s, c) => s + c.charCodeAt(0), 0);
    const shuffled = pool.sort((a, b) => {
      const ha = (a.name + seed).split('').reduce((s, c) => s + c.charCodeAt(0), 0);
      const hb = (b.name + seed).split('').reduce((s, c) => s + c.charCodeAt(0), 0);
      return ha - hb;
    });

    const leagues = ['conference', 'europa', 'champions'];
    const grades = ['5', '6', '7', '8'];
    const xpRanges = { champions: [2800, 4800], europa: [1200, 2800], conference: [150, 1200] };
    const bots = [];
    let poolIdx = 0;

    grades.forEach(grade => {
      leagues.forEach(league => {
        const count = 2;
        const [min, max] = xpRanges[league];
        for (let i = 0; i < count; i++) {
          const char = shuffled[poolIdx % shuffled.length];
          poolIdx++;
          bots.push({
            id: 'aibot_' + schoolId + '_' + grade + '_' + league + '_' + i,
            name: char.name,
            surname: char.surname,
            displayName: char.name + ' ' + char.surname.charAt(0) + '.',
            avatar: char.avatar,
            personality: char.personality,
            schoolId,
            grade,
            league,
            weeklyXp: max - i * Math.floor((max - min) / 2) - Math.floor(Math.random() * 100),
            isBot: true
          });
        }
      });
    });

    data.schoolLeagueBots[schoolId] = bots.slice(0, this.BOTS_PER_SCHOOL);

    const existingStudents = data.users.filter(u =>
      u.role === 'student' && (u.schoolId === schoolId || u.school === schoolId)
    );
    existingStudents.forEach(s => this.removeBotOnStudentSignup(schoolId, s.grade, data));

    this.saveData(data);
  },

  removeBotOnStudentSignup(schoolId, grade, data) {
    data = data || this.getData();
    if (!data.schoolLeagueBots?.[schoolId]?.length) return;

    let idx = data.schoolLeagueBots[schoolId].findIndex(b => b.grade === grade);
    if (idx === -1) idx = 0;
    if (idx >= 0) data.schoolLeagueBots[schoolId].splice(idx, 1);
  },

  getSchoolLeague(schoolId, leagueId, grade) {
    if (!schoolId) return [];
    const data = this.getData();
    this.ensureSchoolBots(schoolId);

    const students = data.users.filter(u =>
      u.role === 'student' &&
      (u.schoolId === schoolId || u.school === schoolId) &&
      u.league === leagueId &&
      (!grade || u.grade === grade)
    );

    const bots = (data.schoolLeagueBots[schoolId] || [])
      .filter(b => b.league === leagueId && (!grade || b.grade === grade))
      .map(b => ({
        id: b.id,
        name: b.displayName || (b.name + ' ' + b.surname.charAt(0) + '.'),
        avatar: b.avatar,
        personality: b.personality,
        xp: b.weeklyXp || 0,
        isMe: false,
        isBot: true
      }));

    const all = [
      ...students.map(u => ({
        id: u.id,
        name: u.name + ' ' + u.surname.charAt(0) + '.',
        avatar: u.avatar || '🎓',
        personality: null,
        xp: u.weeklyXp || u.xp || 0,
        isMe: data.currentUser?.id === u.id,
        isBot: false
      })),
      ...bots
    ].sort((a, b) => b.xp - a.xp);

    return all.map((p, i) => ({ ...p, rank: i + 1 }));
  },

  getSchoolBotCount(schoolId) {
    const data = this.getData();
    return (data.schoolLeagueBots[schoolId] || []).length;
  },

  getTotalStudySeconds(userId, data) {
    data = data || this.getData();
    return data.sessions.filter(s => s.userId === userId).reduce((sum, s) => sum + s.duration, 0);
  },

  getWeeklyReport(userId) {
    const data = this.getData();
    const weekAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    const sessions = data.sessions.filter(s => s.userId === userId && new Date(s.date).getTime() > weekAgo);
    const totalSeconds = sessions.reduce((sum, s) => sum + s.duration, 0);
    const subjects = {};
    const moods = {};
    sessions.forEach(s => {
      subjects[s.subject] = (subjects[s.subject] || 0) + s.duration;
      if (s.mood) moods[s.mood] = (moods[s.mood] || 0) + 1;
    });
    const topSubject = Object.entries(subjects).sort((a, b) => b[1] - a[1])[0];
    const topMood = Object.entries(moods).sort((a, b) => b[1] - a[1])[0];
    return {
      totalHours: Math.round(totalSeconds / 3600 * 10) / 10,
      sessionCount: sessions.length,
      topSubject: topSubject ? topSubject[0] : '—',
      topMood: topMood ? (this.MOODS.find(m => m.id === topMood[0])?.label || topMood[0]) : '—',
      subjects
    };
  },

  getUnlockedBadges(user) {
    const data = this.getData();
    return this.BADGES.filter(b => b.check(user, data));
  },

  getClassmatesRanking(user) {
    const data = this.getData();
    if (!user.schoolId && !user.school) return [];
    return data.users
      .filter(u => u.role === 'student' && u.grade === user.grade && (u.schoolId === user.schoolId || u.school === user.schoolId))
      .map(u => ({ name: u.id === user.id ? 'Sen' : u.name + ' ' + u.surname.charAt(0) + '.', xp: u.xp || 0, grade: u.grade }))
      .sort((a, b) => b.xp - a.xp)
      .map((p, i) => ({ ...p, rank: i + 1 }));
  },

  joinClanByCode(joinCode, userId) {
    const data = this.getData();
    const code = joinCode.trim().toUpperCase();
    const clan = data.clans.find(c => c.joinCode?.toUpperCase() === code || c.id === joinCode);
    if (!clan) return { error: 'Geçersiz grup kodu. Kodu kontrol edin.' };
    return this.joinClan(clan.id, userId);
  },

  joinClan(clanId, userId) {
    const data = this.getData();
    const clan = data.clans.find(c => c.id === clanId);
    const user = data.users.find(u => u.id === userId);
    if (!clan || !user) return { error: 'Klan veya kullanıcı bulunamadı.' };
    if (user.clanId && user.clanId !== clanId) return { error: 'Önce mevcut klandan ayrılmalısın.' };
    if (clan.members.includes(user.username)) return { error: 'Zaten bu klanın üyesisin.' };

    if (clan.visibility === 'private') {
      const existing = data.clanJoinRequests.find(r => r.clanId === clanId && r.userId === userId && r.status === 'pending');
      if (existing) return { error: 'Katılma isteğin zaten bekliyor.' };
      data.clanJoinRequests.push({ clanId, userId, username: user.username, status: 'pending', date: new Date().toISOString() });
      this.saveData(data);
      return { success: true, pending: true, message: 'Katılma isteği gönderildi. Onay bekleniyor.' };
    }

    clan.members.push(user.username);
    user.clanId = clanId;
    if (data.currentUser?.id === userId) data.currentUser = user;
    if (!data.messages[clanId]) data.messages[clanId] = [];
    data.messages[clanId].push({
      sender: 'Sistem',
      text: `${user.name} klana katıldı! 👋`,
      time: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })
    });
    this.saveData(data);
    return { success: true, message: 'Klana başarıyla katıldın!' };
  },

  leaveClan(userId) {
    const data = this.getData();
    const user = data.users.find(u => u.id === userId);
    if (!user || !user.clanId) return { error: 'Herhangi bir klanda değilsin.' };
    const clan = data.clans.find(c => c.id === user.clanId);
    if (clan) clan.members = clan.members.filter(m => m !== user.username);
    user.clanId = null;
    if (data.currentUser?.id === userId) data.currentUser = user;
    this.saveData(data);
    return { success: true };
  },

  isOffDay(dateStr) {
    const data = this.getData();
    const user = this.getCurrentUser();
    if (!user) return false;
    return data.offDays.some(o => o.userId === user.id && o.date === dateStr);
  },

  addOffDay(dateStr) {
    const data = this.getData();
    const user = this.getCurrentUser();
    if (!user) return;
    if (data.offDays.some(o => o.userId === user.id && o.date === dateStr)) return { error: 'Bu gün zaten Off Day.' };
    data.offDays.push({ userId: user.id, date: dateStr });
    this.saveData(data);
    return { success: true };
  },

  removeOffDay(dateStr) {
    const data = this.getData();
    const user = this.getCurrentUser();
    if (!user) return;
    data.offDays = data.offDays.filter(o => !(o.userId === user.id && o.date === dateStr));
    this.saveData(data);
    return { success: true };
  },

  addCalendarEvent({ date, title, type, notes }) {
    const data = this.getData();
    const user = this.getCurrentUser();
    if (!user) return;
    const event = {
      id: 'evt_' + Date.now(),
      userId: user.id,
      date,
      title,
      type,
      notes: notes || '',
      createdAt: new Date().toISOString()
    };
    data.calendarEvents.push(event);
    this.saveData(data);
    return event;
  },

  getCalendarEvents(userId, year, month) {
    const data = this.getData();
    return data.calendarEvents.filter(e => {
      if (e.userId !== userId) return false;
      const d = new Date(e.date);
      return d.getFullYear() === year && d.getMonth() === month;
    });
  },

  getOffDays(userId, year, month) {
    const data = this.getData();
    return data.offDays.filter(o => {
      if (o.userId !== userId) return false;
      const d = new Date(o.date);
      return d.getFullYear() === year && d.getMonth() === month;
    });
  },

  getAIResponse(tutorId, message, user) {
    const tutor = this.AI_TUTORS.find(t => t.id === tutorId);
    const msg = message.toLowerCase();
    const grade = user?.grade || '8';

    const responses = {
      matematik: [
        { keys: ['üslü', 'uslu', 'kuvvet'], text: `${grade}. sınıf için üslü sayılarda taban ve üs kavramını hatırla. Örneğin 2³ = 2×2×2 = 8. Soruyu paylaşırsan adım adım çözeriz!` },
        { keys: ['denklem', 'x', 'bilinmeyen'], text: 'Denklem çözerken her iki tarafa aynı işlemi uygula. Önce x\'leri bir tarafa, sayıları diğer tarafa topla. Örnek bir soru yazabilir misin?' },
        { keys: ['kesir', 'payda'], text: 'Kesirlerde paydalar eşit değilse önce eşitle. Ortak payda bul, sonra payları topla veya çıkar.' },
        { keys: ['geometri', 'açı', 'üçgen'], text: 'Üçgende iç açılar toplamı 180°. Dik üçgende Pisagor: a² + b² = c². Hangi geometri konusundasın?' },
        { keys: ['lgs', 'sınav'], text: 'LGS matematikte çoktan seçmeli sorular hız ister. Önce kolay soruları çöz, zorları işaretle, sonra dön. Her gün 20 soru çözme alışkanlığı kazan!' }
      ],
      turkce: [
        { keys: ['paragraf', 'anlam'], text: 'Paragrafta önce soruyu oku, sonra paragrafı tara. Ana fikir genelde giriş veya sonuç cümlesinde olur. "Bu parçada anlatılmak istenen" sorularında tüm paragrafı özetle.' },
        { keys: ['yazım', 'imla', 'noktalama'], text: 'Yazım kurallarında "de" bağlacı ayrı, "-de" ekleri bitişik yazılır. "ki" bağlacı ayrı, "-ki" ekleri bitişik. Karıştırdığın kuralı yaz, açıklayayım.' },
        { keys: ['fiil', 'isim', 'sıfat'], text: 'Fiil: iş, oluş, hareket bildiren (koştu, yazıyor). İsim: varlık, kavram (kitap, sevgi). Sıfat: ismi niteleyen (güzel ev).' },
        { keys: ['lgs'], text: 'LGS Türkçe\'de paragraf ve dil bilgisi ağırlıklı. Günde 1 paragraf sorusu + 5 dil bilgisi sorusu çözmeni öneririm.' }
      ],
      fen: [
        { keys: ['hücre', 'hucre', 'canlı'], text: 'Hücre canlıların yapı taşıdır. Bitki hücresinde hücre duvarı ve kloroplast varken, hayvan hücresinde yoktur. Mitokondri enerji üretir.' },
        { keys: ['kuvvet', 'hareket', 'newton'], text: 'Kuvvet Newton (N) ile ölçülür. F = m × a (Kuvvet = kütle × ivme). Sürtünme kuvveti harekete zıt yöndedir.' },
        { keys: ['elektrik', 'devre', 'akım'], text: 'Basit devrede pil, iletken ve ampul olmalı. Seri bağlamada akım her yerde aynı, paralelde gerilim aynı kalır.' },
        { keys: ['madde', 'atom', 'element'], text: 'Maddenin halleri: katı, sıvı, gaz. Atomlar elementlerin yapı taşı. Periyodik tabloda elementler atom numarasına göre sıralanır.' }
      ],
      sosyal: [
        { keys: ['osmanlı', 'padişah', 'fatih'], text: 'Osmanlı\'da Fatih Sultan Mehmet 1453\'te İstanbul\'u fethetti. Bu, Orta Çağ\'ın sonu ve Yeni Çağ\'ın başlangıcı sayılır.' },
        { keys: ['coğrafya', 'cografya', 'iklim', 'harita'], text: 'Türkiye\'de 3 büyük iklim tipi var: Karadeniz (yağışlı), Akdeniz (yazları sıcak-kurak), İç Anadolu (karasal). Harita okumada ölçek önemli!' },
        { keys: ['inkılap', 'atatürk', 'cumhuriyet'], text: 'Cumhuriyet 29 Ekim 1923\'te ilan edildi. Atatürk\'ün inkılapları: harf devrimi, kılık kıyafet, eğitim birliği, kadın hakları.' }
      ],
      ingilizce: [
        { keys: ['tense', 'zaman', 'present', 'past'], text: 'Present Simple: genel doğrular (I play football). Present Continuous: şu an olan (I am playing). Past Simple: geçmiş (I played yesterday).' },
        { keys: ['vocabulary', 'kelime', 'word'], text: 'Yeni kelimeleri cümle içinde öğren. Günde 5 kelime hedefle. Flashcard kullan: İngilizce ön, Türkçe arka.' },
        { keys: ['grammar', 'dilbilgisi'], text: 'Temel cümle yapısı: Subject + Verb + Object (I eat apples). Soru: Do/Does + subject + verb? Olumsuz: don\'t/doesn\'t + verb.' }
      ],
      motivasyon: [
        { keys: ['yorgun', 'bıktım', 'sıkıldım', 'istemiyorum'], text: 'Yorgun hissetmen çok normal! 25 dakika çalış, 5 dakika mola ver (Pomodoro). Küçük adımlar büyük başarı getirir. Bugün sadece 1 ders yeterli bile olabilir. 💪' },
        { keys: ['stres', 'korku', 'endişe', 'kaygı'], text: 'Stres, önemsediğinin göstergesi. Derin nefes al: 4 saniye nefes al, 4 tut, 4 ver. Sınav bir gün, hayatın tamamı değil. Odaklan kontrol edebildiklerine.' },
        { keys: ['motivasyon', 'motive', 'başla'], text: 'Başlamak en zor kısım! 2 dakika kuralı: sadece 2 dakika çalışmayı dene. Genelde devam edersin. Hedefini küçült: "bugün 30 dk matematik" gibi.' }
      ],
      program: [
        { keys: ['program', 'plan', 'nasıl çalış'], text: `${grade}. sınıf için önerim: Hafta içi günde 2-3 ders, hafta sonu 4-5 ders. Zor dersleri enerjik olduğun saatlere koy. Off Day kullanmayı unutma!` },
        { keys: ['off day', 'tatil', 'dinlen'], text: 'Off Day kullanmak streak\'ini bozmaz! Haftada 1 gün dinlenmek verimliliği artırır. Takvimden Off Day butonuna basman yeterli.' },
        { keys: ['lgs', 'sınav'], text: 'LGS\'ye 8. sınıfta odaklan. Deneme sınavlarını takvime ekle. Eksik konuları tespit et, haftalık tekrar planı yap.' }
      ]
    };

    const pool = responses[tutorId] || [];
    for (const r of pool) {
      if (r.keys.some(k => msg.includes(k))) return r.text;
    }

    const defaults = {
      matematik: 'Matematik sorusunu veya konusunu yaz, sana yardımcı olayım! Denklem, kesir, geometri, üslü sayılar... hangisi?',
      turkce: 'Türkçe konusunu belirt: paragraf, dil bilgisi, yazım kuralları veya sözel mantık?',
      fen: 'Fen bilimleri hangi ünite? Hücre, kuvvet ve hareket, madde ve ısı, elektrik?',
      sosyal: 'Sosyal bilgiler veya İnkılap hangi konu? Tarih, coğrafya, vatandaşlık?',
      ingilizce: 'What do you need help with? Grammar, vocabulary, reading or writing?',
      motivasyon: 'Sana nasıl yardımcı olabilirim? Motivasyon, stres yönetimi veya çalışma alışkanlıkları hakkında konuşabiliriz.',
      program: 'Çalışma programın hakkında konuşalım! Kaç saat çalışmak istiyorsun, hangi dersler zor geliyor?'
    };

    return defaults[tutorId] || `${tutor?.subject || 'Bu'} konusunda sorularını bekliyorum!`;
  },

  saveAIMessage(tutorId, role, text) {
    const data = this.getData();
    const user = this.getCurrentUser();
    if (!user) return;
    const key = user.id + '_' + tutorId;
    if (!data.aiChats[key]) data.aiChats[key] = [];
    data.aiChats[key].push({ role, text, time: new Date().toISOString() });
    this.saveData(data);
  },

  getAIChat(tutorId) {
    const data = this.getData();
    const user = this.getCurrentUser();
    if (!user) return [];
    const key = user.id + '_' + tutorId;
    return data.aiChats[key] || [];
  },

  formatTime(seconds) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return [h, m, s].map(v => String(v).padStart(2, '0')).join(':');
  },

  getTodaySubjectTimes() {
    const data = this.getData();
    const user = this.getCurrentUser();
    const today = new Date().toDateString();
    const subjects = this.getSubjectsForUser(user);
    const times = {};
    subjects.forEach(s => { times[s] = 0; });
    data.sessions
      .filter(sess => sess.userId === user?.id && new Date(sess.date).toDateString() === today)
      .forEach(sess => { times[sess.subject] = (times[sess.subject] || 0) + sess.duration; });
    return times;
  },

  isTodayOffDay() {
    const today = new Date().toISOString().split('T')[0];
    return this.isOffDay(today);
  },

  startSession(subject, mood) {
    const data = this.getData();
    data.activeSession = { subject, mood, startedAt: Date.now(), elapsed: 0, userId: data.currentUser?.id };
    this.saveData(data);
    return data.activeSession;
  },

  stopSession() {
    const data = this.getData();
    if (!data.activeSession) return null;
    const elapsed = Math.floor((Date.now() - data.activeSession.startedAt) / 1000);
    const session = {
      id: 'sess_' + Date.now(),
      subject: data.activeSession.subject,
      mood: data.activeSession.mood,
      duration: elapsed,
      date: new Date().toISOString(),
      userId: data.currentUser?.id
    };
    data.sessions.push(session);
    const xpGain = Math.floor(elapsed / 60) * 10;
    if (data.currentUser) {
      const user = data.users.find(u => u.id === data.currentUser.id);
      if (user) {
        user.xp = (user.xp || 0) + xpGain;
        user.weeklyXp = (user.weeklyXp || 0) + xpGain;
        if (!user.streak) user.streak = 1;
        data.currentUser = user;
      }
    }
    data.activeSession = null;
    this.saveData(data);
    return { session, xpGain };
  },

  getActiveSession() {
    return this.getData().activeSession;
  },

  getLeagueAIResponse(message, user) {
    const msg = message.toLowerCase();
    const league = user.league || 'conference';
    const leagueName = this.LEAGUES.find(l => l.id === league)?.name || 'Konferans Ligi';

    if (msg.includes('küme') || msg.includes('düş') || msg.includes('yüksel')) {
      return `📋 Küme Kuralları:\n• Konferans: İlk 3 ⬆️ Avrupa'ya yükselir. Düşme YOK.\n• Avrupa: İlk 3 ⬆️ Şampiyonlar'a. Son 3 ⬇️ Konferans'a düşer.\n• Şampiyonlar: 1 Şampiyon 🏆 belirlenir. Son 3 ⬇️ Avrupa'ya düşer.\n\nŞu an ${leagueName}'ndesin!`;
    }
    if (msg.includes('xp') || msg.includes('puan')) {
      return 'XP kazanma: Her 1 dk çalışma = +10 XP. Ödev tamamlama = +50 XP. Seri bonusu = +25 XP/gün. Haftalık XP sıfırlanır, lig sıralaması buna göre belirlenir!';
    }
    if (msg.includes('sıra') || msg.includes('kaçıncı')) {
      const board = this.getSchoolLeague(user.schoolId || user.school, league, user.grade);
      const me = board.find(p => p.isMe);
      return me ? `Okul liginde ${me.rank}. sıradasın! (${me.xp} haftalık XP)` : 'Henüz sıralamaya giremedin. Çalışmaya başla!';
    }
    if (msg.includes('şampiyon')) {
      return 'Şampiyonlar Ligi\'nde sezon sonunda sadece 1 kişi Şampiyon olur! 🏆 En yüksek haftalık XP\'ye sahip olan. Son 3 kişi Avrupa Ligi\'ne düşer.';
    }
    return `Merhaba! ${leagueName}'ndesin. Küme düşme/yükselme, XP stratejisi veya sıralaman hakkında sorabilirsin.`;
  },

  renderNav(role) {
    const user = this.getCurrentUser();
    if (!user) return '';
    const path = location.pathname;
    const studentLinks = `
      <a href="ogrenci.html" class="${path.includes('ogrenci') ? 'active' : ''}">Ana Sayfa</a>
      <a href="takvim.html" class="${path.includes('takvim') ? 'active' : ''}">Takvim</a>
      <a href="lig.html" class="${path.includes('lig') ? 'active' : ''}">Lig</a>
      <a href="klan.html" class="${path.includes('klan') ? 'active' : ''}">Klan</a>
      <a href="rozetler.html" class="${path.includes('rozetler') ? 'active' : ''}">Rozetler</a>
    `;
    const teacherLinks = `
      <a href="ogretmen.html" class="${path.includes('ogretmen') ? 'active' : ''}">Panel</a>
      <a href="ogretmen.html#ogrenciler">Öğrenciler</a>
      <a href="ogretmen.html#odevler">Ödevler</a>
    `;
    return `
      <header class="page-header">
        <div class="logo">MFL<span>Mood · Focus · League</span></div>
        <nav class="nav-links">
          ${role === 'teacher' ? teacherLinks : studentLinks}
          <a href="#" onclick="MFL.logout(); return false;">Çıkış (${user.name})</a>
        </nav>
      </header>
    `;
  }
};
