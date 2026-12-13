// CyberShield Complete — Content + Embedded YouTube Videos/Courses + Email/Password Auth + Per-user Isolation
const STORE_KEY = 'cybershield_complete_store';

// 1) Educational & Awareness Content Modules (محتوى تعليمي وتوعوي متكامل)
const CONTENT_MODULES = [
  {
    id: 101,
    category: 'الحسابات والهوية',
    level: 'أساسي',
    readTime: '5 دقائق',
    title: 'تأمين الحسابات وإدارة كلمات المرور والـ 2FA',
    summary: 'بناء خط دفاع أول قوي لحساباتك الأساسية بحيث لا يؤدي تسريب موقع واحد إلى اختراق بقية حساباتك.',
    points: [
      'استخدم كلمة مرور طويلة ومختلفة لكل حساب مع مدير كلمات مرور موثوق.',
      'فعّل المصادقة الثنائية (2FA) عبر تطبيق Authenticator بدلاً من الاعتماد على SMS وحدها.',
      'احتفظ برموز الاسترداد (Backup Codes) في مكان آمن ولا تشاركها مع أي شخص.'
    ],
    checklistTip: 'اجعل بريدك الإلكتروني الأساسي أول حساب تؤمّنه لأنه نقطة الاستعادة لمعظم الخدمات.'
  },
  {
    id: 102,
    category: 'مكافحة التصيد',
    level: 'أساسي',
    readTime: '6 دقائق',
    title: 'تشريح هجمات التصيد (Phishing) والروابط والرسائل الاحتيالية',
    summary: 'فهم الحيل النفسية والتقنية التي يعتمد عليها المهاجمون لخداع المستخدمين وسرقة بيانات الدخول.',
    points: [
      'لا تتصرف بدافع الاستعجال أو الخوف عند وصول رسالة تطلب تحديث حساب أو سداد فوري.',
      'افحص النطاق الحقيقي للرابط وتجنب النطاقات المتشابهة أو المختصرة غير الموثوقة.',
      'افتح المواقع والبنوك والمنصات من إشاراتك المحفوظة أو التطبيق الرسمي مباشرة.'
    ],
    checklistTip: 'وجود قفل الأمان أو HTTPS لا يعني أن الصفحة رسمية أو غير احتيالية.'
  },
  {
    id: 103,
    category: 'الشبكات والاتصال',
    level: 'متوسط',
    readTime: '6 دقائق',
    title: 'تأمين الشبكات المنزلية والواي فاي العام',
    summary: 'حماية حركة البيانات داخل شبكتك المحلية وتقليل مخاطر التنصت أو الدخول غير المصرح به.',
    points: [
      'غيّر كلمة مرور لوحة إدارة الراوتر وكلمة مرور شبكة Wi-Fi واجعلها قوية.',
      'استخدم تشفير WPA2/WPA3 وتجنب الشبكات المفتوحة عند إدخال بيانات حساسة.',
      'حدّث firmware الراوتر بانتظام وأنشئ شبكة ضيوف للزوار أو الأجهزة المؤقتة.'
    ],
    checklistTip: 'إذا اضطررت لاستخدام شبكة عامة، تجنب العمليات المالية وفعّل حماية إضافية.'
  },
  {
    id: 104,
    category: 'أمن الأجهزة والملفات',
    level: 'متوسط',
    readTime: '5 دقائق',
    title: 'الوقاية من البرمجيات الخبيثة وإدارة الصلاحيات والنسخ الاحتياطي',
    summary: 'خطوات عملية لحماية الحواسيب والهواتف من الملفات المشبوهة وفقدان البيانات.',
    points: [
      'حمّل البرامج والتطبيقات من مصادرها الرسمية وتحقق من الملفات قبل تشغيلها.',
      'راجع صلاحيات التطبيقات والتحديثات الأمنية للنظام والمتصفح بشكل دوري.',
      'طبّق قاعدة النسخ الاحتياطي للملفات المهمة حتى لا تفقد أعمالك عند أي عطل أو هجوم.'
    ],
    checklistTip: 'النسخ الاحتياطي المنتظم يحوّل الكارثة المحتملة إلى مجرد استعادة للملفات.'
  },
  {
    id: 105,
    category: 'الخصوصية الرقمية',
    level: 'أساسي',
    readTime: '5 دقائق',
    title: 'تقليص البصمة الرقمية وحماية البيانات الشخصية',
    summary: 'التحكم فيما تشاركه علناً وما تمنحه من أذونات للمنصات والخدمات اليومية.',
    points: [
      'راجع إعدادات الخصوصية في شبكات التواصل وحدّد من يرى منشوراتك ومعلوماتك.',
      'احذف الحسابات والتطبيقات القديمة التي لم تعد تستخدمها.',
      'تجنب نشر بيانات شخصية حساسة أو معلومات تكشف تفاصيل حساباتك أو موقعك باستمرار.'
    ],
    checklistTip: 'كل معلومة تنشرها أو تمنحها لصلاحية تطبيق قد تبقى متاحة لفترة أطول مما تتوقع.'
  },
  {
    id: 106,
    category: 'التطوير الآمن وقواعد البيانات',
    level: 'تطبيقي',
    readTime: '7 دقائق',
    title: 'أساسيات تأمين تطبيقات الويب وقواعد البيانات',
    summary: 'مبادئ عملية عند بناء المواقع وقواعد البيانات لتفادي الثغرات الشائعة وحماية البيانات.',
    points: [
      'تحقق من المدخلات وصلاحيات المستخدم على الخادم ولا تعتمد على التحقق في الواجهة فقط.',
      'استخدم الاستعلامات المجهزة (Prepared Statements) وتجنب دمج المدخلات مباشرة في SQL.',
      'احفظ كلمات المرور باستخدام خوارزميات تجزئة آمنة ولا تنشر بيانات الاتصال بالقاعدة في الكود العام.'
    ],
    checklistTip: 'مبدأ أقل صلاحية (Least Privilege) يحد من الأثر حتى لو تم الوصول إلى حساب معين.'
  }
];

// 2) Embedded YouTube Awareness Videos & Courses (فيديوهات توعية وكورسات من يوتيوب)
const MEDIA_ITEMS = [
  {
    id: 1,
    kind: 'awareness',
    kindLabel: 'فيديو توعية',
    track: 'التصيد والاحتيال',
    videoId: 'pJJCSIB-eao',
    title: 'التصيد عبر البريد الإلكتروني وكيف تتجنب الروابط المزيفة',
    summary: 'شرح عملي لكيفية اكتشاف رسائل التصيد والروابط الاحتيالية قبل الضغط عليها.',
    notes: 'افحص نطاق المرسل بدقة، ولا تعتمد على الاستعجال في الرسائل، وافتح الحساب من الموقع الرسمي.'
  },
  {
    id: 2,
    kind: 'awareness',
    kindLabel: 'فيديو توعية',
    track: 'التصيد والاحتيال',
    videoId: '6nFa5UJifnE',
    title: 'ببساطة.. التصيد الاحتيالي وحماية الحسابات',
    summary: 'توضيح مبسط لأساليب النصب الإلكتروني عبر الروابط المزيفة وكيفية تفادي الوقوع فيها.',
    notes: 'لا تشارك رموز التحقق (OTP) أو بيانات الدخول مع أي جهة عبر الروابط المرسلة في الرسائل.'
  },
  {
    id: 3,
    kind: 'awareness',
    kindLabel: 'فيديو توعية',
    track: 'السلوك الرقمي الآمن',
    videoId: 'EtlLiVk7wMk',
    title: 'التوعية الأمنية وسلوك المستخدم الآمن',
    summary: 'ممارسات يومية لحماية الحسابات والبيانات الشخصية وتقليل المخاطر الرقمية.',
    notes: 'استخدم كلمات مرور قوية ومختلفة وفعّل المصادقة الثنائية على حساباتك الأساسية.'
  },
  {
    id: 4,
    kind: 'course',
    kindLabel: 'كورس',
    track: 'مدخل الأمن السيبراني',
    videoId: 'Ry9aEptj_-I',
    title: 'كورس مقدمة في أمن المعلومات والأمن السيبراني (الدرس 1)',
    summary: 'بداية منظمة لفهم مفاهيم أمن المعلومات وأساسيات المجال باللغة العربية.',
    notes: 'تعرّف على الركائز الأساسية لحماية البيانات والمعلومات قبل الانتقال للتطبيق العملي.'
  },
  {
    id: 5,
    kind: 'course',
    kindLabel: 'كورس',
    track: 'مدخل الأمن السيبراني',
    videoId: '5BPXxgIyASY',
    title: 'كورس مقدمة في الأمن السيبراني — طبقات الحماية',
    summary: 'شرح طبقات الحماية الدفاعية وكيفية بناء منظومة أمان متدرجة.',
    notes: 'تعدد طبقات الحماية يقلل احتمالية اختراق النظام عند فشل طبقة واحدة.'
  },
  {
    id: 6,
    kind: 'course',
    kindLabel: 'كورس',
    track: 'أمن الشبكات',
    videoId: 'cXbpIQpPSPU',
    title: 'كورس أمن الحاسب والشبكات (المحاضرة 1)',
    summary: 'مدخل إلى أمن الشبكات والتشفير وتأمين البيانات أثناء النقل.',
    notes: 'فهم أساسيات الشبكات والتشفير ضروري لحماية الاتصالات والأنظمة.'
  }
];

// 3) Quizzes (اختبارات تقييمية)
const QUIZZES = [
  {
    id: 1, title: 'اختبار حماية الحسابات والمصادقة الثنائية', pass: 60,
    qs: [
      { q: 'ما أفضل ممارسة عند إنشاء كلمات مرور لحسابات متعددة؟', opts: ['استخدام كلمة مرور قوية ومختلفة لكل حساب', 'استخدام نفس كلمة المرور في كل مكان لتذكرها بسهولة', 'كتابة كلمة المرور في ملاحظة عامة'], ans: 0 },
      { q: 'أي وسيلة مصادقة ثنائية تُعد أكثر أماناً من رسائل SMS؟', opts: ['تطبيق مصادقة (Authenticator App)', 'عدم تفعيل 2FA', 'إرسال الرمز في رسالة عادية'], ans: 0 },
      { q: 'أين يُفضل حفظ رموز الاسترداد الاحتياطية (Backup Codes)؟', opts: ['في مكان آمن ومخصص بعيداً عن مشاركتها', 'إرسالها للآخرين', 'تركها بدون حماية'], ans: 0 }
    ]
  },
  {
    id: 2, title: 'اختبار كشف التصيد الإلكتروني والاحتيال', pass: 70,
    qs: [
      { q: 'وصلك رابط يدّعي تحديث حسابك بشكل عاجل؛ ما الخطوة الأسلم؟', opts: ['الدخول عبر الموقع أو التطبيق الرسمي مباشرة للتحقق', 'إدخال بياناتك فوراً لتفادي الإيقاف', 'إعادة إرسال الرابط'], ans: 0 },
      { q: 'هل وجود https في بداية الرابط يعني تلقائياً أن الموقع رسمي وغير مزيف؟', opts: ['لا، يعني فقط أن الاتصال مشفر وقد يُستخدم في مواقع أخرى', 'نعم دائماً', 'نعم في كل الأحوال'], ans: 0 },
      { q: 'إذا اتصل شخص مدعياً أنه من خدمة العملاء وطلب رمز OTP، ماذا تفعل؟', opts: ['لا تشارك الرمز أبداً وتتحقق عبر الرقم الرسمي المعتمد', 'تعطيه الرمز فوراً', 'تعطيه كلمة المرور'], ans: 0 }
    ]
  },
  {
    id: 3, title: 'اختبار أمن الشبكات وتأمين التطبيقات', pass: 70,
    qs: [
      { q: 'ما أول خطوة مهمة عند ضبط راوتر جديد؟', opts: ['تغيير كلمة المرور الافتراضية للوحة التحكم والشبكة', 'ترك الإعدادات الافتراضية كما هي', 'إلغاء كلمة مرور الواي فاي'], ans: 0 },
      { q: 'أين يجب التحقق من صحة المدخلات وصلاحيات المستخدم في مواقع الويب؟', opts: ['على الخادم (Server-side) بشكل أساسي', 'في المتصفح فقط', 'لا حاجة للتحقق'], ans: 0 }
    ]
  }
];

const BADGES = [
  { id: 1, name: 'خط الدفاع الأول', desc: 'إنشاء الحساب والبدء في المحتوى والفيديوهات.', xp: 50 },
  { id: 2, name: 'صائد التصيد', desc: 'الوصول إلى 120 نقطة خبرة في التوعية والكورسات.', xp: 120 },
  { id: 3, name: 'حارس الشبكة', desc: 'الوصول إلى 200 نقطة خبرة.', xp: 200 },
  { id: 4, name: 'درع CyberShield', desc: 'الوصول إلى 300 نقطة خبرة.', xp: 300 }
];

let appState = {
  mode: 'local',
  user: null,
  progress: [],
  results: [],
  tasks: [],
  notes: [],
  badges: [],
  logs: [],
  contentCategory: 'الكل',
  kindFilter: 'all'
};

function getStore() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return {
    users: [],
    progress: [],
    results: [],
    tasks: [],
    notes: [],
    badges: [],
    logs: [],
    activeUserId: null
  };
}

function saveStore(store) {
  localStorage.setItem(STORE_KEY, JSON.stringify(store));
}

function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(window.__toastT);
  window.__toastT = setTimeout(() => el.classList.remove('show'), 3000);
}

function simpleHash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16);
}

async function initBackendMode() {
  if (location.protocol === 'file:' || location.hostname.includes('github.io')) {
    appState.mode = 'local';
    return;
  }
  try {
    const res = await fetch('api/api.php?action=my_data');
    if (res.ok) {
      const data = await res.json();
      if (data && (data.status === 'ok' || data.status === 'guest')) {
        appState.mode = 'php';
        return;
      }
    }
  } catch (e) {}
  appState.mode = 'local';
}

function syncLocalUserState() {
  const store = getStore();
  const uid = store.activeUserId;
  const u = store.users.find(x => x.user_id === uid) || null;
  if (!u) {
    appState.user = null;
    appState.progress = [];
    appState.results = [];
    appState.tasks = [];
    appState.notes = [];
    appState.badges = [];
    appState.logs = [];
    return;
  }
  appState.user = { ...u };
  appState.progress = store.progress.filter(x => x.user_id === uid);
  appState.results = store.results.filter(x => x.user_id === uid);
  appState.tasks = store.tasks.filter(x => x.user_id === uid);
  appState.notes = store.notes.filter(x => x.user_id === uid);
  appState.badges = store.badges.filter(x => x.user_id === uid);
  appState.logs = store.logs.filter(x => x.user_id === uid);
}

async function refreshPhpState() {
  const res = await fetch('api/api.php?action=my_data');
  const data = await res.json();
  if (data.status === 'ok' && data.user) {
    appState.user = data.user;
    appState.progress = data.user_progress || [];
    appState.results = data.quiz_results || [];
    appState.tasks = data.user_tasks || [];
    appState.notes = data.user_notes || [];
    appState.badges = data.user_badges || [];
    appState.logs = data.audit_logs || [];
  } else {
    appState.user = null;
    appState.progress = [];
    appState.results = [];
    appState.tasks = [];
    appState.notes = [];
    appState.badges = [];
    appState.logs = [];
  }
}

function pushLocalLog(store, uid, action, detail) {
  store.logs.unshift({
    log_id: Date.now() + Math.floor(Math.random() * 99),
    user_id: uid,
    action_type: action,
    details: detail,
    created_at: new Date().toLocaleString('ar-EG')
  });
}

function checkLocalBadges(store, userObj) {
  BADGES.forEach(b => {
    if (userObj.xp_points >= b.xp) {
      const exists = store.badges.some(ub => ub.user_id === userObj.user_id && ub.badge_id === b.id);
      if (!exists) {
        store.badges.push({
          user_badge_id: Date.now() + b.id,
          user_id: userObj.user_id,
          badge_id: b.id,
          earned_at: new Date().toLocaleDateString('ar-EG')
        });
      }
    }
  });
}

async function handleAuthSubmit(email, password) {
  const cleanEmail = (email || '').trim().toLowerCase();
  const cleanPass = password || '';
  if (!cleanEmail || !cleanPass) {
    toast('أدخل البريد الإلكتروني وكلمة المرور.');
    return;
  }

  if (appState.mode === 'php') {
    const res = await fetch('api/api.php?action=auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: cleanEmail, password: cleanPass })
    });
    const data = await res.json();
    if (data.status === 'ok') {
      await refreshPhpState();
      renderAll();
      toast(`مرحباً ${appState.user.full_name}`);
    } else {
      toast(data.message || 'خطأ في تسجيل الدخول');
    }
    return;
  }

  const store = getStore();
  const passDigest = simpleHash(cleanPass);
  let u = store.users.find(x => x.email === cleanEmail);

  if (u) {
    if (u.pass_hash !== passDigest) {
      toast('كلمة المرور غير صحيحة لهذا الحساب.');
      return;
    }
    pushLocalLog(store, u.user_id, 'LOGIN', 'تسجيل دخول');
  } else {
    u = {
      user_id: Date.now(),
      full_name: cleanEmail.split('@')[0],
      email: cleanEmail,
      pass_hash: passDigest,
      xp_points: 50,
      created_at: new Date().toLocaleDateString('ar-EG')
    };
    store.users.push(u);
    store.tasks.push({
      task_id: Date.now() + 1,
      user_id: u.user_id,
      title: 'تفعيل المصادقة الثنائية على البريد الإلكتروني',
      priority: 'عالية',
      is_done: 0
    });
    store.notes.push({
      note_id: Date.now() + 2,
      user_id: u.user_id,
      title: 'نقطة بداية',
      content: 'عدم مشاركة رموز التحقق أو إعادة استخدام كلمات المرور.',
      updated_at: new Date().toLocaleString('ar-EG')
    });
    checkLocalBadges(store, u);
    pushLocalLog(store, u.user_id, 'REGISTER', 'إنشاء حساب جديد');
  }

  store.activeUserId = u.user_id;
  saveStore(store);
  syncLocalUserState();
  renderAll();
  toast(`تم الدخول بحساب ${u.email}`);
}

async function handleLogout() {
  if (appState.mode === 'php') {
    await fetch('api/api.php?action=logout');
    await refreshPhpState();
    renderAll();
    toast('تم تسجيل الخروج');
    return;
  }
  const store = getStore();
  store.activeUserId = null;
  saveStore(store);
  syncLocalUserState();
  renderAll();
  toast('تم تسجيل الخروج');
}

function requireLoggedIn() {
  if (appState.user) return true;
  toast('سجّل الدخول أولاً بالبريد وكلمة المرور لحفظ بياناتك الخاصة.');
  document.getElementById('authEmail')?.focus();
  return false;
}

async function completeItem(itemId) {
  if (!requireLoggedIn()) return;

  if (appState.mode === 'php') {
    await fetch('api/api.php?action=complete_module', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ module_id: itemId })
    });
    await refreshPhpState();
    renderAll();
    toast('تم حفظ الإتمام (+40 XP)');
    return;
  }

  const store = getStore();
  const uid = appState.user.user_id;
  const userObj = store.users.find(x => x.user_id === uid);
  const exists = store.progress.some(p => p.user_id === uid && p.module_id === itemId);
  if (!exists) {
    store.progress.push({
      progress_id: Date.now(),
      user_id: uid,
      module_id: itemId,
      is_completed: 1
    });
    userObj.xp_points += 40;
    checkLocalBadges(store, userObj);
    pushLocalLog(store, uid, 'COMPLETE_ITEM', `إتمام عنصر رقم ${itemId}`);
    saveStore(store);
    syncLocalUserState();
    renderAll();
    toast('تم حفظ الإتمام في حسابك (+40 XP)');
  } else {
    toast('مسجل كمكتمل في حسابك.');
  }
}

function openContentReader(modId) {
  const m = CONTENT_MODULES.find(x => x.id === modId);
  if (!m) return;
  const done = appState.progress.some(p => p.module_id === m.id && Number(p.is_completed) === 1);

  document.getElementById('detailTitle').textContent = m.title;
  document.getElementById('detailBody').innerHTML = `
    <div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.65rem;">
      <span class="tag" style="margin:0;">${m.category}</span>
      <span class="tag" style="margin:0;">${m.level}</span>
      <span class="tag" style="margin:0;">${m.readTime}</span>
    </div>
    <p style="margin:0 0 0.8rem;color:var(--text-main);">${m.summary}</p>
    <h4 style="margin:0 0 0.4rem;">النقاط الأساسية:</h4>
    <ul class="lesson-steps">
      ${m.points.map(pt => `<li>${pt}</li>`).join('')}
    </ul>
    <div class="tip-box"><strong>تنبيه عملي:</strong> ${m.checklistTip}</div>
    <div style="display:flex;justify-content:flex-end;gap:0.5rem;">
      <button class="btn btn-light" onclick="closeDetailModal()">إغلاق</button>
      <button class="btn btn-primary" onclick="completeItem(${m.id}); closeDetailModal();">${done ? '✓ مكتمل' : 'إتمام الدرس (+40 XP)'}</button>
    </div>
  `;
  document.getElementById('detailModal').classList.add('open');
}

function openBigPlayer(itemId) {
  const item = MEDIA_ITEMS.find(m => m.id === itemId);
  if (!item) return;
  const done = appState.progress.some(p => p.module_id === item.id && Number(p.is_completed) === 1);

  document.getElementById('detailTitle').textContent = item.title;
  document.getElementById('detailBody').innerHTML = `
    <div class="yt-frame-wrap">
      <iframe
        src="https://www.youtube.com/embed/${item.videoId}?rel=0"
        title="${item.title}"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowfullscreen>
      </iframe>
    </div>
    <p style="margin:0.8rem 0 0.35rem;font-size:0.93rem;color:var(--text-main);">${item.summary}</p>
    <div class="tip-box"><strong>ملخص تطبيقي:</strong> ${item.notes}</div>
    <div style="display:flex;justify-content:flex-end;gap:0.5rem;">
      <button class="btn btn-light" onclick="closeDetailModal()">إغلاق</button>
      <button class="btn btn-primary" onclick="completeItem(${item.id}); closeDetailModal();">${done ? '✓ مكتمل' : 'إتمام (+40 XP)'}</button>
    </div>
  `;
  document.getElementById('detailModal').classList.add('open');
}

function closeDetailModal() {
  document.getElementById('detailBody').innerHTML = '';
  document.getElementById('detailModal').classList.remove('open');
}

function renderContentSection() {
  const categories = ['الكل', ...new Set(CONTENT_MODULES.map(m => m.category))];
  const filterBar = document.getElementById('contentFilterBar');
  filterBar.innerHTML = categories.map(cat => `
    <button class="filter-btn ${appState.contentCategory === cat ? 'active' : ''}" data-c="${cat}">${cat}</button>
  `).join('');

  filterBar.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      appState.contentCategory = btn.dataset.c;
      renderContentSection();
    });
  });

  const list = appState.contentCategory === 'الكل'
    ? CONTENT_MODULES
    : CONTENT_MODULES.filter(m => m.category === appState.contentCategory);

  document.getElementById('contentList').innerHTML = list.map(m => {
    const done = appState.progress.some(p => p.module_id === m.id && Number(p.is_completed) === 1);
    return `
      <article class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;">
          <span class="tag" style="margin:0;">${m.category}</span>
          <span style="font-size:0.8rem;color:var(--text-muted);">${m.level} • ${m.readTime}</span>
        </div>
        <h3 style="margin:0.55rem 0 0.35rem;font-size:1.05rem;">${m.title}</h3>
        <p style="margin:0 0 0.65rem;font-size:0.9rem;color:var(--text-sub);">${m.summary}</p>
        <ul class="lesson-steps">
          ${m.points.map(pt => `<li>${pt}</li>`).join('')}
        </ul>
        <div class="tip-box">${m.checklistTip}</div>
        <div style="display:flex;justify-content:space-between;gap:0.5rem;">
          <button class="btn btn-light btn-sm" onclick="openContentReader(${m.id})">قراءة كاملة</button>
          <button class="btn btn-primary btn-sm" onclick="completeItem(${m.id})">${done ? '✓ مكتمل' : 'إتمام'}</button>
        </div>
      </article>
    `;
  }).join('');
}

function renderMediaSection() {
  const filterBar = document.getElementById('kindFilterBar');
  filterBar.innerHTML = `
    <button class="filter-btn ${appState.kindFilter === 'all' ? 'active' : ''}" data-k="all">الكل (${MEDIA_ITEMS.length})</button>
    <button class="filter-btn ${appState.kindFilter === 'awareness' ? 'active' : ''}" data-k="awareness">فيديوهات التوعية</button>
    <button class="filter-btn ${appState.kindFilter === 'course' ? 'active' : ''}" data-k="course">الكورسات</button>
  `;

  filterBar.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      appState.kindFilter = btn.dataset.k;
      renderMediaSection();
    });
  });

  const list = appState.kindFilter === 'all'
    ? MEDIA_ITEMS
    : MEDIA_ITEMS.filter(m => m.kind === appState.kindFilter);

  document.getElementById('mediaList').innerHTML = list.map(m => {
    const done = appState.progress.some(p => p.module_id === m.id && Number(p.is_completed) === 1);
    return `
      <article class="card vid-card">
        <div class="yt-card-frame">
          <iframe
            src="https://www.youtube.com/embed/${m.videoId}?rel=0"
            title="${m.title}"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
            loading="lazy">
          </iframe>
        </div>
        <div class="vid-body">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;">
              <span class="tag" style="margin:0;">${m.kindLabel}</span>
              <span style="font-size:0.78rem;color:var(--text-muted);">${m.track}</span>
            </div>
            <h3>${m.title}</h3>
            <p>${m.summary}</p>
          </div>
          <div style="display:flex;justify-content:space-between;gap:0.5rem;">
            <button class="btn btn-light btn-sm" onclick="openBigPlayer(${m.id})">عرض مكبّر</button>
            <button class="btn btn-primary btn-sm" onclick="completeItem(${m.id})">${done ? '✓ مكتمل' : 'إتمام'}</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function renderQuizSection() {
  const sel = document.getElementById('quizSelect');
  const currentVal = sel.value || '1';
  sel.innerHTML = QUIZZES.map(q => `<option value="${q.id}">${q.title}</option>`).join('');
  sel.value = currentVal;

  const quiz = QUIZZES.find(q => String(q.id) === String(sel.value)) || QUIZZES[0];
  document.getElementById('quizBox').innerHTML = quiz.qs.map((item, idx) => `
    <div style="padding:0.85rem 0;border-bottom:1px solid var(--line);">
      <div style="font-weight:700;margin-bottom:0.45rem;">${idx + 1}. ${item.q}</div>
      <div style="display:grid;gap:0.35rem;">
        ${item.opts.map((opt, oIdx) => `
          <label style="display:flex;align-items:center;gap:0.5rem;cursor:pointer;font-size:0.9rem;">
            <input type="radio" name="quiz_q_${idx}" value="${oIdx}">
            <span>${opt}</span>
          </label>
        `).join('')}
      </div>
    </div>
  `).join('');
}

async function submitQuizScore() {
  if (!requireLoggedIn()) return;
  const qid = Number(document.getElementById('quizSelect').value || 1);
  const quiz = QUIZZES.find(q => q.id === qid);
  let right = 0;
  quiz.qs.forEach((item, idx) => {
    const chosen = document.querySelector(`input[name="quiz_q_${idx}"]:checked`);
    if (chosen && Number(chosen.value) === item.ans) right++;
  });
  const pct = Math.round((right / quiz.qs.length) * 100);

  if (appState.mode === 'php') {
    await fetch('api/api.php?action=save_quiz', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quiz_id: qid, score: pct, percentage: pct })
    });
    await refreshPhpState();
  } else {
    const store = getStore();
    const uid = appState.user.user_id;
    const u = store.users.find(x => x.user_id === uid);
    store.results.unshift({
      result_id: Date.now(),
      user_id: uid,
      quiz_id: qid,
      score: pct,
      percentage: pct,
      attempted_at: new Date().toLocaleString('ar-EG')
    });
    u.xp_points += Math.round(pct / 3);
    checkLocalBadges(store, u);
    pushLocalLog(store, uid, 'QUIZ', `${quiz.title}: ${pct}%`);
    saveStore(store);
    syncLocalUserState();
  }

  const out = document.getElementById('quizResultText');
  out.style.display = 'block';
  out.textContent = `نتيجتك: ${pct}% (${pct >= quiz.pass ? 'ناجح' : 'بحاجة لإعادة المحاولة'})`;
  renderAll();
  toast('تم حفظ النتيجة في حسابك الخاص');
}

async function addUserTask(e) {
  e.preventDefault();
  if (!requireLoggedIn()) return;
  const title = document.getElementById('taskTitle').value.trim();
  const priority = document.getElementById('taskPriority').value;
  if (!title) return;

  if (appState.mode === 'php') {
    await fetch('api/api.php?action=add_task', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, priority })
    });
    await refreshPhpState();
  } else {
    const store = getStore();
    store.tasks.unshift({
      task_id: Date.now(),
      user_id: appState.user.user_id,
      title,
      priority,
      is_done: 0
    });
    pushLocalLog(store, appState.user.user_id, 'ADD_TASK', title);
    saveStore(store);
    syncLocalUserState();
  }
  document.getElementById('taskTitle').value = '';
  renderAll();
  toast('تمت إضافة المهمة');
}

async function toggleUserTask(taskId) {
  if (!requireLoggedIn()) return;
  if (appState.mode === 'php') {
    await fetch('api/api.php?action=toggle_task', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ task_id: taskId })
    });
    await refreshPhpState();
  } else {
    const store = getStore();
    const t = store.tasks.find(x => x.task_id === taskId && x.user_id === appState.user.user_id);
    if (t) t.is_done = t.is_done ? 0 : 1;
    saveStore(store);
    syncLocalUserState();
  }
  renderAll();
}

async function addUserNote(e) {
  e.preventDefault();
  if (!requireLoggedIn()) return;
  const title = document.getElementById('noteTitle').value.trim();
  const content = document.getElementById('noteBody').value.trim();
  if (!title || !content) return;

  if (appState.mode === 'php') {
    await fetch('api/api.php?action=add_note', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, tag: 'ملاحظة', content })
    });
    await refreshPhpState();
  } else {
    const store = getStore();
    store.notes.unshift({
      note_id: Date.now(),
      user_id: appState.user.user_id,
      title,
      content,
      updated_at: new Date().toLocaleString('ar-EG')
    });
    pushLocalLog(store, appState.user.user_id, 'ADD_NOTE', title);
    saveStore(store);
    syncLocalUserState();
  }
  document.getElementById('noteTitle').value = '';
  document.getElementById('noteBody').value = '';
  renderAll();
  toast('تم حفظ الملاحظة في حسابك');
}

function renderAuthAndPrivateArea() {
  const totalItems = CONTENT_MODULES.length + MEDIA_ITEMS.length;
  const box = document.getElementById('authBox');
  if (appState.user) {
    const doneCount = appState.progress.filter(p => Number(p.is_completed) === 1).length;
    const pct = Math.round((doneCount / totalItems) * 100);
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.4rem;">
        <span class="tag" style="margin:0;">حساب نشط</span>
        <button class="btn btn-light btn-sm" onclick="handleLogout()">تسجيل الخروج</button>
      </div>
      <h2 style="margin:0.2rem 0;">${appState.user.full_name}</h2>
      <p style="margin:0 0 0.75rem;font-size:0.86rem;">${appState.user.email} • <strong>${appState.user.xp_points} XP</strong></p>
      <div style="display:flex;justify-content:space-between;font-size:0.84rem;">
        <span>تقدمك في المحتوى والفيديوهات</span>
        <strong>${doneCount}/${totalItems} (${pct}%)</strong>
      </div>
      <div class="prog-track"><div class="prog-fill" style="width:${pct}%"></div></div>
      <div style="font-size:0.82rem;color:var(--text-sub);">بياناتك ومهامك وملاحظاتك خاصة بحسابك فقط.</div>
    `;
  } else {
    box.innerHTML = `
      <h2>تسجيل الدخول</h2>
      <p>أدخل بريدك الإلكتروني وكلمة المرور للوصول إلى مساحتك الخاصة (إن لم يكن لديك حساب سيتم إنشاؤه تلقائياً).</p>
      <form id="loginForm">
        <div class="form-row">
          <label for="authEmail">البريد الإلكتروني</label>
          <input id="authEmail" class="input" type="email" placeholder="example@domain.com" required>
        </div>
        <div class="form-row">
          <label for="authPassword">كلمة المرور</label>
          <input id="authPassword" class="input" type="password" placeholder="••••••••" required>
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%;">دخول</button>
      </form>
    `;
    document.getElementById('loginForm').addEventListener('submit', e => {
      e.preventDefault();
      handleAuthSubmit(
        document.getElementById('authEmail').value,
        document.getElementById('authPassword').value
      );
    });
  }

  const tEl = document.getElementById('tasksList');
  if (!appState.user) {
    tEl.innerHTML = '<p style="color:var(--text-muted);font-size:0.88rem;">سجّل الدخول لعرض مهامك الخاصة.</p>';
  } else if (!appState.tasks.length) {
    tEl.innerHTML = '<p style="color:var(--text-muted);font-size:0.88rem;">لا توجد مهام بعد.</p>';
  } else {
    tEl.innerHTML = appState.tasks.map(t => `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:0.55rem 0;border-bottom:1px solid var(--line);">
        <label style="display:flex;align-items:center;gap:0.5rem;cursor:pointer;font-size:0.9rem;">
          <input type="checkbox" ${Number(t.is_done) ? 'checked' : ''} onchange="toggleUserTask(${t.task_id})">
          <span style="${Number(t.is_done) ? 'text-decoration:line-through;color:var(--text-muted);' : ''}">${t.title}</span>
        </label>
        <span class="tag" style="margin:0;">${t.priority}</span>
      </div>
    `).join('');
  }

  const nEl = document.getElementById('notesList');
  if (!appState.user) {
    nEl.innerHTML = '<p style="color:var(--text-muted);font-size:0.88rem;">سجّل الدخول لعرض ملاحظاتك الخاصة.</p>';
  } else if (!appState.notes.length) {
    nEl.innerHTML = '<p style="color:var(--text-muted);font-size:0.88rem;">لا توجد ملاحظات بعد.</p>';
  } else {
    nEl.innerHTML = appState.notes.map(n => `
      <div class="card" style="padding:0.9rem;margin-bottom:0.65rem;">
        <strong style="display:block;margin-bottom:0.25rem;">${n.title}</strong>
        <p style="margin:0;font-size:0.88rem;color:var(--text-sub);">${n.content}</p>
      </div>
    `).join('');
  }

  const bEl = document.getElementById('badgesList');
  bEl.innerHTML = BADGES.map(b => {
    const earned = appState.user && appState.badges.some(ub => ub.badge_id === b.id);
    return `
      <div class="card" style="opacity:${earned ? '1' : '0.6'};">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <strong>${b.name}</strong>
          <span class="tag" style="margin:0;">${earned ? 'مكتسبة ✓' : b.xp + ' XP'}</span>
        </div>
        <p style="margin:0.4rem 0 0;font-size:0.86rem;color:var(--text-sub);">${b.desc}</p>
      </div>
    `;
  }).join('');

  const lEl = document.getElementById('logsList');
  if (!appState.user) {
    lEl.innerHTML = '<p style="color:var(--text-muted);font-size:0.88rem;">سجّل الدخول لعرض سجل نشاطك الخاص.</p>';
  } else if (!appState.logs.length) {
    lEl.innerHTML = '<p style="color:var(--text-muted);font-size:0.88rem;">لا توجد سجلات بعد.</p>';
  } else {
    lEl.innerHTML = appState.logs.map(l => `
      <div style="padding:0.45rem 0;border-bottom:1px solid var(--line);font-size:0.84rem;display:flex;justify-content:space-between;gap:0.5rem;">
        <span><strong>${l.action_type}:</strong> ${l.details}</span>
        <span style="color:var(--text-muted);">${l.created_at || ''}</span>
      </div>
    `).join('');
  }
}

function renderAll() {
  renderAuthAndPrivateArea();
  renderContentSection();
  renderMediaSection();
  renderQuizSection();
}

document.addEventListener('DOMContentLoaded', async () => {
  await initBackendMode();
  if (appState.mode === 'php') {
    await refreshPhpState();
  } else {
    syncLocalUserState();
  }

  renderAll();

  document.getElementById('quizSelect').addEventListener('change', renderQuizSection);
  document.getElementById('submitQuizBtn').addEventListener('click', submitQuizScore);
  document.getElementById('taskForm').addEventListener('submit', addUserTask);
  document.getElementById('noteForm').addEventListener('submit', addUserNote);

  document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.pane').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(tab.dataset.pane).classList.add('active');
    });
  });

  document.getElementById('detailModal').addEventListener('click', e => {
    if (e.target.id === 'detailModal') closeDetailModal();
  });
});
