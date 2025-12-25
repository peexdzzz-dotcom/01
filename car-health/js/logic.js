/* ---------- Navigation ---------- */
function goHealth(){
  window.location.href = "health.html";
}

function goBack(){
  window.location.href = "index.html";
}

function goLogin(){
  window.location.href = "login.html";
}

/* ---------- Time ---------- */
setInterval(() => {
  const timeEl = document.getElementById("time");
  if(timeEl){
    const now = new Date();
    timeEl.innerText = now.toLocaleTimeString();
  }
}, 1000);

/* ---------- Render Vehicle Health ---------- */
function renderStatus(id, status){
  const el = document.getElementById(id);
  if(!el) return;

  if(status === "normal"){
    el.innerHTML += " <span class='ok'>ปกติ</span>";
  } else {
    // 👇 กดได้เฉพาะสถานะแดง
    el.innerHTML += 
      ` <span class='bad clickable' onclick="showDetail('${id}')">
          มีปัญหา
        </span>`;
  }
}

function renderHealth(){
  let problemCount = 0;
  let total = 0;
  let score = 0;

  for(let key in vehicleData){
    total++;
    if(vehicleData[key] === "problem"){
      problemCount++;
    } else {
      score += 20; // ปกติได้ 20 คะแนน
    }
    renderStatus(key, vehicleData[key]);
  }

  // Summary
  const summary = document.getElementById("summary");
  if(summary){
    if(problemCount === 0){
      summary.innerText = "รถอยู่ในสภาพพร้อมใช้งาน";
    } else {
      summary.innerText = `ตรวจพบปัญหา ${problemCount} จุด แนะนำให้ตรวจสอบ`;
    }
  }

  // Score
  document.getElementById("score").innerText =
    `Health Score: ${score}%`;

  // Risk Level
  const risk = document.getElementById("risk");
  if(score === 100){
    risk.innerText = "Risk Level: LOW (ปลอดภัย)";
    risk.style.color = "green";
  } else if(score >= 60){
    risk.innerText = "Risk Level: MEDIUM (ควรเฝ้าระวัง)";
    risk.style.color = "orange";
  } else {
    risk.innerText = "Risk Level: HIGH (ควรซ่อมด่วน)";
    risk.style.color = "red";
  }
}


/* เรียกเมื่อเปิดหน้า health.html */
if(typeof vehicleData !== "undefined"){
  renderHealth();
}

/* ---------- Modal Detail ---------- */
function showDetail(key){
  if(!detailData || !detailData[key]) return;

  document.getElementById("modalTitle").innerText = detailData[key].title;
  document.getElementById("modalDetail").innerText = detailData[key].detail;
  document.getElementById("modalAdvice").innerText =
    "คำแนะนำ: " + detailData[key].advice;

  document.getElementById("modal").style.display = "flex";
}

function closeModal(){
  document.getElementById("modal").style.display = "none";
}

/* ---------- Scan Card (Simulation) ---------- */
const users = ["User001", "User002", "User003"];

function scanCard(){
  const user = users[Math.floor(Math.random() * users.length)];
  document.getElementById("user").innerText = user;

  const now = new Date();
  const date = now.toLocaleDateString("th-TH");
  const time = now.toLocaleTimeString("th-TH");

  // 🔥 เก็บข้อมูล Last Checked
  localStorage.setItem("lastUser", user);
  localStorage.setItem("lastTime", `${date} ${time}`);

  const row = `
    <tr>
      <td>${user}</td>
      <td>${date}</td>
      <td>${time}</td>
    </tr>
  `;

  document.getElementById("logBody").innerHTML += row;
  alert("เข้าสู่ระบบเรียบร้อย");
}

function goRepair(){
  window.location.href = "repair.html";
}

function renderRepair(){
  const area = document.getElementById("area").value;
  const list = document.getElementById("repairList");
  list.innerHTML = "";

  repairData[area].forEach(shop => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${shop.name}</strong><br>
      ความเชี่ยวชาญ: ${shop.spec}<br>
      โทร: ${shop.phone}
    `;
    list.appendChild(li);
  });
}

// เรียกตอนเปิดหน้า repair.html
if(typeof repairData !== "undefined"){
  setTimeout(renderRepair, 100);
}
function renderLastCheck(){
  const user = localStorage.getItem("lastUser");
  const time = localStorage.getItem("lastTime");

  const el = document.getElementById("lastCheck");
  if(!el) return;

  if(user && time){
    el.innerText = `ตรวจสอบล่าสุด: ${time} โดย ${user}`;
  } else {
    el.innerText = "ยังไม่มีประวัติการตรวจสอบ";
  }
}

// เรียกเมื่อเปิดหน้า health.html
renderLastCheck();
const dateEl = document.getElementById("date");
if(dateEl){
  const today = new Date();
  dateEl.innerText = today.toLocaleDateString("th-TH", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });
}
function updateDateTime(){
  const now = new Date();

  // เวลา
  const timeEl = document.getElementById("time");
  if(timeEl){
    timeEl.innerText = now.toLocaleTimeString("th-TH");
  }

  // วันที่
  const dateEl = document.getElementById("date");
  if(dateEl){
    dateEl.innerText = now.toLocaleDateString("th-TH", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }
}

// เรียกครั้งแรก
updateDateTime();

// อัปเดตทุก 1 วินาที
setInterval(updateDateTime, 1000);
function renderScenario(){
  const el = document.getElementById("scenario");
  if(el && typeof selectedScenario !== "undefined"){
    el.innerText = `Scenario: ${selectedScenario.name} (Simulated)`;
  }
}

renderScenario();
