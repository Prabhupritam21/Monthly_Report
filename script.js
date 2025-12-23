const toggleBtn = document.getElementById('theme-toggle');
const body = document.body;

// Check for saved user preference on load
if (localStorage.getItem('theme') === 'light') {
    body.classList.add('light-mode');
    toggleBtn.textContent = "☀️ Light";
}

toggleBtn.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    
    if (body.classList.contains('light-mode')) {
        localStorage.setItem('theme', 'light');
        toggleBtn.textContent = "☀️ Light";
    } else {
        localStorage.setItem('theme', 'dark');
        toggleBtn.textContent = "🌙 Dark";
    }
});