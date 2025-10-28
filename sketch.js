let score = 0;
let bestScore = 0;
let timer = 30;
let isPlaying = false;
let targetX, targetY;
let targetRadius = 30;
let startTime;


function setup() {
  createCanvas(600, 400);
  targetX = width / 2;
  targetY = height / 2;
  
}

// --- Функція старту гри ---
function startGame() {
  isPlaying = true;
  score = 0;
  timer = 30;
  startTime = millis();
}

// --- Функція зупинки гри ---
function stopGame() {
  isPlaying = false;
  if (score > bestScore) {
    bestScore = score;
    storeItem('bestScore', bestScore); 
  }
}

// --- Інтерефейс ---
function displayUI() {
  textSize(24);
  textAlign(LEFT, TOP);
  fill(0);
  
  text("Рахунок: " + score, 10, 10);
  text("Час: " + ceil(timer), width / 2 - 45, 10);
  text("Найкращий: " + bestScore, width - 180, 10);
}

// Ця функція виконується постійно
function draw() {
  background(220); // Заливаємо фон світло-сірим кольором

  if (isPlaying) {
    
    fill(255, 0, 0); // Червоний колір
    circle(targetX, targetY, 60);

    // Оновлюємо та показуємо таймер
    let elapsedTime = (millis() - startTime) / 1000;
    timer = 30 - elapsedTime;
    
    if (timer <= 0) {
      timer = 0;
      stopGame();
    }
    
  } else {
    // ---- Екран очікування ----
    
    textSize(24);
    textAlign(CENTER, CENTER);
    fill(0);
    if (score > 0) {
       text("Час вийшов! Ваш рахунок: " + score, width / 2, height / 2 - 40);
       text("Натисніть ПРОБІЛ, щоб почати знову", width / 2, height / 2);
    } else {
       text("Натисніть ПРОБІЛ, щоб почати", width / 2, height / 2);
    }
  }
  
  // Відображення інтерфейсу (рахунок, таймер, найкращий результат)
  displayUI();
}

// --- Обробка кліків мишею ---
function mousePressed() {
  if (isPlaying) {
    let distance = dist(mouseX, mouseY, targetX, targetY);
    if (distance < targetRadius) {
      score++;
      // Переміщуємо мішень у випадкове місце
      targetX = random(targetRadius, width - targetRadius);
      targetY = random(targetRadius, height - targetRadius);
    }
  }
}

// --- Обробка натискання клавіш ---
function keyPressed() {
  if (key === ' ') {
    if (isPlaying) {
      stopGame();
    } else {
      startGame();
    }
  }
}


