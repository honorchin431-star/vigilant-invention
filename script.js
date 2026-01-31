const messages = [
    "早点休息", "期待下一次见面", "梦想成真", "保持微笑呀", "多穿衣服", 
    "记得吃水果", "别熬夜", "愿所有烦恼都消失", "每天都要元气满满", "保持好心情", 
    "好好爱自己", "开心嘛", "我想你了", "天冷了", "多喝水哦~", "金榜题名", 
    "今天过得开心嘛", "顺顺利利"
];

const colors = [
    "#FFB7B2", // Pink
    "#B5EAD7", // Light Green
    "#C7CEEA", // Light Blue
    "#FFFDAC", // Light Yellow
    "#FFDAC1"  // Light Orange
];

const scene = document.getElementById('scene');
const MAX_WINDOWS = 200; // Increased limit to fill screen
const SPAWN_INTERVAL = 400; // Adjusted spawn rate (0.4s) for rhythm
let zIndexCounter = 1000; // Start high to ensure new ones are on top

// Start Modal Logic
const startOverlay = document.getElementById('start-overlay');
const startBtn = document.getElementById('start-btn');

startBtn.addEventListener('click', () => {
    // Hide modal
    startOverlay.classList.add('hidden');
    
    // Start animation loop
    setInterval(spawnWindow, SPAWN_INTERVAL);
    
    // Optional: Play music if you had any, but for now just start visuals
});

// Utility functions
function randomRange(min, max) {
    return Math.random() * (max - min) + min;
}

function randomChoice(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function spawnWindow() {
    // 1. Check limit and cleanup old windows if necessary
    const existingWindows = document.getElementsByClassName('window');
    if (existingWindows.length >= MAX_WINDOWS) {
        // Remove the oldest one (first in the DOM)
        existingWindows[0].remove();
    }

    // 2. Create Element
    const element = document.createElement('div');
    element.classList.add('window');
    
    // 3. Content & Style
    const msg = randomChoice(messages);
    const color = randomChoice(colors);
    
    element.innerHTML = `
        <div class="title-bar">
            <div class="title-left">
                <span class="icon">🍃</span>
                <span>温馨提示</span>
            </div>
            <div class="title-right">
                <span class="btn btn-min"></span>
                <span class="btn btn-max"></span>
                <span class="btn btn-close"></span>
            </div>
        </div>
        <div class="content">
            ${msg}
        </div>
    `;
    
    // Apply theme color
    element.style.setProperty('--theme-color', color);
    
    // 4. Random Position (Center Area)
    // Avoid edges. Window is ~280px wide, ~160px high.
    // Let's spawn them within 5% to 95% of screen width, 10% to 90% of height to fill more space.
    const winWidth = 280;
    const winHeight = 160;
    
    const minX = window.innerWidth * 0.05;
    const maxX = window.innerWidth * 0.95 - winWidth;
    
    const minY = window.innerHeight * 0.1;
    const maxY = window.innerHeight * 0.9 - winHeight;
    
    // Clamp values
    const x = Math.max(0, randomRange(minX, Math.max(minX, maxX)));
    const y = Math.max(0, randomRange(minY, Math.max(minY, maxY)));
    
    element.style.left = `${x}px`;
    element.style.top = `${y}px`;
    
    // 5. Random Depth (Scale & Z-Index)
    // Scale varies a bit more: 0.8 to 1.2
    const scale = randomRange(0.8, 1.2);
    element.style.setProperty('--scale', scale);
    
    // Increment Z-Index for every new window so it appears on top
    zIndexCounter++;
    element.style.zIndex = zIndexCounter;
    
    // 6. Append to Scene
    scene.appendChild(element);
    
    // 7. No Auto Cleanup (Permanent)
}
