/* faltaba encerrar entre comillas simples cada elemento del array */
let who = ['The dog', 'My grandma', 'The mailman', 'My bird'];
let action = ['ate', 'peed', 'crushed', 'broke'];
let what = ['my homework', 'my phone', 'the car'];
let when = ['before the class', 'when I was sleeping', 'while I was exercising', 'during my lunch', 'while I was praying'];
/* faltaban los "let", hay errores de cierre de parentesis, faltan cierre de corchetes */
function excusasAleatorias() {
  let whorandom = who[Math.floor(Math.random() * who.length)];
  let actionrandom = action[Math.floor(Math.random() * action.length)];
  let whatrandom = what[Math.floor(Math.random() * what.length)];
  let whenrandom = when[Math.floor(Math.random() * when.length)];

  return `${whorandom} ${actionrandom} ${whatrandom} ${whenrandom}`;
}
 /* Faltaba el "=" en window.onload y cierre de comilla en "excuse" */
window.onload = function() {
  document.getElementById("excuse").innerHTML = excusasAleatorias();
};
