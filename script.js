document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('game-canvas');
    const ctx = canvas.getContext('2d');
    const scoreDisplay = document.getElementById('score');
    const finalScoreDisplay = document.getElementById('final-score');
    const startScreen = document.getElementById('start-screen');
    const gameOverScreen = document.getElementById('game-over-screen');
    const startButton = document.getElementById('start-button');
    const restartButton = document.getElementById('restart-button');

    const gridSize = 20;
    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;

    let snake, food, score, direction, changingDirection, gameLoop;

    function startGame() {
        startScreen.style.display = 'none';
        gameOverScreen.style.display = 'none';

        snake = [
            { x: 140, y: 100 },
            { x: 120, y: 100 },
            { x: 100, y: 100 },
            { x: 80, y: 100 },
            { x: 60, y: 100 }
        ];
        score = 0;
        direction = 'RIGHT';
        changingDirection = false;
        scoreDisplay.innerText = score;

        generateFood();
        main();
    }

    function main() {
        if (didGameEnd()) {
            showGameOver();
            return;
        }

        changingDirection = false;
        gameLoop = setTimeout(() => {
            clearCanvas();
            drawFood();
            moveSnake();
            drawSnake();
            main();
        }, 100);
    }

    function clearCanvas() {
        ctx.fillStyle = 'black';
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);
    }

    function drawSnakePart(part) {
        ctx.fillStyle = '#4caf50'; // Snake color
        ctx.strokeStyle = '#121212'; // Border color
        ctx.fillRect(part.x, part.y, gridSize, gridSize);
        ctx.strokeRect(part.x, part.y, gridSize, gridSize);
    }

    function drawSnake() {
        snake.forEach(drawSnakePart);
    }

    function drawFood() {
        ctx.fillStyle = '#f44336'; // Food color
        ctx.strokeStyle = '#121212';
        ctx.fillRect(food.x, food.y, gridSize, gridSize);
        ctx.strokeRect(food.x, food.y, gridSize, gridSize);
    }

    function moveSnake() {
        const head = { x: snake[0].x, y: snake[0].y };

        switch (direction) {
            case 'UP': head.y -= gridSize; break;
            case 'DOWN': head.y += gridSize; break;
            case 'LEFT': head.x -= gridSize; break;
            case 'RIGHT': head.x += gridSize; break;
        }

        snake.unshift(head);

        const didEatFood = snake[0].x === food.x && snake[0].y === food.y;
        if (didEatFood) {
            score += 10;
            scoreDisplay.innerText = score;
            generateFood();
        } else {
            snake.pop();
        }
    }

    function generateFood() {
        food = {
            x: Math.floor(Math.random() * (canvasWidth / gridSize)) * gridSize,
            y: Math.floor(Math.random() * (canvasHeight / gridSize)) * gridSize
        };
        // Ensure food doesn't spawn on the snake
        snake.forEach(part => {
            if (part.x === food.x && part.y === food.y) {
                generateFood();
            }
        });
    }

    function changeDirection(event) {
        if (changingDirection) return;
        changingDirection = true;

        const keyPressed = event.key;
        const goingUp = direction === 'UP';
        const goingDown = direction === 'DOWN';
        const goingLeft = direction === 'LEFT';
        const goingRight = direction === 'RIGHT';

        if (keyPressed === 'ArrowUp' && !goingDown) direction = 'UP';
        if (keyPressed === 'ArrowDown' && !goingUp) direction = 'DOWN';
        if (keyPressed === 'ArrowLeft' && !goingRight) direction = 'LEFT';
        if (keyPressed === 'ArrowRight' && !goingLeft) direction = 'RIGHT';
    }

    function didGameEnd() {
        // Check for self-collision
        for (let i = 4; i < snake.length; i++) {
            if (snake[i].x === snake[0].x && snake[i].y === snake[0].y) return true;
        }
        // Check for wall collision
        const hitLeftWall = snake[0].x < 0;
        const hitRightWall = snake[0].x >= canvasWidth;
        const hitTopWall = snake[0].y < 0;
        const hitBottomWall = snake[0].y >= canvasHeight;
        return hitLeftWall || hitRightWall || hitTopWall || hitBottomWall;
    }

    function showGameOver() {
        clearTimeout(gameLoop);
        finalScoreDisplay.innerText = score;
        gameOverScreen.style.display = 'flex';
    }

    // Event Listeners
    startButton.addEventListener('click', startGame);
    restartButton.addEventListener('click', startGame);
    document.addEventListener('keydown', changeDirection);
});