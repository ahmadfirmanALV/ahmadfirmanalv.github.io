/**
 * Engineering Activity & Field Log Data
 * ---------------------------------------------------------------------------
 * Add new portfolio activities here as you log them over the coming days.
 * When you have photos ready on a later day:
 *   1. Place image files inside `assets/activities/` (e.g. `assets/activities/panel-wiring-01.jpg`)
 *   2. Add them to the `images` array for that activity:
 *      images: [
 *        { src: "assets/activities/panel-wiring-01.jpg", caption: { en: "Main control cabinet", id: "Panel kontrol utama" } }
 *      ]
 * If `images` is empty `[]`, the dashboard automatically displays a clean
 * "Awaiting Field Photo" technical slot until you upload the pictures.
 */

window.PORTFOLIO_ACTIVITIES = [
  {
    id: "LOG-001",
    date: "2026-12-19",
    category: "embedded", // embedded | iiot | bms | plc
    status: "photo_pending", // documented | in_progress | photo_pending
    location: { en: "Lab Bench", id: "Meja Lab" },
    title: {
      en: "ESP32 & PZEM-004T Energy Node Calibration",
      id: "Kalibrasi Node Energi ESP32 & PZEM-004T"
    },
    summary: {
      en: "Bench-testing single-phase AC power telemetry acquisition, verifying voltage/current scaling factors and UART stability before field enclosure mounting.",
      id: "Pengujian meja akuisisi telemetri daya AC satu fasa, memverifikasi faktor skala tegangan/arus dan stabilitas UART sebelum pemasangan di enclosure lapangan."
    },
    tags: ["ESP32", "PZEM-004T", "UART", "Calibration"],
    images: []
  },
  {
    id: "LOG-002",
    date: "2026-12-19",
    category: "iiot",
    status: "photo_pending",
    location: { en: "Edge Network", id: "Jaringan Edge" },
    title: {
      en: "Modbus RTU to MQTT Telemetry Bridge",
      id: "Bridge Telemetri Modbus RTU ke MQTT"
    },
    summary: {
      en: "Configured RS-485 polling intervals and JSON payload normalization with local ring-buffer fallback for intermittent network links.",
      id: "Mengonfigurasi interval polling RS-485 dan normalisasi payload JSON dengan fallback ring-buffer lokal untuk koneksi jaringan yang tidak stabil."
    },
    tags: ["RS-485", "Modbus RTU", "MQTT", "Node-RED"],
    images: []
  },
  {
    id: "LOG-003",
    date: "2026-12-19",
    category: "bms",
    status: "photo_pending",
    location: { en: "Control Panel", id: "Panel Kontrol" },
    title: {
      en: "BMS Environmental & Relay Interlock Setup",
      id: "Pengaturan Interlock Relai & Lingkungan BMS"
    },
    summary: {
      en: "Wiring sensor inputs and relay output interlocks for automated HVAC setpoint control and real-time status reporting to the operator dashboard.",
      id: "Pengkabelan input sensor dan interlock output relai untuk kontrol setpoint HVAC otomatis dan pelaporan status real-time ke dashboard operator."
    },
    tags: ["BACS / BMS", "Relay", "Sensors", "Control Logic"],
    images: []
  }
];

// ---------------------------------------------------------------------------
// Real work documentation (photos in assets/photos/)
// ---------------------------------------------------------------------------
(function () {
  const dir = "assets/photos/";
  const shots = (prefix, names, cap) =>
    names.map((n, i) => ({
      src: dir + n,
      caption: { en: cap.en + " (" + (i + 1) + "/" + names.length + ")", id: cap.id + " (" + (i + 1) + "/" + names.length + ")" }
    }));

  const w1 = ["work-project-1.jpeg"].concat(
    Array.from({ length: 14 }, (_, i) => "work-project-1-" + (i + 1) + ".jpeg")
  );
  const w2 = ["work-project-2.jpeg", "work-project-2-1.jpeg"];
  const w3 = ["work-project-3.jpeg"].concat(
    Array.from({ length: 7 }, (_, i) => "work-project-3-" + (i + 1) + ".jpeg")
  );

  window.PORTFOLIO_ACTIVITIES.unshift(
    {
      id: "WORK-01",
      date: "2026-05-30",
      category: "bms",
      status: "documented",
      location: { en: "Field Installation", id: "Instalasi Lapangan" },
      title: {
        en: "Monitoring Energy & Occupancy for Energy Saving and Anomaly Detection",
        id: "Monitoring Energi & Okupansi untuk Penghematan Energi dan Deteksi Anomali"
      },
      summary: {
        en: "Energy and occupancy monitoring project with a field-installed monitoring panel, used for energy saving and anomaly detection.",
        id: "Proyek monitoring energi dan okupansi dengan panel monitoring terpasang di lapangan, untuk penghematan energi dan deteksi anomali."
      },
      tags: ["Energy", "Occupancy", "Anomaly Detection", "Panel"],
      images: shots("w1", w1, { en: "Work 1 - Energy & occupancy monitoring", id: "Kerja 1 - Monitoring energi & okupansi" })
    },
    {
      id: "WORK-02",
      date: "2026-06-30",
      category: "embedded",
      status: "documented",
      location: { en: "Workshop / Lab", id: "Bengkel / Lab" },
      title: {
        en: "Monitoring Kit for Anomaly Detection Compared with IKE (Energy Consumption Index)",
        id: "Kit Monitoring untuk Deteksi Anomali Dibandingkan dengan IKE (Indeks Konsumsi Energi)"
      },
      summary: {
        en: "Embedded monitoring kit (ESP32, RS-485 modules, display) that detects anomalies by comparing measured consumption against IKE.",
        id: "Kit monitoring embedded (ESP32, modul RS-485, display) yang mendeteksi anomali dengan membandingkan konsumsi terukur terhadap IKE."
      },
      tags: ["ESP32", "RS-485", "IKE", "Anomaly Detection"],
      images: shots("w2", w2, { en: "Work 2 - Monitoring kit", id: "Kerja 2 - Kit monitoring" })
    },
    {
      id: "WORK-03",
      date: "2026-07-09",
      category: "iiot",
      status: "documented",
      location: { en: "Wringinsongo", id: "Wringinsongo" },
      title: {
        en: "Monitoring & Data Acquisition for PLTMH and PLTS at Wringinsongo + Digital Twin",
        id: "Sistem Monitoring & Akuisisi Data PLTMH dan PLTS di Wringinsongo + Digital Twin"
      },
      summary: {
        en: "Monitoring and data acquisition system for the micro-hydro (PLTMH) and solar (PLTS) plants at Wringinsongo, plus a digital twin monitoring build.",
        id: "Sistem monitoring dan akuisisi data untuk PLTMH dan PLTS di Wringinsongo, serta pembangunan monitoring digital twin."
      },
      tags: ["PLTMH", "PLTS", "Data Acquisition", "Digital Twin"],
      images: shots("w3", w3, { en: "Work 3 - PLTMH / PLTS Wringinsongo", id: "Kerja 3 - PLTMH / PLTS Wringinsongo" })
    },
    {
      id: "HIGHLIGHT-01",
      date: "2026-05-18",
      category: "iiot",
      status: "documented",
      location: { en: "Online", id: "Online" },
      title: { en: "Discussions: Zoom & Prof. from UTC America", id: "Diskusi: Zoom & Prof. dari UTC Amerika" },
      summary: {
        en: "Technical discussion via Zoom and with a professor from UTC, America.",
        id: "Diskusi teknis via Zoom dan dengan profesor dari UTC, Amerika."
      },
      tags: ["Collaboration", "Research"],
      images: [
        { src: dir + "discussion-via-zoom.jpeg", caption: { en: "Discussion via Zoom", id: "Diskusi via Zoom" } },
        { src: dir + "discussion-with-prof-from-utc-amerika.jpeg", caption: { en: "Discussion with Prof. from UTC America", id: "Diskusi dengan Prof. dari UTC Amerika" } }
      ]
    }
  );
})();
