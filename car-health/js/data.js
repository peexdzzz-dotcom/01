// ---------- Scenario Data ----------
const scenarios = [
  {
    name: "Normal Condition",
    data: {
      engine: "normal",
      battery: "normal",
      tire: "normal",
      light: "normal",
      exhaust: "normal"
    }
  },
  {
    name: "Battery Issue",
    data: {
      engine: "normal",
      battery: "problem",
      tire: "normal",
      light: "normal",
      exhaust: "normal"
    }
  },
  {
    name: "Lighting System Issue",
    data: {
      engine: "normal",
      battery: "normal",
      tire: "normal",
      light: "problem",
      exhaust: "normal"
    }
  }
];

// ---------- Random Scenario ----------
const selectedScenario =
  scenarios[Math.floor(Math.random() * scenarios.length)];

const vehicleData = selectedScenario.data;

const detailData = {
  engine: {
    title: "เครื่องยนต์",
    detail: "ตรวจพบการทำงานผิดปกติของเครื่องยนต์",
    advice: "แนะนำให้นำรถเข้าตรวจสอบที่ศูนย์บริการ"
  },
  battery: {
    title: "แบตเตอรี่",
    detail: "แรงดันไฟต่ำกว่าปกติ (จำลอง)",
    advice: "ควรเปลี่ยนแบตเตอรี่ภายใน 7 วัน"
  },
  tire: {
    title: "ยางรถยนต์",
    detail: "แรงดันลมยางต่ำ",
    advice: "ควรเติมลมยางให้เหมาะสม"
  },
  light: {
    title: "ระบบไฟ",
    detail: "ไฟหน้าทำงานไม่สม่ำเสมอ",
    advice: "ควรตรวจสอบหลอดไฟ"
  },
  exhaust: {
    title: "ท่อไอเสีย",
    detail: "มีควันผิดปกติ",
    advice: "ควรตรวจสอบระบบไอเสีย"
  }
};
const repairData = {
  bangkok: [
    { name: "อู่ช่างเอก", spec: "แบตเตอรี่ / ระบบไฟ", phone: "08X-XXX-1111" },
    { name: "ศูนย์บริการ ABC", spec: "เครื่องยนต์", phone: "08X-XXX-2222" }
  ],
  chiangmai: [
    { name: "อู่ล้านนา", spec: "ยาง / เบรก", phone: "08X-XXX-3333" }
  ],
  khonkaen: [
    { name: "อู่ขอนแก่นการช่าง", spec: "ระบบไอเสีย", phone: "08X-XXX-4444" }
  ]
};
