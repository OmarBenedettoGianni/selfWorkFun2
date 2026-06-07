const inputUtente = prompt("Inserisci il numero massimo (N) per il FizzBuzz:");
const limiteN = parseInt(inputUtente, 10);
if (!Number.isNaN(limiteN) && limiteN > 0) {
  eseguiFizzBuzz(limiteN);
} else {
  console.error("Operazione interrotta: non hai inserito un numero intero valido.");
}
function eseguiFizzBuzz(N) {
  for (let i = 1; i <= N; i++) {
    if (i % 15 === 0) {
      console.log('fizzBuzz');
    } else if (i % 3 === 0) {
      console.log('Fizz');
    } else if (i % 5 === 0) {
      console.log('Buzz');
    } else {
      console.log(i);
    }
  }
}