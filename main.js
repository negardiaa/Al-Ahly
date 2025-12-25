let stars = document.getElementById('stars')
let Africaia = document.getElementById('Africaia')
let mountains3 = document.getElementById('mountains3')
let mountains4 = document.getElementById('mountains4')
let river5 = document.getElementById('river')
let AlAhly = document.getElementById('AlAhly')
let alahly = document.querySelector('.alahly')
window.onscroll = function (){
  let value = scrollY;
  stars.style.left = value + 'px';
  Africaia.style.top = value * 3 + 'px';
  mountains3.style.top = value * 2 + 'px';
  mountains.style.top = value * 1.5 + 'px';
  river.style.top = value + 'px';
  AlAhly.style.bottom = value + 'px'
  alahly.style.FontSize = value + 'px'
}