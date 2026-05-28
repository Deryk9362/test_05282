document.getElementById('pain-slider').addEventListener('input', (e) => {
    document.getElementById('pain-value').textContent = e.target.value;
});

document.getElementById('start-btn').addEventListener('click', () => {
    const consoleEl = document.getElementById('console');
    consoleEl.innerHTML = '<p style="color: purple; font-style: italic;">🧠 PM: Analyzing requirements...</p>';
    
    setTimeout(() => {
        consoleEl.innerHTML += '<p>✅ 執行完成</p>';
    }, 1500);
});

function copyCode() {
    // Implement copy functionality
}
