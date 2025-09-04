//select DOM
const height = document.getElementById('height');
const weight = document.getElementById('weight');
const score = document.getElementById('score');
const result = document.querySelector('.result');
const calculateBtn = document.getElementById('btn');
const form = document.getElementById('form');

calculateBtn.addEventListener('click', () =>{
   let newHeight = parseFloat(height.value);
   let newWeight = parseFloat(weight.value);
   newHeight = newHeight / 100;
   let sqrHeight = newHeight * newHeight;
   let bmi = newWeight / sqrHeight;
   score.textContent = bmi.toFixed(2);
   result.style.display = 'block';
   if (score.textContent < 18.5) {
       score.style.backgroundColor = '#ffeaa7';
   }else if (score.textContent < 24.9) {
       score.style.backgroundColor = '#55efc7';
   }else{
       score.style.backgroundColor = '#d63031';
   }
})
form.addEventListener('submit', (e) =>{
    e.preventDefault();
})
