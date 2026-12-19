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
