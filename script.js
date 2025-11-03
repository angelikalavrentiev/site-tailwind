//dark mode
document.getElementById('toggleDarkMode').addEventListener('click', function() {
          document.documentElement.classList.toggle('dark');
      });

//burger menu
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');

burger.addEventListener('click', () => {
menu.classList.toggle('hidden');
});