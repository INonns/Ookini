const navButtons = document.querySelectorAll('.nav-btn');
const views = document.querySelectorAll('.view');

navButtons.forEach(button => {
    button.addEventListener('click', () => {
        //Reiniciar todos los botones y vistas
        navButtons.forEach(btn => {btn.classList.remove('active')});
        views.forEach(view => {view.classList.remove('active-view')});

        //Activar el boton presionado
        button.classList.add('active');

        //Encontrar la vista elegida y mostrarla
        const targetId = button.getAttribute('data-target');
        document.getElementById(targetId).classList.add('active-view');

        //Subir al tope del contenedor con la vista nueva
        const main = document.querySelector('main');
        if (main) {
            main.scrollTop = 0;
        }
    });
});