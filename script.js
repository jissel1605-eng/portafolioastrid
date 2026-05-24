document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('portfolio-form');
    const status = document.getElementById('status');

    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const btn = form.querySelector('.send-btn');
            const originalText = btn.innerHTML;

            btn.innerHTML = "Enviando...";
            btn.style.opacity = "0.7";

            setTimeout(() => {
                status.style.color = "#10b981";
                status.innerHTML = "¡Mensaje enviado con éxito!";
                form.reset();
                btn.innerHTML = originalText;
                btn.style.opacity = "1";
                
                setTimeout(() => status.innerHTML = "", 3000);
            }, 1500);
        });
    }
});