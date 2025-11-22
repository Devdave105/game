const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('score');
const restartBtn = document.getElementById('restartBtn');
const loader = document.getElementById('loader');

canvas.width = 300;
canvas.height = 500;

let player, obstacles, score, gameOver, animationId;

// Initialize game variables
function initGame() {
    player = { x: 130, y: 450, width: 40, height: 40, speed: 5 };
    obstacles = [];
    score = 0;
    gameOver = false;
    scoreDisplay.textContent = `Score: ${score}`;
    restartBtn.style.display = 'none';
}

// Spawn obstacles
function spawnObstacle() {
    const width = Math.random() * 50 + 20;
    const x = Math.random() * (canvas.width - width);
    obstacles.push({ x: x, y: -50, width: width, height: 20, speed: Math.random() * 2 + 2 });
}

// Draw everything
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Player
    ctx.fillStyle = '#ff4d4d';
    ctx.fillRect(player.x, player.y, player.width, player.height);

    // Obstacles
    ctx.fillStyle = '#ffff00';
    obstacles.forEach(obs => ctx.fillRect(obs.x, obs.y, obs.width, obs.height));
}

// Update game logic
function update() {
    if (gameOver) return;

    obstacles.forEach(obs => obs.y += obs.speed);

    // Check collisions
    obstacles.forEach(obs => {
        if (
            player.x < obs.x + obs.width &&
            player.x + player.width > obs.x &&
            player.y < obs.y + obs.height &&
            player.y + player.height > obs.y
        ) {
            gameOver = true;
            cancelAnimationFrame(animationId);
            restartBtn.style.display = 'inline-block';
            alert(`Game Over! Score: ${score}`);
        }
    });

    // Remove off-screen obstacles and increase score
    obstacles = obstacles.filter(obs => {
        if (obs.y > canvas.height) {
            score++;
            scoreDisplay.textContent = `Score: ${score}`;
            return false;
        }
        return true;
    });
}

// Game loop
function gameLoop() {
    draw();
    update();
    if (!gameOver) animationId = requestAnimationFrame(gameLoop);
}

// Player controls
document.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft' && player.x > 0) player.x -= player.speed;
    if (e.key === 'ArrowRight' && player.x + player.width < canvas.width) player.x += player.speed;
});

// Touch controls for mobile
canvas.addEventListener('touchmove', e => {
    const touchX = e.touches[0].clientX - canvas.getBoundingClientRect().left;
    player.x = touchX - player.width / 2;
    if (player.x < 0) player.x = 0;
    if (player.x + player.width > canvas.width) player.x = canvas.width - player.width;
});

// Restart game
restartBtn.addEventListener('click', () => {
    initGame();
    gameLoop();
});

// Lazy load simulation
window.addEventListener('load', () => {
    setTimeout(() => {
        loader.style.display = 'none';
        initGame();
        gameLoop();
    }, 1500); // 1.5s fake loading
});

// Spawn obstacles every 1s
setInterval(() => {
    if (!gameOver) spawnObstacle();
}, 1000);
