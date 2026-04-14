const loginForm = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const errorMessage = document.getElementById('errorMessage');

loginForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();
    errorMessage.textContent = '';

    if (username === '' || password === '') {
        errorMessage.style.color = '#D32F2F';
        errorMessage.textContent = 'Por favor, completa todos los campos.';
        return;
    }

    // Validación de roles
    if (username === 'admin' && password === 'admin') {
        errorMessage.style.color = '#2E7D32';
        errorMessage.textContent = 'Accediendo al panel de administrador...';
        setTimeout(() => {
            window.location.href = 'corte.html'; 
        }, 1000);
    } else if (username === 'user' && password === 'user') {
        errorMessage.style.color = '#2E7D32';
        errorMessage.textContent = 'Accediendo a la gestión de mesas...';
        setTimeout(() => {
            window.location.href = 'mesas.html'; 
        }, 1000);
    } else {
        errorMessage.style.color = '#D32F2F';
        errorMessage.textContent = 'Credenciales incorrectas.';
    }
});