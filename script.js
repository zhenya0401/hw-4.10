// ЗАВДАННЯ 1. ТАЙМЕР ІНТЕРВАЛУ

const startInterval = document.getElementById("startInterval");
const message = document.getElementById("message");

startInterval.addEventListener("click", function() {
    let count = 0;

    startInterval.disabled = true;

    let interval = setInterval(function() {
        count++;

        message.textContent = "Повідомлення №" + count;

        if (count === 5) {
            clearInterval(interval);
            message.textContent = "Виведено 5 повідомлень! Таймер зупинено.";
            startInterval.disabled = false;
        }

    }, 1000);
});


// ЗАВДАННЯ 2. АНІМАЦІЯ ЕЛЕМЕНТІВ

const startAnimation = document.getElementById("startAnimation");
const boxes = document.querySelectorAll(".box");

let animationInterval = null;

startAnimation.addEventListener("click", function() {

    if (animationInterval !== null) return;

    let step = false;

    animationInterval = setInterval(function() {

        step = !step;

        boxes.forEach(function(box) {
            box.classList.toggle("active", step);
        });

    }, 500);

    startAnimation.textContent = "Анімація запущена";

    setTimeout(function() {
        clearInterval(animationInterval);
        animationInterval = null;

        boxes.forEach(function(box) {
            box.classList.remove("active");
        });

        startAnimation.textContent = "Запустити анімацію";

    }, 5000);
});


// ЗАВДАННЯ 3. ІНТЕРАКТИВНА ГРА

const gameButton = document.getElementById("gameButton");
const clickTarget = document.getElementById("clickTarget");

const score = document.getElementById("score");
const clicks = document.getElementById("clicks");
const gameTime = document.getElementById("gameTime");

let points = 0;
let clickCount = 0;
let timeLeft = 10;
let gameInterval = null;

gameButton.addEventListener("click", function() {

    points = 0;
    clickCount = 0;
    timeLeft = 10;

    score.textContent = points;
    clicks.textContent = clickCount;
    gameTime.textContent = timeLeft;

    gameButton.disabled = true;
    clickTarget.disabled = false;

    gameInterval = setInterval(function() {

        timeLeft--;
        gameTime.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(gameInterval);

            clickTarget.disabled = true;
            gameButton.disabled = false;

            alert(
                "Гру завершено!\n" +
                "Очки: " + points + "\n" +
                "Кількість натискань: " + clickCount
            );
        }

    }, 1000);

});

clickTarget.addEventListener("click", function() {

    if (timeLeft > 0 && !gameButton.disabled) return;

    points += 1;
    clickCount += 1;

    score.textContent = points;
    clicks.textContent = clickCount;

});


// ЗАВДАННЯ 4. КОНТРОЛЬ ЧАСУ

const userTime = document.getElementById("userTime");
const startTimer = document.getElementById("startTimer");
const timerMessage = document.getElementById("timerMessage");

let timeout = null;

startTimer.addEventListener("click", function() {

    const seconds = Number(userTime.value);

    if (!Number.isInteger(seconds) || seconds < 1) {
        timerMessage.textContent = "Введи правильний час!";
        return;
    }

    clearTimeout(timeout);

    timerMessage.textContent = "Очікування " + seconds + " секунд...";

    timeout = setTimeout(function() {
        timerMessage.textContent = "Час вийшов! ⏰";
    }, seconds * 1000);

});