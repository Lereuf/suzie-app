const { invoke } = window.__TAURI__.core;

const shwn = document.querySelector('#shown-liste');
const contenu = document.querySelector('#contenu');

shwn.addEventListener('click', () => {
    contenu.classList.toggle('contenu-hidden');
});