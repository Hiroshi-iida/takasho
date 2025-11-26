const canvas = document.getElementById("pixelCanvas");
const ctx = canvas.getContext("2d");

const size = 16;   // 16x16 のドット絵
const pixelSize = canvas.width / size;

let currentColor = "#ff0000";
let isDrawing = false;
let eraserMode = false;

// === マス目を描画 ===
function drawGrid() {
    ctx.strokeStyle = "#333";
    for (let i = 0; i <= size; i++) {
        ctx.beginPath();
        ctx.moveTo(i * pixelSize, 0);
        ctx.lineTo(i * pixelSize, canvas.height);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, i * pixelSize);
        ctx.lineTo(canvas.width, i * pixelSize);
        ctx.stroke();
    }
}

// 初期化
ctx.fillStyle = "#000";
ctx.fillRect(0, 0, canvas.width, canvas.height);
drawGrid();

// === 塗る関数 ===
function paint(x, y) {
    const col = Math.floor(x / pixelSize);
    const row = Math.floor(y / pixelSize);

    ctx.fillStyle = eraserMode ? "#000" : currentColor;
    ctx.fillRect(col * pixelSize, row * pixelSize, pixelSize, pixelSize);
    drawGrid();
}

// === マウス操作 ===
canvas.addEventListener("mousedown", e => {
    isDrawing = true;
    const rect = canvas.getBoundingClientRect();
    paint(e.clientX - rect.left, e.clientY - rect.top);
});

canvas.addEventListener("mousemove", e => {
    if (!isDrawing) return;
    const rect = canvas.getBoundingClientRect();
    paint(e.clientX - rect.left, e.clientY - rect.top);
});

canvas.addEventListener("mouseup", () => isDrawing = false);
canvas.addEventListener("mouseleave", () => isDrawing = false);

// === カラー変更 ===
document.getElementById("colorPicker").addEventListener("change", e => {
    currentColor = e.target.value;
    eraserMode = false;
});

// === 消しゴム ===
document.getElementById("eraser").addEventListener("click", () => {
    eraserMode = true;
});

// === キャンバス全消し ===
document.getElementById("clear").addEventListener("click", () => {
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    drawGrid();
});

// === PNG ダウンロード ===
document.getElementById("download").addEventListener("click", () => {
    const link = document.createElement("a");
    link.download = "dot.png";
    link.href = canvas.toDataURL();
    link.click();
});
