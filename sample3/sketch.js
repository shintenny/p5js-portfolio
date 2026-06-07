let shirtR = 50, shirtG = 100, shirtB = 150;

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(200, 240, 255);

  let mx = map(mouseX, 0, width, -12, 12);
  let my = map(mouseY, 0, height, -8, 8);

  // 상반신
  fill(shirtR, shirtG, shirtB);
  noStroke();
  rect(150, 320, 300, 150, 50, 50, 0, 0);

  // 목
  fill(255, 220, 190);
  rect(260, 280, 80, 50);

  // 귀
  stroke(0);
  strokeWeight(2);
  ellipse(185, 180, 30, 50);
  ellipse(415, 180, 30, 50);

  // 얼굴
  fill(255, 220, 190);
  ellipse(300, 180, 240, 260);

  // 눈
  fill(255);
  stroke(0);
  strokeWeight(2);
  ellipse(250, 190, 40, 25);
  ellipse(350, 190, 40, 25);

  // 눈 상호작용 
  if (mouseIsPressed) {
    // 웃는 눈
    noFill();
    stroke(0);
    strokeWeight(3);
    arc(250, 195, 30, 20, PI, 0); 
    arc(350, 195, 30, 20, PI, 0);
  } else {
    // 일반 눈
    fill(0);
    noStroke();
    circle(250 + mx, 190 + my, 15);
    circle(350 + mx, 190 + my, 15);
  }

  // 안경
  noFill();
  stroke(0);
  strokeWeight(4);
  rect(220, 170, 65, 45, 10);
  rect(315, 170, 65, 45, 10);
  line(285, 190, 315, 190);

  // 코
  stroke(0);
  strokeWeight(2);
  line(295, 185, 288, 225);
  line(305, 185, 313, 225);
  noFill();
  arc(292, 225, 16, 10, 0, PI);
  arc(308, 225, 16, 10, 0, PI);

  // 입 상호작용
  stroke(200, 100, 100);
  if (mouseIsPressed) {
    arc(300, 260, 60, 40, 0, PI); // 웃는 입
  } else {
    arc(300, 270, 50, 30, 0, PI); // 일반 입
    line(275, 270, 325, 270);
  }

  // 모자
  fill(30, 40, 75);
  noStroke();
  beginShape();
  vertex(300, 30);
  bezierVertex(370, 40, 410, 90, 420, 150);
  vertex(180, 150);
  bezierVertex(190, 90, 230, 40, 300, 30);
  endShape(CLOSE);
  // 챙
  arc(300, 150, 210, 60, 0, PI);
  // NY 로고
  stroke(255);
  strokeWeight(3);
  noFill();
  beginShape(); // N
  vertex(285, 100); vertex(285, 70); vertex(315, 100); vertex(315, 70);
  endShape();
  beginShape(); // Y
  vertex(295, 65); vertex(300, 85); vertex(305, 65);
  endShape();
  line(300, 85, 300, 105);
}

// 키보드 상호작용, 티셔츠 색상 변경
function keyPressed() {
  if (key == 'r' || key == 'R') {
    shirtR = 200; shirtG = 50; shirtB = 50; // 빨강
  } else if (key == 'g' || key == 'G') {
    shirtR = 50; shirtG = 150; shirtB = 50; // 녹색
  } else if (key == 'b' || key == 'B') {
    shirtR = 50; shirtG = 100; shirtB = 150; // 파랑
  }
  
  // GIF 저장
   if (key == 's' || key == 'S') {
    saveGif('character_action.gif', 10);
  }
}

