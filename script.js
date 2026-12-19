/**
 * Engineering Portfolio - Circuit Sense Forge
 * Vanilla JavaScript for Mobile Navigation, Scroll Interactions & Bilingual (EN / ID) Support
 */

// Comprehensive Translation Dictionary
const translations = {
  en: {
    meta_title: "Electrical & Automation Engineer — Embedded, IIoT, BMS",
    
    // Navbar
    nav_work: "Work",
    nav_activity: "Activity",
    nav_expertise: "Expertise",
    nav_about: "About",
    nav_contact: "Contact",
    nav_connect: "Let's Connect",
    lang_label: "Language:",

    // Hero Section
    status_online: "System online",
    status_mode: "Engineering mode: active",
    hero_title: `Engineering the connection between the <span class="text-primary text-glow">physical</span> and <span class="text-signal">digital</span> world.`,
    hero_desc: "Electrical & industrial automation engineer building instrumented, connected systems — from sensor signal to control logic to dashboard.",
    tag_embedded: "Embedded Systems",
    tag_iiot: "Industrial IoT",
    tag_automation: "Automation",
    tag_bacs: "BACS / BMS",
    tag_plc: "PLC",
    tag_control: "Control Systems",
    btn_view_projects: "View Projects",
    btn_connect: "Let's Connect",

    // Schematic
    sch_sensor: "SENSOR",

    // Section 01: Engineering Identity
    sec1_tag: "Engineering identity",
    sec1_heading: `More than just <span class="text-primary">wires</span> and code.`,
    sec1_lead: "I work at the intersection of electrical engineering, embedded systems, automation and software — where a measurement becomes a decision, and a decision becomes a physical action.",
    sec1_p1: "My work starts at the panel: sensors, wiring, power and signal integrity. From there it moves into firmware, industrial communication, and finally into dashboards where operators actually make decisions.",
    sec1_p2: "I care about systems that stay reliable at 3 a.m. — deterministic control logic, honest telemetry, and interfaces that tell the truth about the plant.",
    stat_domains: "Domains",
    stat_protocols: "Protocols",
    stat_nodes: "Deployed nodes",
    stack_electrical: "Electrical",
    stack_embedded: "Embedded",
    stack_automation: "Automation",
    stack_software: "Software",
    badge_intelligent: "Intelligent systems",

    // Section 02: Capabilities
    sec2_tag: "Capabilities",
    sec2_heading: "What I build",
    sec2_lead: "Eight domains I work across — usually two or three at once inside the same cabinet.",
    cap_1_title: "Embedded Systems",
    cap_1_desc: "ESP32 and microcontroller firmware, sensors, actuators, GPIO and low-level communication interfaces.",
    cap_2_title: "Industrial IoT",
    cap_2_desc: "Telemetry pipelines, MQTT, edge computing, device connectivity and real-time monitoring.",
    cap_3_title: "BACS / BMS",
    cap_3_desc: "Building automation, HVAC monitoring, energy management and centralized environmental control.",
    cap_4_title: "Industrial Automation",
    cap_4_desc: "Automation workflows, control system integration and industrial monitoring architectures.",
    cap_5_title: "PLC & Control",
    cap_5_desc: "PLC logic, sequencing, industrial controllers, interlocks and HMI integration.",
    cap_6_title: "Energy & Electrical Monitoring",
    cap_6_desc: "Power metering, consumption analysis, electrical measurement and smart energy systems.",
    cap_7_title: "Industrial Communication",
    cap_7_desc: "MQTT, Modbus RTU/TCP, RS-485, TCP/IP and gateway-level protocol translation.",
    cap_8_title: "Software Integration",
    cap_8_desc: "Backend services, dashboards, APIs, time-series storage and edge/cloud visualization.",

    // Section 03: Architecture
    sec3_tag: "System architecture",
    sec3_heading: "Signal path, end to end",
    sec3_lead: "Every project I take on lives somewhere on this chain — most of them span all of it.",
    arch_1_title: "Physical world",
    arch_1_desc: "Temperature · Power · Flow",
    arch_2_title: "Sensors",
    arch_2_desc: "PZEM · DHT · CT clamp",
    arch_3_title: "MCU / PLC",
    arch_3_desc: "ESP32 · Ladder logic",
    arch_4_title: "Edge / IIoT",
    arch_4_desc: "MQTT broker · Node-RED",
    arch_5_title: "BMS / Cloud",
    arch_5_desc: "PostgreSQL · Time series",
    arch_6_title: "Dashboard",
    arch_6_desc: "Operators · Decisions",

    // Section 04: Projects
    sec4_tag: "Selected projects",
    sec4_heading: "Things I've built",
    sec4_lead: "Mini case studies — the engineering problem, the hardware, and where it runs today.",
    status_active: "ACTIVE",
    status_prototype: "PROTOTYPE",
    status_dev: "DEVELOPMENT",
    link_case_study: "Case study",
    lbl_domain: "Domain",
    lbl_stack: "Stack",
    lbl_telemetry: "Telemetry",
    proj_1_title: "Smart Energy Monitoring System",
    proj_1_desc: "Real-time electrical energy monitoring that collects power telemetry from equipment feeders and streams measurements to an edge/cloud platform for consumption analysis and anomaly alerts.",
    proj_1_domain: "Energy Management",
    proj_2_title: "Smart Building Automation",
    proj_2_desc: "Building automation prototype monitoring environmental conditions and controlling connected equipment through a centralized control architecture with scheduled and setpoint-driven logic.",
    proj_2_domain: "BACS / BMS",
    proj_3_title: "Industrial IoT Gateway",
    proj_3_desc: "Protocol-translating gateway that polls Modbus RTU field devices over RS-485, buffers readings locally, and publishes normalized telemetry upstream over MQTT with store-and-forward on link loss.",
    proj_3_domain: "IIoT",

    // Section 05: Activity Log
    sec_act_tag: "Field & Lab Activity",
    sec_act_heading: "Engineering Activity Log",
    sec_act_lead: "Ongoing field commissioning, bench tests, and hardware builds — updated continuously with documentation photos.",
    act_metric_total: "Logged",
    act_metric_photos: "Photos",
    act_metric_pending: "Pending Media",
    filter_all: "All",
    filter_embedded: "Embedded",
    filter_iiot: "IIoT",
    filter_bms: "BACS / BMS",
    filter_plc: "PLC & Panel",
    act_status_documented: "Documented",
    act_status_in_progress: "In Progress",
    act_status_photo_pending: "Photo Pending",
    act_awaiting_photo: "Media slot // Awaiting field photo",
    act_empty: "No activity logs match this filter yet.",

    // Project Modals
    modal_problem: "Engineering Challenge",
    modal_solution: "System Architecture",
    modal_discuss: "Discuss This System",

    // Section 06: Toolbox
    sec5_tag: "Toolbox",
    sec5_heading: "Technology I work with",
    cat_hardware: "Hardware",
    cat_automation: "Automation",
    cat_communication: "Communication",
    cat_software: "Software",
    item_sensors: "Sensors",
    item_actuators: "Actuators",
    item_control_sys: "Control Systems",

    // Section 06: Philosophy
    sec6_tag: "Philosophy",
    sec6_heading: "From signal to system.",
    sec6_lead: "I enjoy building systems where hardware, software, networks and physical processes work together as one system.",
    phil_1_title: "Measure",
    phil_1_desc: "Understand the physical system through reliable, well-calibrated data.",
    phil_2_title: "Connect",
    phil_2_desc: "Link devices, controllers and platforms through robust communication.",
    phil_3_title: "Automate",
    phil_3_desc: "Turn data and control logic into useful, safe physical action.",

    // Section 07: Contact
    sec7_tag: "Contact",
    sec7_heading: `Have a system worth <span class="text-primary">building</span>?`,
    sec7_lead: "I'm interested in embedded systems, industrial automation, smart buildings, IIoT, and engineering projects that connect hardware with software.",
    btn_github: "View GitHub",
    btn_linkedin: "LinkedIn",
    btn_email: "Email Me",

    // Footer
    footer_copy: "Electrical & automation engineering portfolio",
    footer_status: "All systems nominal"
  },

  id: {
    meta_title: "Insinyur Kelistrikan & Otomasi — Embedded, IIoT, BMS",

    // Navbar
    nav_work: "Proyek",
    nav_activity: "Aktivitas",
    nav_expertise: "Keahlian",
    nav_about: "Tentang",
    nav_contact: "Kontak",
    nav_connect: "Hubungi Saya",
    lang_label: "Bahasa:",

    // Hero Section
    status_online: "Sistem online",
    status_mode: "Mode rekayasa: aktif",
    hero_title: `Merekayasa koneksi antara dunia <span class="text-primary text-glow">fisik</span> dan <span class="text-signal">digital</span>.`,
    hero_desc: "Insinyur otomasi industri & kelistrikan yang membangun sistem terhubung dan berinstrumen — dari sinyal sensor ke logika kontrol hingga dashboard.",
    tag_embedded: "Sistem Tertanam",
    tag_iiot: "Industrial IoT",
    tag_automation: "Otomasi",
    tag_bacs: "BACS / BMS",
    tag_plc: "PLC",
    tag_control: "Sistem Kontrol",
    btn_view_projects: "Lihat Proyek",
    btn_connect: "Hubungi Saya",

    // Schematic
    sch_sensor: "SENSOR",

    // Section 01: Engineering Identity
    sec1_tag: "Identitas Rekayasa",
    sec1_heading: `Lebih dari sekadar <span class="text-primary">kabel</span> dan kode.`,
    sec1_lead: "Saya bekerja di persimpangan teknik elektro, embedded systems, otomasi, dan perangkat lunak — di mana pengukuran menjadi keputusan, dan keputusan menjadi aksi fisik nyata.",
    sec1_p1: "Pekerjaan saya dimulai dari panel: sensor, pengkabelan, daya, dan integritas sinyal. Dari sana berlanjut ke firmware, komunikasi industri, hingga dashboard tempat operator mengambil keputusan penting.",
    sec1_p2: "Saya berfokus pada sistem yang tetap andal di jam 3 pagi — logika kontrol deterministik, telemetri yang akurat, dan antarmuka yang mencerminkan kondisi pabrik sebenarnya.",
    stat_domains: "Domain",
    stat_protocols: "Protokol",
    stat_nodes: "Node Terpasang",
    stack_electrical: "Elektrikal",
    stack_embedded: "Embedded",
    stack_automation: "Otomasi",
    stack_software: "Perangkat Lunak",
    badge_intelligent: "Sistem Cerdas",

    // Section 02: Capabilities
    sec2_tag: "Kemampuan",
    sec2_heading: "Apa yang Saya Bangun",
    sec2_lead: "Delapan domain bidang kerja saya — biasanya dua atau tiga sekaligus bekerja dalam satu panel kabinet.",
    cap_1_title: "Embedded Systems",
    cap_1_desc: "ESP32 dan firmware mikrokontroler, sensor, aktuator, GPIO, dan antarmuka komunikasi tingkat rendah.",
    cap_2_title: "Industrial IoT",
    cap_2_desc: "Pipeline telemetri, MQTT, edge computing, konektivitas perangkat, dan pemantauan real-time.",
    cap_3_title: "BACS / BMS",
    cap_3_desc: "Otomasi gedung, pemantauan HVAC, manajemen energi, dan kontrol lingkungan terpusat.",
    cap_4_title: "Otomasi Industri",
    cap_4_desc: "Alur kerja otomasi, integrasi sistem kontrol, dan arsitektur pemantauan fasilitas industri.",
    cap_5_title: "PLC & Kontrol",
    cap_5_desc: "Logika PLC, sekuensial, pengontrol industri, sistem interlock, dan integrasi HMI.",
    cap_6_title: "Pemantauan Energi & Listrik",
    cap_6_desc: "Pengukuran daya, analisis konsumsi, instrumentasi listrik, dan sistem energi cerdas.",
    cap_7_title: "Komunikasi Industri",
    cap_7_desc: "MQTT, Modbus RTU/TCP, RS-485, TCP/IP, dan penerjemahan protokol tingkat gateway.",
    cap_8_title: "Integrasi Perangkat Lunak",
    cap_8_desc: "Layanan backend, dashboard web, API, penyimpanan data time-series, dan visualisasi cloud/edge.",

    // Section 03: Architecture
    sec3_tag: "Arsitektur Sistem",
    sec3_heading: "Jalur sinyal, ujung ke ujung",
    sec3_lead: "Setiap proyek yang saya rancang berada di rantai ini — sebagian besar mencakup seluruh alurnya.",
    arch_1_title: "Dunia Fisik",
    arch_1_desc: "Suhu · Daya · Aliran",
    arch_2_title: "Sensor",
    arch_2_desc: "PZEM · DHT · CT clamp",
    arch_3_title: "MCU / PLC",
    arch_3_desc: "ESP32 · Ladder logic",
    arch_4_title: "Edge / IIoT",
    arch_4_desc: "MQTT broker · Node-RED",
    arch_5_title: "BMS / Cloud",
    arch_5_desc: "PostgreSQL · Time series",
    arch_6_title: "Dashboard",
    arch_6_desc: "Operator · Keputusan",

    // Section 04: Projects
    sec4_tag: "Proyek Pilihan",
    sec4_heading: "Karya yang Telah Dibangun",
    sec4_lead: "Studi kasus singkat — tantangan rekayasa, perangkat keras, dan tempat sistem beroperasi saat ini.",
    status_active: "AKTIF",
    status_prototype: "PROTOTIPE",
    status_dev: "PENGEMBANGAN",
    link_case_study: "Studi kasus",
    lbl_domain: "Domain",
    lbl_stack: "Stack",
    lbl_telemetry: "Telemetri",
    proj_1_title: "Sistem Pemantauan Energi Pintar",
    proj_1_desc: "Pemantauan energi listrik real-time yang mengumpulkan telemetri daya dari panel peralatan dan mengalirkan data ke platform edge/cloud untuk analisis konsumsi dan peringatan anomali.",
    proj_1_domain: "Manajemen Energi",
    proj_2_title: "Otomasi Gedung Pintar",
    proj_2_desc: "Prototipe otomasi gedung yang memantau kondisi lingkungan dan mengendalikan peralatan terhubung melalui arsitektur kontrol terpusat berbasis jadwal dan nilai setpoint.",
    proj_2_domain: "BACS / BMS",
    proj_3_title: "Gateway IoT Industri",
    proj_3_desc: "Gateway penerjemah protokol yang melakukan polling perangkat lapangan Modbus RTU via RS-485, menyimpan data secara lokal, dan mempublikasikan telemetri ke MQTT dengan store-and-forward.",
    proj_3_domain: "IIoT",

    // Section 05: Activity Log
    sec_act_tag: "Aktivitas Lapangan & Lab",
    sec_act_heading: "Log Aktivitas Rekayasa",
    sec_act_lead: "Komisioning lapangan, pengujian meja, dan perakitan perangkat keras yang terus diperbarui beserta foto dokumentasi.",
    act_metric_total: "Tercatat",
    act_metric_photos: "Foto",
    act_metric_pending: "Menunggu Foto",
    filter_all: "Semua",
    filter_embedded: "Embedded",
    filter_iiot: "IIoT",
    filter_bms: "BACS / BMS",
    filter_plc: "PLC & Panel",
    act_status_documented: "Terdokumentasi",
    act_status_in_progress: "Sedang Berjalan",
    act_status_photo_pending: "Menunggu Foto",
    act_awaiting_photo: "Slot media // Menunggu foto lapangan",
    act_empty: "Belum ada log aktivitas untuk filter ini.",

    // Project Modals
    modal_problem: "Tantangan Rekayasa",
    modal_solution: "Arsitektur Sistem",
    modal_discuss: "Diskusikan Sistem Ini",

    // Section 06: Toolbox
    sec5_tag: "Peralatan",
    sec5_heading: "Teknologi yang Saya Gunakan",
    cat_hardware: "Perangkat Keras",
    cat_automation: "Otomasi",
    cat_communication: "Komunikasi",
    cat_software: "Perangkat Lunak",
    item_sensors: "Sensor",
    item_actuators: "Aktuator",
    item_control_sys: "Sistem Kontrol",

    // Section 06: Philosophy
    sec6_tag: "Filosofi",
    sec6_heading: "Dari sinyal menuju sistem.",
    sec6_lead: "Saya menikmati membangun sistem di mana perangkat keras, perangkat lunak, jaringan, dan proses fisik bekerja selaras sebagai satu kesatuan.",
    phil_1_title: "Ukur",
    phil_1_desc: "Memahami sistem fisik secara mendalam melalui data yang andal dan terkalibrasi.",
    phil_2_title: "Hubungkan",
    phil_2_desc: "Menghubungkan perangkat, kontroler, dan platform melalui komunikasi yang tangguh.",
    phil_3_title: "Otomasikan",
    phil_3_desc: "Mengubah data dan logika kontrol menjadi aksi fisik yang bermanfaat dan aman.",

    // Section 07: Contact
    sec7_tag: "Kontak",
    sec7_heading: `Punya sistem yang ingin <span class="text-primary">dibangun</span>?`,
    sec7_lead: "Saya tertarik pada embedded systems, otomasi industri, smart buildings, IIoT, dan proyek rekayasa yang menghubungkan perangkat keras dengan perangkat lunak.",
    btn_github: "Lihat GitHub",
    btn_linkedin: "LinkedIn",
    btn_email: "Kirim Email",

    // Footer
    footer_copy: "Portofolio rekayasa kelistrikan & otomasi",
    footer_status: "Semua sistem normal"
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link, .mobile-btn-connect');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const langButtons = document.querySelectorAll('.lang-btn');

  // --------------------------------------------------
  // 1. Language Switcher Logic
  // --------------------------------------------------
  let currentLang = localStorage.getItem('site_lang') || 'en';

  function setLanguage(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    localStorage.setItem('site_lang', lang);
    document.documentElement.lang = lang;

    // Update Text Elements
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (translations[lang][key]) {
        el.textContent = translations[lang][key];
      }
    });

    // Update HTML Elements (for markup with spans)
    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (translations[lang][key]) {
        el.innerHTML = translations[lang][key];
      }
    });

    // Update Active State on Buttons
    langButtons.forEach((btn) => {
      if (btn.getAttribute('data-lang') === lang) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const selectedLang = btn.getAttribute('data-lang');
      if (selectedLang) {
        setLanguage(selectedLang);
      }
    });
  });

  // Apply initial language preference
  setLanguage(currentLang);

  // --------------------------------------------------
  // 1b. Engineering Activity & Field Log Rendering
  // --------------------------------------------------
  const activityGrid = document.getElementById('activityGrid');
  const filterButtons = document.querySelectorAll('.filter-pill');
  const actCountTotal = document.getElementById('actCountTotal');
  const actCountPhotos = document.getElementById('actCountPhotos');
  const actCountPending = document.getElementById('actCountPending');
  let activeFilter = 'all';

  function getLocalizedField(field, lang) {
    if (!field) return '';
    if (typeof field === 'string') return field;
    return field[lang] || field.en || field.id || '';
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderActivities() {
    if (!activityGrid) return;
    const allActivities = Array.isArray(window.PORTFOLIO_ACTIVITIES) ? window.PORTFOLIO_ACTIVITIES : [];

    // Update telemetry summary counts
    const totalPhotos = allActivities.reduce((sum, item) => sum + (Array.isArray(item.images) ? item.images.length : 0), 0);
    const pendingCount = allActivities.filter((item) => !item.images || item.images.length === 0).length;
    if (actCountTotal) actCountTotal.textContent = allActivities.length;
    if (actCountPhotos) actCountPhotos.textContent = totalPhotos;
    if (actCountPending) actCountPending.textContent = pendingCount;

    const filtered = activeFilter === 'all'
      ? allActivities
      : allActivities.filter((item) => item.category === activeFilter);

    if (filtered.length === 0) {
      activityGrid.innerHTML = `<div class="activity-empty-state">${escapeHtml(translations[currentLang].act_empty)}</div>`;
      return;
    }

    activityGrid.innerHTML = filtered.map((item) => {
      const hasImages = Array.isArray(item.images) && item.images.length > 0;
      const statusKey = hasImages ? (item.status === 'in_progress' ? 'in_progress' : 'documented') : (item.status || 'photo_pending');
      const statusLabel = translations[currentLang][`act_status_${statusKey}`] || statusKey;
      const title = escapeHtml(getLocalizedField(item.title, currentLang));
      const summary = escapeHtml(getLocalizedField(item.summary, currentLang));
      const location = escapeHtml(getLocalizedField(item.location, currentLang));
      const tagsHtml = (item.tags || []).map((tag) => `<li class="tech-pill">${escapeHtml(tag)}</li>`).join('');

      const mediaHtml = hasImages
        ? `<button type="button" class="activity-media-btn" data-lightbox-id="${escapeHtml(item.id)}" aria-label="${title}">
             <img src="${escapeHtml(item.images[0].src)}" alt="${title}" class="activity-photo" loading="lazy">
             <span class="activity-media-badge">
               <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
               ${item.images.length}
             </span>
           </button>`
        : `<div class="activity-placeholder">
             <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
               <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path>
               <circle cx="12" cy="13" r="3"></circle>
             </svg>
             <span class="activity-placeholder-label">${escapeHtml(translations[currentLang].act_awaiting_photo)}</span>
           </div>`;

      return `
        <article class="activity-card">
          <div class="activity-media">${mediaHtml}</div>
          <div class="activity-body">
            <div class="activity-meta-top">
              <div class="activity-id-date">
                <span class="text-primary">${escapeHtml(item.id)}</span>
                <span>·</span>
                <time datetime="${escapeHtml(item.date)}">${escapeHtml(item.date)}</time>
              </div>
              <span class="activity-status-chip status-${escapeHtml(statusKey)}">${escapeHtml(statusLabel)}</span>
            </div>
            <h3 class="activity-title">${title}</h3>
            <p class="activity-summary">${summary}</p>
            <div class="activity-footer-meta">
              ${location ? `<div class="activity-location">
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                <span>${location}</span>
              </div>` : ''}
              <ul class="tech-pill-list">${tagsHtml}</ul>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.getAttribute('data-filter') || 'all';
      filterButtons.forEach((b) => b.classList.toggle('active', b === btn));
      renderActivities();
    });
  });

  // Re-render activities whenever language changes
  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      renderActivities();
    });
  });

  renderActivities();

  // --------------------------------------------------
  // 1c. Project Case Study Modal
  // --------------------------------------------------
  const projectSpecs = {
    proj_1: {
      code: '01',
      stack: ['ESP32', 'PZEM-004T', 'MQTT', 'Node-RED', 'PostgreSQL'],
      en: {
        domain: 'Energy Management',
        title: 'Smart Energy Monitoring System',
        desc: 'Real-time electrical energy monitoring that collects power telemetry from equipment feeders and streams measurements to an edge/cloud platform for consumption analysis and anomaly alerts.',
        problem: 'Unmonitored feeder loads made it difficult to spot power factor degradation, peak demand spikes, and off-hours equipment waste.',
        solution: 'Deployed ESP32 + PZEM sensor nodes polling voltage, current, kW, and kWh over UART, publishing JSON payloads via MQTT into Node-RED and PostgreSQL for time-series dashboards.'
      },
      id: {
        domain: 'Manajemen Energi',
        title: 'Sistem Pemantauan Energi Pintar',
        desc: 'Pemantauan energi listrik real-time yang mengumpulkan telemetri daya dari panel peralatan dan mengalirkan data ke platform edge/cloud untuk analisis konsumsi dan peringatan anomali.',
        problem: 'Beban feeder yang tidak terpantau menyulitkan deteksi penurunan faktor daya, lonjakan beban puncak, dan pemborosan daya di luar jam operasional.',
        solution: 'Memasang node sensor ESP32 + PZEM yang membaca tegangan, arus, kW, dan kWh via UART, lalu mempublikasikan payload JSON melalui MQTT ke Node-RED dan PostgreSQL.'
      }
    },
    proj_2: {
      code: '02',
      stack: ['ESP32', 'Sensors', 'MQTT', 'PLC', 'Dashboard'],
      en: {
        domain: 'BACS / BMS',
        title: 'Smart Building Automation',
        desc: 'Building automation prototype monitoring environmental conditions and controlling connected equipment through a centralized control architecture with scheduled and setpoint-driven logic.',
        problem: 'Manual HVAC and lighting operation caused inconsistent zone comfort and unnecessary energy usage across operating schedules.',
        solution: 'Built a centralized supervisory architecture combining environmental sensors, PLC/relay interlocks, and MQTT-connected schedules with live operator override.'
      },
      id: {
        domain: 'BACS / BMS',
        title: 'Otomasi Gedung Pintar',
        desc: 'Prototipe otomasi gedung yang memantau kondisi lingkungan dan mengendalikan peralatan terhubung melalui arsitektur kontrol terpusat berbasis jadwal dan nilai setpoint.',
        problem: 'Pengoperasian HVAC dan pencahayaan secara manual menyebabkan kenyamanan zona tidak konsisten dan pemborosan energi.',
        solution: 'Membangun arsitektur pengawasan terpusat yang menggabungkan sensor lingkungan, interlock PLC/relai, dan jadwal terhubung MQTT dengan kontrol operator langsung.'
      }
    },
    proj_3: {
      code: '03',
      stack: ['ESP32', 'Modbus RTU', 'RS-485', 'MQTT', 'Edge Computing'],
      en: {
        domain: 'IIoT',
        title: 'Industrial IoT Gateway',
        desc: 'Protocol-translating gateway that polls Modbus RTU field devices over RS-485, buffers readings locally, and publishes normalized telemetry upstream over MQTT with store-and-forward on link loss.',
        problem: 'Legacy RS-485 field meters lacked IP connectivity and dropped telemetry whenever plant Wi-Fi or WAN links experienced brief outages.',
        solution: 'Engineered an edge gateway with deterministic Modbus RTU polling, local ring-buffer persistence, and automatic MQTT store-and-forward recovery.'
      },
      id: {
        domain: 'IIoT',
        title: 'Gateway IoT Industri',
        desc: 'Gateway penerjemah protokol yang melakukan polling perangkat lapangan Modbus RTU via RS-485, menyimpan data secara lokal, dan mempublikasikan telemetri ke MQTT dengan store-and-forward.',
        problem: 'Meter lapangan RS-485 lama tidak memiliki konektivitas IP dan kehilangan data saat jaringan Wi-Fi atau WAN pabrik mengalami gangguan.',
        solution: 'Merancang gateway edge dengan polling Modbus RTU deterministik, penyimpanan ring-buffer lokal, dan pemulihan otomatis MQTT store-and-forward.'
      }
    }
  };

  const projectModal = document.getElementById('projectModal');
  const closeProjectModal = document.getElementById('closeProjectModal');
  const projectModalContactBtn = document.getElementById('projectModalContactBtn');

  function openProjectModal(projKey) {
    const spec = projectSpecs[projKey];
    if (!spec || !projectModal) return;
    const copy = spec[currentLang] || spec.en;
    document.getElementById('projectModalCode').textContent = spec.code;
    document.getElementById('projectModalDomain').textContent = copy.domain;
    document.getElementById('projectModalTitle').textContent = copy.title;
    document.getElementById('projectModalDesc').textContent = copy.desc;
    document.getElementById('projectModalProblem').textContent = copy.problem;
    document.getElementById('projectModalSolution').textContent = copy.solution;
    document.getElementById('projectModalStack').innerHTML = spec.stack
      .map((s) => `<li class="tech-pill">${escapeHtml(s)}</li>`)
      .join('');
    projectModal.classList.add('open');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeAllModals() {
    if (projectModal) {
      projectModal.classList.remove('open');
      projectModal.setAttribute('aria-hidden', 'true');
    }
    if (mediaLightbox) {
      mediaLightbox.classList.remove('open');
      mediaLightbox.setAttribute('aria-hidden', 'true');
    }
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-project-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openProjectModal(btn.getAttribute('data-project-modal'));
    });
  });

  if (closeProjectModal) closeProjectModal.addEventListener('click', closeAllModals);
  if (projectModalContactBtn) projectModalContactBtn.addEventListener('click', closeAllModals);
  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) closeAllModals();
    });
  }

  // --------------------------------------------------
  // 1d. Activity Photo Lightbox
  // --------------------------------------------------
  const mediaLightbox = document.getElementById('mediaLightbox');
  const closeLightbox = document.getElementById('closeLightbox');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  let lightboxItem = null;
  let lightboxIndex = 0;

  function updateLightboxView() {
    if (!lightboxItem || !lightboxItem.images || !lightboxItem.images.length) return;
    const imgObj = lightboxItem.images[lightboxIndex];
    document.getElementById('lightboxLogId').textContent = lightboxItem.id;
    document.getElementById('lightboxCounter').textContent = `${lightboxIndex + 1} / ${lightboxItem.images.length}`;
    const imgEl = document.getElementById('lightboxImg');
    imgEl.src = imgObj.src;
    imgEl.alt = getLocalizedField(imgObj.caption, currentLang) || getLocalizedField(lightboxItem.title, currentLang);
    document.getElementById('lightboxTitle').textContent = getLocalizedField(lightboxItem.title, currentLang);
    document.getElementById('lightboxCaption').textContent = getLocalizedField(imgObj.caption, currentLang);
    const showNav = lightboxItem.images.length > 1;
    if (lightboxPrev) lightboxPrev.style.display = showNav ? 'flex' : 'none';
    if (lightboxNext) lightboxNext.style.display = showNav ? 'flex' : 'none';
  }

  if (activityGrid) {
    activityGrid.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-lightbox-id]');
      if (!trigger) return;
      const id = trigger.getAttribute('data-lightbox-id');
      const allActivities = Array.isArray(window.PORTFOLIO_ACTIVITIES) ? window.PORTFOLIO_ACTIVITIES : [];
      const found = allActivities.find((a) => a.id === id);
      if (found && found.images && found.images.length > 0 && mediaLightbox) {
        lightboxItem = found;
        lightboxIndex = 0;
        updateLightboxView();
        mediaLightbox.classList.add('open');
        mediaLightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      }
    });
  }

  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', () => {
      if (!lightboxItem) return;
      lightboxIndex = (lightboxIndex - 1 + lightboxItem.images.length) % lightboxItem.images.length;
      updateLightboxView();
    });
  }

  if (lightboxNext) {
    lightboxNext.addEventListener('click', () => {
      if (!lightboxItem) return;
      lightboxIndex = (lightboxIndex + 1) % lightboxItem.images.length;
      updateLightboxView();
    });
  }

  if (closeLightbox) closeLightbox.addEventListener('click', closeAllModals);
  if (mediaLightbox) {
    mediaLightbox.addEventListener('click', (e) => {
      if (e.target === mediaLightbox) closeAllModals();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });

  // --------------------------------------------------
  // 1e. Subtle Scroll Reveal
  // --------------------------------------------------
  const revealTargets = document.querySelectorAll('.content-section, .project-card, .capability-card');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    revealTargets.forEach((el) => {
      el.classList.add('reveal');
      observer.observe(el);
    });
  }

  // --------------------------------------------------
  // 2. Mobile Menu Toggle
  // --------------------------------------------------
  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = mobileNav.classList.contains('open');
      if (isOpen) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });

    // Close mobile menu when clicking a link
    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => {
        closeMobileMenu();
      });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target)) {
        closeMobileMenu();
      }
    });
  }

  function openMobileMenu() {
    mobileNav.classList.add('open');
    mobileMenuBtn.classList.add('active');
    mobileMenuBtn.setAttribute('aria-expanded', 'true');
  }

  function closeMobileMenu() {
    mobileNav.classList.remove('open');
    mobileMenuBtn.classList.remove('active');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }

  // --------------------------------------------------
  // 3. Header Background & Scroll Spy
  // --------------------------------------------------
  function handleScroll() {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active navigation link tracking
    let currentSectionId = '';
    const scrollPosition = window.scrollY + 100;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
});
