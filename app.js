// Tartil App Core Engine - 0'dan Mükemmel Mantık

const STORAGE_KEYS = {
  MEMORIZED_IDS: 'tartil_memorized_ids',
  PRAYER_HISTORY: 'tartil_prayer_history',
  READ_COUNTS: 'tartil_read_counts',
  LAST_READ: 'tartil_last_read',
  SETTINGS: 'tartil_settings'
};

let appState = {
  memorizedIds: [],
  prayerHistory: [],
  readCounts: {},
  lastRead: {},
  selectedPrayerGroup: 'sabah',
  selectedPrayerItem: 'sabah_sunnet',
  selectedLengthPref: 'kisa',
  activeTab: 'tab-rehber',
  activeEzberFilter: 'all',
  currentRecommendation: null,
  
  settings: {
    theme: 'dark',
    accentColor: '#d4af37',
    arabicSize: '1.7rem',
    textSize: '0.88rem',
    arabicFont: "'Scheherazade New', serif"
  }
};

// App Initialization
document.addEventListener('DOMContentLoaded', () => {
  try {
    loadState();
    applySettings();
    renderPrayerGroups();
    renderSurahLibrary();
    updateStatsAndHistory();
    setupEventListeners();
    updateSettingsUI();
    generateAndShowRecommendation();

    // PWA Service Worker Registration
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js')
        .then(reg => console.log('[Service Worker] Aktif:', reg.scope))
        .catch(err => console.error('[Service Worker] Hata:', err));
    }
  } catch (err) {
    console.error("App init error:", err);
  }
});

// Load state synchronously from localStorage
function loadState() {
  const savedMemorized = localStorage.getItem(STORAGE_KEYS.MEMORIZED_IDS);
  if (savedMemorized !== null) {
    try { appState.memorizedIds = JSON.parse(savedMemorized); } catch(e){}
  } else {
    // Default 14 short surahs
    appState.memorizedIds = SURAH_DATA.filter(s => s.isDefaultMemorized).map(s => s.id);
    saveMemorizedState();
  }

  const savedHistory = localStorage.getItem(STORAGE_KEYS.PRAYER_HISTORY);
  if (savedHistory !== null) {
    try { appState.prayerHistory = JSON.parse(savedHistory); } catch(e){}
  }

  const savedCounts = localStorage.getItem(STORAGE_KEYS.READ_COUNTS);
  if (savedCounts !== null) {
    try { appState.readCounts = JSON.parse(savedCounts); } catch(e){}
  }

  const savedLastRead = localStorage.getItem(STORAGE_KEYS.LAST_READ);
  if (savedLastRead !== null) {
    try { appState.lastRead = JSON.parse(savedLastRead); } catch(e){}
  }

  const savedSettings = localStorage.getItem(STORAGE_KEYS.SETTINGS);
  if (savedSettings !== null) {
    try { appState.settings = { ...appState.settings, ...JSON.parse(savedSettings) }; } catch(e){}
  }
}

function saveMemorizedState() {
  localStorage.setItem(STORAGE_KEYS.MEMORIZED_IDS, JSON.stringify(appState.memorizedIds));
}

function saveHistoryAndCounts() {
  localStorage.setItem(STORAGE_KEYS.PRAYER_HISTORY, JSON.stringify(appState.prayerHistory));
  localStorage.setItem(STORAGE_KEYS.READ_COUNTS, JSON.stringify(appState.readCounts));
  localStorage.setItem(STORAGE_KEYS.LAST_READ, JSON.stringify(appState.lastRead));
}

function saveSettings() {
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(appState.settings));
}

// Apply Settings & Accent Color
function applySettings() {
  const root = document.documentElement;

  document.documentElement.setAttribute('data-theme', appState.settings.theme);
  document.body.setAttribute('data-theme', appState.settings.theme);
  
  const btnToggle = document.getElementById('btnThemeToggle');
  if (btnToggle) {
    btnToggle.textContent = appState.settings.theme === 'dark' ? '🌙' : '☀️';
  }

  const color = appState.settings.accentColor || '#d4af37';
  const borderRgba = hexToRgba(color, 0.4);

  root.style.setProperty('--primary-gold', color);
  root.style.setProperty('--border-gold', borderRgba);
  root.style.setProperty('--text-gold', color);

  document.body.style.setProperty('--primary-gold', color);
  document.body.style.setProperty('--border-gold', borderRgba);
  document.body.style.setProperty('--text-gold', color);

  root.style.setProperty('--arabic-font-size', appState.settings.arabicSize);
  root.style.setProperty('--text-font-size', appState.settings.textSize);
  root.style.setProperty('--font-arabic-family', appState.settings.arabicFont);

  saveSettings();
}

function hexToRgba(hex, alpha) {
  let c;
  if (/^#([A-Fa-f0-9]{3}){1,2}$/.test(hex)) {
    c = hex.substring(1).split('');
    if (c.length === 3) c = [c[0], c[0], c[1], c[1], c[2], c[2]];
    c = '0x' + c.join('');
    return 'rgba(' + [(c >> 16) & 255, (c >> 8) & 255, c & 255].join(',') + ',' + alpha + ')';
  }
  return hex;
}

// Render Prayer Group & Sub Chips
function renderPrayerGroups() {
  const container = document.getElementById('prayerGroupChips');
  if (!container) return;

  container.innerHTML = PRAYER_GROUPS.map(g => `
    <button class="prayer-chip ${g.id === appState.selectedPrayerGroup ? 'active' : ''}" data-group="${g.id}">
      <span>${g.icon}</span> ${g.name}
    </button>
  `).join('');

  renderSubChips();
}

function renderSubChips() {
  const container = document.getElementById('prayerSubChips');
  if (!container) return;

  const currentGroup = PRAYER_GROUPS.find(g => g.id === appState.selectedPrayerGroup) || PRAYER_GROUPS[0];
  
  container.innerHTML = currentGroup.items.map(item => `
    <button class="sub-chip ${item.id === appState.selectedPrayerItem ? 'active' : ''}" data-item="${item.id}">
      ${item.name}
    </button>
  `).join('');
}

// Event Listeners
function setupEventListeners() {
  // Navigation
  document.querySelectorAll('.bottom-nav .nav-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');
      switchTab(targetTab);
    });
  });

  // Prayer Group Select
  document.getElementById('prayerGroupChips').addEventListener('click', (e) => {
    const chip = e.target.closest('.prayer-chip');
    if (!chip) return;
    const groupId = chip.getAttribute('data-group');
    appState.selectedPrayerGroup = groupId;
    const group = PRAYER_GROUPS.find(g => g.id === groupId);
    if (group && group.items.length > 0) {
      appState.selectedPrayerItem = group.items[0].id;
    }
    renderPrayerGroups();
    generateAndShowRecommendation();
  });

  // Prayer Sub Item Select
  document.getElementById('prayerSubChips').addEventListener('click', (e) => {
    const chip = e.target.closest('.sub-chip');
    if (!chip) return;
    appState.selectedPrayerItem = chip.getAttribute('data-item');
    renderSubChips();
    generateAndShowRecommendation();
  });

  // Length Chips
  document.querySelectorAll('.length-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.length-chip').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      appState.selectedLengthPref = btn.getAttribute('data-length');
      generateAndShowRecommendation();
    });
  });

  // Color Palette Picker (Including Pink)
  document.getElementById('colorPalette').addEventListener('click', (e) => {
    const dot = e.target.closest('.color-dot');
    if (!dot) return;
    document.querySelectorAll('#colorPalette .color-dot').forEach(d => d.classList.remove('active'));
    dot.classList.add('active');
    appState.settings.accentColor = dot.getAttribute('data-color');
    applySettings();
    showToast("Renk teması güncellendi ✨");
  });

  // Theme Toggle Header Button
  document.getElementById('btnThemeToggle').addEventListener('click', () => {
    appState.settings.theme = appState.settings.theme === 'dark' ? 'light' : 'dark';
    applySettings();
    updateSettingsUI();
  });

  // Settings Panel Buttons
  document.getElementById('btnThemeDark').addEventListener('click', () => {
    appState.settings.theme = 'dark';
    applySettings();
    updateSettingsUI();
  });

  document.getElementById('btnThemeLight').addEventListener('click', () => {
    appState.settings.theme = 'light';
    applySettings();
    updateSettingsUI();
  });

  // Font & Size Selects
  document.getElementById('selectArabicSize').addEventListener('change', (e) => {
    appState.settings.arabicSize = e.target.value;
    applySettings();
  });

  document.getElementById('selectArabicFont').addEventListener('change', (e) => {
    appState.settings.arabicFont = e.target.value;
    applySettings();
  });

  document.getElementById('selectTextSize').addEventListener('change', (e) => {
    appState.settings.textSize = e.target.value;
    applySettings();
  });

  // Ezber Search
  document.getElementById('surahSearchInput').addEventListener('input', (e) => {
    renderSurahLibrary(e.target.value);
  });

  // Ezber Filters
  document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      appState.activeEzberFilter = chip.getAttribute('data-ezber-filter');
      renderSurahLibrary();
    });
  });

  // Modal Close
  document.getElementById('btnModalClose').addEventListener('click', closeModal);
  document.getElementById('prayerModal').addEventListener('click', (e) => {
    if (e.target.id === 'prayerModal') closeModal();
  });
}

function switchTab(tabId) {
  document.querySelectorAll('.tab-page').forEach(page => page.classList.remove('active'));
  document.querySelectorAll('.bottom-nav .nav-item').forEach(btn => btn.classList.remove('active'));

  const targetPage = document.getElementById(tabId);
  const targetNav = document.querySelector(`.bottom-nav .nav-item[data-tab="${tabId}"]`);

  if (targetPage) targetPage.classList.add('active');
  if (targetNav) targetNav.classList.add('active');

  appState.activeTab = tabId;
  if (tabId === 'tab-stats') updateStatsAndHistory();
}

// Generate Prayer Recommendation (Sequential Order Rule + Vitir 3 Options)
function generateAndShowRecommendation() {
  const container = document.getElementById('recommendationContainer');
  if (!container) return;

  // Fâtiha (ID 1) is read in every rekat, filter memorized list
  const memorizedSurahs = SURAH_DATA.filter(s => s.id !== 1 && appState.memorizedIds.includes(s.id));

  if (memorizedSurahs.length < 2) {
    container.innerHTML = `
      <div class="glass-card text-center" style="padding: 24px;">
        <p style="color: var(--text-gold); font-weight: 600; margin-bottom: 8px;">⚠️ Yetersiz Ezber</p>
        <p style="font-size: 0.85rem; color: var(--text-muted);">Sünnete uygun 2 rekatlı kıraat önerisi oluşturabilmek için lütfen Ezberlerim sekmesinden en az 2 sure işaretleyin.</p>
      </div>
    `;
    return;
  }

  // Build available recs array
  let availableItems = [];
  memorizedSurahs.forEach(s => {
    if (s.isLong && s.pages && s.pages.length > 0) {
      s.pages.forEach(p => {
        availableItems.push({
          surah: s,
          pageObj: p,
          order: s.order,
          sortKey: s.order * 100 + (p.pageNo || 0),
          title: `${s.nameTr} • ${p.ayahRange}`
        });
      });
    } else {
      availableItems.push({
        surah: s,
        pageObj: null,
        order: s.order,
        sortKey: s.order * 100,
        title: `${s.nameTr}`
      });
    }
  });

  const isVitir = appState.selectedPrayerItem === 'vitir';

  if (isVitir) {
    // Vitir Vacib: Provide 3 distinct options with Kunut Prayers
    renderVitirOptions(container, availableItems);
  } else {
    // Standard 2-Rekat Prayer Recommendation
    const rec = pickSequentialPair(availableItems);
    appState.currentRecommendation = rec;
    renderStandardRecommendation(container, rec);
  }
}

// Pick 2 items adhering strictly to Mushaf sequential order: item1.sortKey < item2.sortKey
function pickSequentialPair(items) {
  if (items.length < 2) return { r1: items[0], r2: items[0] };

  // Sort items by sortKey
  items.sort((a, b) => a.sortKey - b.sortKey);

  let pairs = [];
  for (let i = 0; i < items.length - 1; i++) {
    for (let j = i + 1; j < items.length; j++) {
      pairs.push({ r1: items[i], r2: items[j] });
    }
  }

  // Shuffle and pick 1 pair
  const randomIndex = Math.floor(Math.random() * pairs.length);
  return pairs[randomIndex];
}

// Pick 3 items for Vitir adhering strictly to Mushaf order: item1 < item2 < item3
function pickSequentialTriplet(items) {
  if (items.length < 3) return null;

  items.sort((a, b) => a.sortKey - b.sortKey);

  let triplets = [];
  for (let i = 0; i < items.length - 2; i++) {
    for (let j = i + 1; j < items.length - 1; j++) {
      for (let k = j + 1; k < items.length; k++) {
        triplets.push({ r1: items[i], r2: items[j], r3: items[k] });
      }
    }
  }

  const randomIndex = Math.floor(Math.random() * triplets.length);
  return triplets[randomIndex];
}

// Render Standard 2-Rekat Recommendation Card
function renderStandardRecommendation(container, rec) {
  const itemCurrent = getCurrentPrayerInfo();

  container.innerHTML = `
    <div class="rec-card glass-card">
      <div class="rec-card-header">
        <div class="rec-title">✨ Sünnete Uygun Kıraat Önerisi</div>
        <span class="rec-badge">${itemCurrent ? itemCurrent.name : 'Namaz Kıraatı'}</span>
      </div>

      <div class="rakah-box" onclick="openPrayerModalFromRec('r1')">
        <div class="rakah-box-header">
          <span class="rakah-num">1. Rekat (Fâtiha + Sure/Pasaj)</span>
          <span style="font-size: 0.75rem; color: var(--text-gold);">Detay ➔</span>
        </div>
        <div class="rakah-surah-title">${rec.r1.title}</div>
        <div class="rakah-arabic-preview">${getArabicPreview(rec.r1)}</div>
      </div>

      <div class="rakah-box" onclick="openPrayerModalFromRec('r2')">
        <div class="rakah-box-header">
          <span class="rakah-num">2. Rekat (Fâtiha + Sure/Pasaj)</span>
          <span style="font-size: 0.75rem; color: var(--text-gold);">Detay ➔</span>
        </div>
        <div class="rakah-surah-title">${rec.r2.title}</div>
        <div class="rakah-arabic-preview">${getArabicPreview(rec.r2)}</div>
      </div>

      <div class="action-btn-group">
        <button class="btn-primary" onclick="markPrayerAsRead()">
          <span>✓</span> Okudum Olarak İşaretle
        </button>
        <button class="btn-secondary" onclick="generateAndShowRecommendation()">
          <span>🔄</span> Öneri Yenile
        </button>
      </div>
    </div>
  `;
}

// Render Vitir 3 Options + Kunut Duaları
function renderVitirOptions(container, items) {
  let optionsHTML = '';

  for (let opt = 1; opt <= 3; opt++) {
    const triplet = pickSequentialTriplet(items);
    if (!triplet) continue;

    optionsHTML += `
      <div class="rec-card glass-card" style="margin-bottom: 14px;">
        <div class="rec-card-header">
          <div class="rec-title">🌙 Vitir Vacib • Öneri ${opt}</div>
          <span class="rec-badge">3 Rekat</span>
        </div>

        <div class="rakah-box" onclick="openDirectModal('${triplet.r1.title}', \`${getArabicFull(triplet.r1)}\`, \`${getTranslationFull(triplet.r1)}\`)">
          <div class="rakah-box-header"><span class="rakah-num">1. Rekat</span></div>
          <div class="rakah-surah-title">${triplet.r1.title}</div>
        </div>

        <div class="rakah-box" onclick="openDirectModal('${triplet.r2.title}', \`${getArabicFull(triplet.r2)}\`, \`${getTranslationFull(triplet.r2)}\`)">
          <div class="rakah-box-header"><span class="rakah-num">2. Rekat</span></div>
          <div class="rakah-surah-title">${triplet.r2.title}</div>
        </div>

        <div class="rakah-box" onclick="openDirectModal('${triplet.r3.title}', \`${getArabicFull(triplet.r3)}\`, \`${getTranslationFull(triplet.r3)}\`)">
          <div class="rakah-box-header"><span class="rakah-num">3. Rekat (+ Tekbir & Kunut)</span></div>
          <div class="rakah-surah-title">${triplet.r3.title}</div>
        </div>
      </div>
    `;
  }

  // Kunut Duaları Card
  optionsHTML += `
    <div class="glass-card" style="border-color: var(--primary-gold);">
      <div class="card-header">
        <h3 class="card-title"><span>🤲</span> Vitir Vacib Kunut Duaları</h3>
      </div>
      
      <div class="rakah-box" onclick="openKunutModal(1)">
        <div class="rakah-box-header"><span class="rakah-num">Kunut Duası 1</span><span style="color: var(--text-gold); font-size: 0.75rem;">Oku & Meal ➔</span></div>
        <div class="rakah-surah-title">Allâhumme innâ neste'înuke...</div>
      </div>

      <div class="rakah-box" onclick="openKunutModal(2)">
        <div class="rakah-box-header"><span class="rakah-num">Kunut Duası 2</span><span style="color: var(--text-gold); font-size: 0.75rem;">Oku & Meal ➔</span></div>
        <div class="rakah-surah-title">Allâhumme iyyâke na'budu...</div>
      </div>
    </div>
  `;

  container.innerHTML = optionsHTML;
}

function getArabicPreview(recItem) {
  if (recItem.pageObj) return recItem.pageObj.arabicFull;
  return recItem.surah.arabicFull;
}

function getArabicFull(recItem) {
  if (recItem.pageObj) return recItem.pageObj.arabicFull;
  return recItem.surah.arabicFull;
}

function getTranslationFull(recItem) {
  if (recItem.pageObj) return recItem.pageObj.translation;
  return recItem.surah.translation;
}

function getCurrentPrayerInfo() {
  const group = PRAYER_GROUPS.find(g => g.id === appState.selectedPrayerGroup);
  if (!group) return null;
  return group.items.find(i => i.id === appState.selectedPrayerItem);
}

// Modal Functions
function openPrayerModalFromRec(rakahKey) {
  if (!appState.currentRecommendation) return;
  const recItem = appState.currentRecommendation[rakahKey];
  if (!recItem) return;

  const title = recItem.title;
  const arabic = getArabicFull(recItem);
  const translation = getTranslationFull(recItem);

  openDirectModal(title, arabic, translation);
}

function openDirectModal(title, arabic, translation) {
  document.getElementById('modalSurahTitle').textContent = title;
  document.getElementById('modalSurahSubtitle').textContent = "Arapça Metin ve Türkçe Meali";

  const modalBody = document.getElementById('modalBody');
  modalBody.innerHTML = `
    <div class="modal-arabic">${arabic}</div>
    <div class="modal-translation">${translation}</div>
  `;

  document.getElementById('prayerModal').classList.add('show');
}

function openKunutModal(no) {
  if (no === 1) {
    openDirectModal(
      "Kunut Duası 1",
      "اَللَّهُمَّ اِنَّا نَسْتَعِينُكَ وَنَسْتَغْفِرُكَ وَنَسْتَهْدِيكَ وَنُؤْمِنُ بِكَ وَنَتُوبُ اِلَيْكَ وَنَتَوَكَّلُ عَلَيْكَ وَنُثْنِي عَلَيْكَ الْخَيْرَ كُلَّهُ نَشْكُرُكَ وَلاَ نَكْفُرُكَ وَنَخْلَعُ وَنَتْرُكُ مَنْ يَفْجُرُكَ",
      "Allah'ım! Biz senden yardım dileriz, senden bağışlanma dileriz, senden hidayet dileriz. Sana iman ederiz, sana tövbe ederiz, sana güveniriz. Her hayır ile seni överiz, sana şükrederiz ve nankörlük etmeyiz. Sana karşı geleni bırakır ve terk ederiz."
    );
  } else {
    openDirectModal(
      "Kunut Duası 2",
      "اَللَّهُمَّ اِيَّاكَ نَعْبُدُ وَلَكَ نُصَلِّي وَنَسْجُدُ وَاِلَيْكَ نَسْعَى وَنَحْفِدُ نَرْجُو رَحْمَتَكَ وَنَخْشَى عَذَابَكَ اِنَّ عَذَابَكَ بِالْكُفَّارِ مُلْحَقٌ",
      "Allah'ım! Biz ancak sana kulluk ederiz, senin için namaz kılar ve secde ederiz. Ancak sana koşar ve sana yaklaşmak isteriz. Rahmetini umar, azabından korkarız. Şüphesiz senin azabın kafirlere ulaşır."
    );
  }
}

function closeModal() {
  document.getElementById('prayerModal').classList.remove('show');
}

// Mark Prayer As Read (Tazeleme Time Tracker Update)
function markPrayerAsRead() {
  if (!appState.currentRecommendation) return;

  const now = Date.now();
  const r1 = appState.currentRecommendation.r1;
  const r2 = appState.currentRecommendation.r2;

  [r1, r2].forEach(item => {
    const sId = item.surah.id;
    appState.readCounts[sId] = (appState.readCounts[sId] || 0) + 1;
    appState.lastRead[sId] = now;
  });

  const prayerInfo = getCurrentPrayerInfo();
  const entry = {
    id: now,
    date: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
    name: prayerInfo ? prayerInfo.name : 'Namaz',
    r1Title: r1.title,
    r2Title: r2.title
  };

  appState.prayerHistory.unshift(entry);
  if (appState.prayerHistory.length > 20) appState.prayerHistory.pop();

  saveHistoryAndCounts();
  showToast("Namaz kıraatı okundu olarak kaydedildi! ✨");
  generateAndShowRecommendation();
}

// Render Surah Library List
function renderSurahLibrary(searchQuery = '') {
  const container = document.getElementById('surahList');
  if (!container) return;

  let filtered = SURAH_DATA;

  if (searchQuery) {
    const q = searchQuery.toLowerCase().trim();
    filtered = filtered.filter(s => s.nameTr.toLowerCase().includes(q) || s.id.toString() === q);
  }

  if (appState.activeEzberFilter === 'memorized') {
    filtered = filtered.filter(s => appState.memorizedIds.includes(s.id));
  } else if (appState.activeEzberFilter === 'unmemorized') {
    filtered = filtered.filter(s => !appState.memorizedIds.includes(s.id));
  }

  container.innerHTML = filtered.map(s => {
    const isChecked = appState.memorizedIds.includes(s.id);
    return `
      <div class="surah-item" onclick="toggleMemorized(${s.id})">
        <div class="surah-item-left">
          <input type="checkbox" class="surah-checkbox" ${isChecked ? 'checked' : ''} onclick="event.stopPropagation(); toggleMemorized(${s.id});">
          <div class="surah-info">
            <span class="surah-name-tr">${s.order}. ${s.nameTr}</span>
            <span class="surah-meta">${s.ayahCount} Ayet • Sayfa ${s.pageNo}</span>
          </div>
        </div>
        <span class="surah-name-ar">${s.nameAr}</span>
      </div>
    `;
  }).join('');

  document.getElementById('memorizedBadgeCount').textContent = `${appState.memorizedIds.length} Ezber`;
  document.getElementById('ezberListCount').textContent = `${appState.memorizedIds.length} / 114`;
}

function toggleMemorized(surahId) {
  const index = appState.memorizedIds.indexOf(surahId);
  if (index > -1) {
    appState.memorizedIds.splice(index, 1);
  } else {
    appState.memorizedIds.push(surahId);
  }
  saveMemorizedState();
  renderSurahLibrary(document.getElementById('surahSearchInput').value);
  generateAndShowRecommendation();
}

// Update Stats & History with Relative Time Ago
function updateStatsAndHistory() {
  const leastReadContainer = document.getElementById('leastReadSurahs');
  const historyContainer = document.getElementById('prayerHistoryList');

  if (leastReadContainer) {
    const memorized = SURAH_DATA.filter(s => s.id !== 1 && appState.memorizedIds.includes(s.id));
    
    memorized.sort((a, b) => {
      const timeA = appState.lastRead[a.id] || 0;
      const timeB = appState.lastRead[b.id] || 0;
      return timeA - timeB;
    });

    const least6 = memorized.slice(0, 6);

    leastReadContainer.innerHTML = least6.map(s => {
      const lastReadTime = appState.lastRead[s.id];
      const timeAgoText = getTimeAgoText(lastReadTime);
      return `
        <div class="stat-item">
          <div>
            <div class="stat-title">${s.order}. ${s.nameTr}</div>
            <div style="font-size: 0.72rem; color: var(--text-muted);">${appState.readCounts[s.id] || 0} kez okundu</div>
          </div>
          <div class="stat-time">${timeAgoText}</div>
        </div>
      `;
    }).join('');
  }

  if (historyContainer) {
    if (appState.prayerHistory.length === 0) {
      historyContainer.innerHTML = `<p style="font-size: 0.8rem; color: var(--text-muted); padding: 10px;">Henüz kaydedilmiş bir kıraat bulunmuyor.</p>`;
    } else {
      historyContainer.innerHTML = appState.prayerHistory.map(h => `
        <div class="stat-item">
          <div>
            <div class="stat-title">${h.name} (${h.date})</div>
            <div style="font-size: 0.75rem; color: var(--text-gold);">${h.r1Title} / ${h.r2Title}</div>
          </div>
        </div>
      `).join('');
    }
  }
}

// Calculate relative time ago string in Turkish
function getTimeAgoText(timestamp) {
  if (!timestamp) return "⏳ Henüz okunmadı";

  const diffMs = Date.now() - timestamp;
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);

  if (diffMin < 2) return "⏳ Az önce okundu";
  if (diffMin < 60) return `⏳ ${diffMin} dakika önce okundu`;
  if (diffHour < 24) return `⏳ ${diffHour} saat önce okundu`;
  if (diffDay === 1) return "⏳ Dün okundu";
  return `⏳ ${diffDay} gün önce okundu`;
}

function updateSettingsUI() {
  const btnDark = document.getElementById('btnThemeDark');
  const btnLight = document.getElementById('btnThemeLight');
  if (btnDark && btnLight) {
    if (appState.settings.theme === 'dark') {
      btnDark.classList.add('active-setting');
      btnLight.classList.remove('active-setting');
    } else {
      btnLight.classList.add('active-setting');
      btnDark.classList.remove('active-setting');
    }
  }

  document.querySelectorAll('#colorPalette .color-dot').forEach(dot => {
    if (dot.getAttribute('data-color') === appState.settings.accentColor) {
      dot.classList.add('active');
    } else {
      dot.classList.remove('active');
    }
  });

  const selectArabicSize = document.getElementById('selectArabicSize');
  if (selectArabicSize) selectArabicSize.value = appState.settings.arabicSize;

  const selectArabicFont = document.getElementById('selectArabicFont');
  if (selectArabicFont) selectArabicFont.value = appState.settings.arabicFont;

  const selectTextSize = document.getElementById('selectTextSize');
  if (selectTextSize) selectTextSize.value = appState.settings.textSize;
}

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2500);
}
