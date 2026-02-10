document.addEventListener('DOMContentLoaded', () => {
    
    // 1. إظهار السر
    const mysteryBtn = document.getElementById('mysteryBtn');
    const content = document.getElementById('hidden-content');

    mysteryBtn.addEventListener('click', () => {
        if (content.style.display === 'block') {
            content.style.display = 'none';
            mysteryBtn.textContent = 'اكتشف سر الحوت';
        } else {
            content.style.display = 'block';
            mysteryBtn.textContent = 'إخفاء السر';
        }
    });

    // 2. التحقق من النموذج
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('name').value;
        alert("أهلاً يا " + name + "! الحوت استلم رسالتك.");
        contactForm.reset();
    });
});