const btn = document.getElementById('modeToggle');

btn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    
    // Update button text
    if(document.body.classList.contains('dark-mode')) {
        btn.textContent = "☀️ Light Mode";
    } else {
        btn.textContent = "🌙 Dark Mode";
    }
});