const canvas = document.getElementById("scene");
const ctx = canvas.getContext("2d");

// ตัวแปรสำหรับ animation
let clouds = [{x:50,y:80},{x:300,y:120},{x:600,y:60}]; // เมฆ
let riverOffset = 0; // ใช้เลื่อนลายเส้นน้ำ
let sunHue = 40; // สีพระอาทิตย์ (เปลี่ยนตามเวลา)

// ฟังก์ชันวาดภูเขาไฟฟูจิ
function drawFuji(x, y, width, height) {
  // ตัวภูเขา (สามเหลี่ยมใหญ่)
  ctx.beginPath();
  ctx.moveTo(x - width / 2, y);
  ctx.lineTo(x, y - height);
  ctx.lineTo(x + width / 2, y);
  ctx.closePath();
  ctx.fillStyle = "#5C755E"; // สีเขียวอมเทา
  ctx.fill();

  // หิมะบนยอด
  ctx.beginPath();
  ctx.moveTo(x - width * 0.15, y - height * 0.75);
  ctx.lineTo(x, y - height);
  ctx.lineTo(x + width * 0.15, y - height * 0.75);
  ctx.closePath();
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();

  // เพิ่มลวดลายหิมะให้ดูไม่เรียบ
  ctx.beginPath();
  ctx.moveTo(x - width * 0.15, y - height * 0.75);
  ctx.lineTo(x - width * 0.05, y - height * 0.7);
  ctx.lineTo(x + width * 0.05, y - height * 0.72);
  ctx.lineTo(x + width * 0.15, y - height * 0.75);
  ctx.closePath();
  ctx.fillStyle = "#F8F8F8";
  ctx.fill();
}


// ฟังก์ชันวาดต้นไม้
function drawTree(x, y) {
  const trunkWidth = 14;
  const trunkHeight = 50;

  // ลำต้นแบบ gradient
  const trunkGradient = ctx.createLinearGradient(x, y, x, y + trunkHeight);
  trunkGradient.addColorStop(0, "#8B4513"); // สีลำต้นบน
  trunkGradient.addColorStop(1, "#5C3317"); // สีลำต้นล่าง
  ctx.fillStyle = trunkGradient;
  ctx.fillRect(x - trunkWidth / 2, y, trunkWidth, trunkHeight);

  // พุ่มใบหลายชั้น
  const leafLayers = [
    { dx: 0, dy: -10, r: 30 },
    { dx: -20, dy: 0, r: 25 },
    { dx: 20, dy: 0, r: 25 },
    { dx: -10, dy: 10, r: 20 },
    { dx: 10, dy: 10, r: 20 },
  ];

  leafLayers.forEach(layer => {
    const leafGradient = ctx.createRadialGradient(x + layer.dx, y + layer.dy, layer.r * 0.3, x + layer.dx, y + layer.dy, layer.r);
    leafGradient.addColorStop(0, "rgba(144,238,144,0.9)"); // สีเขียวอ่อนตรงกลาง
    leafGradient.addColorStop(1, "rgba(0,100,0,0.8)");       // สีเขียวเข้มด้านขอบ
    ctx.fillStyle = leafGradient;
    ctx.beginPath();
    ctx.arc(x + layer.dx, y + layer.dy, layer.r, 0, Math.PI * 2);
    ctx.fill();
  });

  // แสงสะท้อนเล็ก ๆ บนใบไม้
  ctx.beginPath();
  ctx.arc(x, y, 15, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,0.1)";
  ctx.fill();
}


// ฟังก์ชันวาดปราสาท
function drawCastle() {
  // กำแพงหลัก
  ctx.fillStyle = "#C0C0C0"; // สีเทาหิน
  ctx.fillRect(120, 300, 150, 100);

  // หอคอยซ้าย
  ctx.fillRect(90, 250, 50, 150);
  ctx.beginPath();
  ctx.moveTo(90, 250);
  ctx.lineTo(115, 210);
  ctx.lineTo(140, 250);
  ctx.closePath();
  ctx.fillStyle = "#808080";
  ctx.fill();

  // หอคอยขวา
  ctx.fillRect(250, 250, 50, 150);
  ctx.beginPath();
  ctx.moveTo(250, 250);
  ctx.lineTo(275, 210);
  ctx.lineTo(300, 250);
  ctx.closePath();
  ctx.fillStyle = "#808080";
  ctx.fill();

  // ประตูปราสาท
  ctx.fillStyle = "#654321";
  ctx.fillRect(175, 340, 40, 60);

  // หน้าต่างหอคอย
  ctx.fillStyle = "#000000";
  ctx.fillRect(105, 280, 20, 25);
  ctx.fillRect(265, 280, 20, 25);

  // ธงบนยอดหอคอย
  ctx.beginPath();
  ctx.moveTo(115, 210);
  ctx.lineTo(115, 190);
  ctx.lineTo(140, 200);
  ctx.lineTo(115, 210);
  ctx.fillStyle = "red";
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(275, 210);
  ctx.lineTo(275, 190);
  ctx.lineTo(300, 200);
  ctx.lineTo(275, 210);
  ctx.fillStyle = "red";
  ctx.fill();
}
// ฟังก์ชันวาดเมฆสวยแบบนุ่มฟู
function drawCloud(x, y) {
  // สร้าง gradient ไล่สีในเมฆ
  const gradient = ctx.createRadialGradient(x, y, 10, x, y, 60);
  gradient.addColorStop(0, "rgba(255,255,255,0.95)");
  gradient.addColorStop(0.5, "rgba(255,255,255,0.85)");
  gradient.addColorStop(1, "rgba(200,200,255,0.7)");

  ctx.fillStyle = gradient;

  // ก้อนเมฆหลัก (ซ้อนวงกลมหลายก้อน)
  const circles = [
    { dx: 0, dy: 0, r: 30 },
    { dx: 25, dy: -10, r: 35 },
    { dx: 55, dy: 0, r: 30 },
    { dx: 30, dy: 10, r: 40 },
    { dx: 10, dy: 10, r: 25 },
  ];

  circles.forEach(c => {
    ctx.beginPath();
    ctx.arc(x + c.dx, y + c.dy, c.r, 0, Math.PI * 2);
    ctx.fill();
  });

  // เพิ่มแสงสะท้อนนิด ๆ ให้ดูมีมิติ
  ctx.beginPath();
  ctx.arc(x + 25, y - 15, 15, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,0.4)";
  ctx.fill();

  // ขอบเงาด้านล่างเล็กน้อย
  const shadowGradient = ctx.createLinearGradient(x, y + 10, x, y + 40);
  shadowGradient.addColorStop(0, "rgba(255,255,255,0.2)");
  shadowGradient.addColorStop(1, "rgba(150,150,200,0.4)");
  ctx.fillStyle = shadowGradient;
  ctx.beginPath();
  ctx.ellipse(x + 30, y + 25, 60, 15, 0, 0, Math.PI * 2);
  ctx.fill();
}


// ฟังก์ชันวาดแม่น้ำ
function drawRiver() {
  ctx.beginPath();
  ctx.moveTo(0, 420);
  ctx.bezierCurveTo(200, 400, 400, 600, 900, 500);
  ctx.lineTo(900, 600);
  ctx.lineTo(0, 600);
  ctx.closePath();
  ctx.fillStyle = "#1E90FF";
  ctx.fill();

  // เส้นน้ำไหล (ใช้ offset)
  ctx.strokeStyle = "rgba(255,255,255,0.5)";
  ctx.lineWidth = 2;
  ctx.setLineDash([20, 15]);
  ctx.lineDashOffset = -riverOffset;
  ctx.beginPath();
  ctx.moveTo(0, 480);
  ctx.bezierCurveTo(200, 470, 400, 570, 900, 530);
  ctx.stroke();
  ctx.setLineDash([]);
}

// ฟังก์ชันวาดทั้งหมด
function drawScene() {
  // วาดท้องฟ้า (ไล่สี)
  let skyGradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
  skyGradient.addColorStop(0, "#87CEEB");
  skyGradient.addColorStop(1, "#ffffff");
  ctx.fillStyle = skyGradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // วาดพระอาทิตย์ (เปลี่ยนสี)
  ctx.beginPath();
  ctx.arc(120, 100, 60, 0, Math.PI * 2);
  ctx.fillStyle = `hsl(${sunHue},100%,50%)`;
  ctx.fill();
  ctx.strokeStyle = "orange";
  ctx.lineWidth = 4;
  ctx.stroke();

  // วาดเมฆ
  clouds.forEach(c=>{
    drawCloud(c.x, c.y);
  });

  // วาดภูเขาฟูจิ
drawFuji(450, 400, 500, 250); // x=กลางฉาก, y=ฐานภูเขา, width, heights



  // วาดท้องนา
  ctx.fillStyle = "#7CFC00";
  ctx.fillRect(0, 400, canvas.width, 150);

  // วาดต้นไม้
  drawTree(700, 370);
  drawTree(760, 380);
  drawTree(820, 360);

  // วาดปราสาท
  drawCastle();

  // วาดแม่น้ำ
  drawRiver();
}

// ฟังก์ชันอัปเดต animation
function update() {
  // เมฆลอย
  clouds.forEach(c => {
    c.x += 0.3;
    if(c.x > canvas.width+60) c.x = -60; // วนกลับ
  });

  // น้ำไหล
  riverOffset += 1;

  // สีพระอาทิตย์เปลี่ยน (วนไปกลับ)
  sunHue += 0.2;
  if(sunHue > 60) sunHue = 40;
}

// loop
function loop() {
  update();
  drawScene();
  requestAnimationFrame(loop);
}

loop(); // เริ่ม animation