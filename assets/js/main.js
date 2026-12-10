// main.js

console.log("Hello, World!");

const dropdowns = document.querySelectorAll('.dropdwon');

dropdowns.forEach(dropdown => {
  const select = dropdown.querySelector('.select');
  const caret = dropdown.querySelector('.caret');
  const menu = dropdwon.querySelector('.menu');
  const options = dropdown.querySelectorAll'.menu li');
  const selected = dropdown.querySelector('selected');

  select.addEventlistener('click', () => {
    select.classList.toggle('select-clicked');
    caret.classList.toggle('caret-rotate');
    menu.classList.toggle('menu-open');
  });

  options.forEach(option => {
    option.addEventlistener('click', () => {
      selected.innerText = option.innerText;
      select.classList.remove('select-clicked');
      caret.classList.remove('caret-rotate');
      menu.classList.remove('menu-open');
      options.forEach(option => {
        option.classlist.remove('active');
      });
      option.classList.add('active');
    });
  });
});
