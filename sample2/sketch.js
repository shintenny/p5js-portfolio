function setup() {
  createCanvas(600, 400);
  background(200, 240, 255);
  //상반신
  fill(50, 100, 150); 
  noStroke();
  rect(150, 320, 300, 150, 50, 50, 0, 0); 
  //목
  fill(255, 220, 190); 
  rect(260, 280, 80, 50);
  //귀
  stroke(0);
  strokeWeight(2);
  ellipse(185, 180, 30, 50);
  ellipse(415, 180, 30, 50); 
  //얼굴
  fill(255, 220, 190);
  ellipse(300, 180, 240, 260); 
  //눈
  fill(255);
  stroke(0);
  strokeWeight(2);
  ellipse(250, 190, 40, 25); 
  ellipse(350, 190, 40, 25); 
  fill(0);
  circle(250, 190, 15); 
  circle(350, 190, 15);
  //안경
  noFill();
  strokeWeight(4);
  rect(220, 170, 65, 45, 10); 
  rect(315, 170, 65, 45, 10); 
  line(285, 190, 315, 190);   
  //코
  stroke(0);
  strokeWeight(2);
  line(295, 185, 288, 225); 
  line(305, 185, 313, 225); 
  noFill();
  arc(292, 225, 16, 10, 0, PI); 
  arc(308, 225, 16, 10, 0, PI); 
  //입 
  stroke(200, 100, 100);
  arc(300, 270, 50, 30, 0, PI); 
  line(275, 270, 325, 270);    
  //모자
  fill(30, 40, 75);
  noStroke();
  beginShape();
  vertex(300, 30);
  bezierVertex(370, 40, 410, 90, 420, 150);
  vertex(180, 150);
  bezierVertex(190, 90, 230, 40, 300, 30);
  endShape(CLOSE);
  //챙
  arc(300, 150, 210, 60, 0, PI);
  //NY로고
  stroke(255);
  strokeWeight(3);
  noFill();
  //N
  beginShape();
  vertex(285, 100); vertex(285, 70); vertex(315, 100); vertex(315, 70);
  endShape();
  //Y
  beginShape();
  vertex(295, 65); vertex(300, 85); vertex(305, 65);
  endShape();
  line(300, 85, 300, 105);

}