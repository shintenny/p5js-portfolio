let color1, color2;

function setup() {
  createCanvas(600, 400);
  
  color1 = color(140, 240, 140, 110); // 기존 색상 
  color2 = color(140, 140, 240, 110); // 변환 색상
}

function draw() {
  background(255, 255, 240);

  let t = frameCount * 0.05; 
  let m = millis() * 0.0015; 

  // 색상 변화
  noStroke();
  let amt = (sin(m) + 1) / 2;
  fill(lerpColor(color1, color2, amt));
  
  // 마름모
  quad(300, 40, 520, 200, 300, 360, 80, 200);

  // 크기 변화
  let pulse = sin(t) * 40; 

  // 동심원 
  strokeWeight(3);
  noFill();
  stroke(255, 100, 70, 100);
  circle(300, 200, 300 + pulse);
  stroke(60, 180, 110, 100);
  circle(300, 200, 250 + pulse);
  stroke(145, 110, 220, 100);
  circle(300, 200, 200 + pulse);

  // 노랑 타원 
  noStroke();
  fill(255, 215, 0, 130);
  ellipse(300, 200, 450 + pulse, 150 + pulse * 0.3);

  // 별 모양
  fill(0, 130, 130, 100);
  triangle(63, 21, 22, 74, 91, 88);
  fill(255, 165, 0, 200);
  triangle(57, 99, 98, 46, 29, 32);

  fill(0, 130, 130, 100);
  triangle(517, 26, 521, 91, 584, 57);
  fill(255, 165, 0, 200);
  triangle(563, 94, 559, 29, 496, 63);

  fill(0, 130, 130, 100);
  triangle(98, 350, 32, 368, 50, 302);
  fill(255, 165, 0, 200);
  triangle(70, 378, 22, 330, 88, 312);

  fill(0, 130, 130, 100);
  triangle(533, 301, 511, 365, 578, 354);
  fill(255, 165, 0, 200);
  triangle(547, 379, 569, 315, 502, 326);

  // 위치 이동
  let moveY = cos(t) * 20; 
  
  // 위 아래 원 
  fill(0, 205, 210, 200);
  circle(300, 100 + moveY, 60);
  circle(300, 300 - moveY, 60);

  // X자 
  strokeWeight(10);
  noFill();
  stroke(255, 100, 0); 
  line(150, 50, 450, 350);
  line(150, 350, 450, 50);

  // 사이드 호
  stroke(160, 30, 240, 180);
  arc(150, 200, 100, 300, HALF_PI, PI + HALF_PI);
  arc(450, 200, 100, 300, -HALF_PI, HALF_PI);

  // 네이비 사각형
  stroke(0, 0, 130);
  rect(150, 100, 300, 200);

  // 바깥쪽 테두리
  stroke(90, 65, 50);
  strokeWeight(20);
  rect(10, 10, 580, 380);

  // 작은 정사각형
  let moveX = sin(t) * 15;
  noStroke();
  fill(160, 30, 240, 200);
  rect(285 + moveX, 35, 30, 30); 
  rect(285 - moveX, 335, 30, 30); 
  fill(255, 100, 0, 200);
  rect(45, 185 + moveY, 30, 30); 
  rect(525, 185 - moveY, 30, 30); 
}

function keyPressed() {
  if (key === 's' || key === 'S') {
    saveGif('abstract_animation', 4);
  }
}