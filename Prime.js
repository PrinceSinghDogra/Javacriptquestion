// let b = 8;
// var num=0;
// var value=0;
// const readline = require("readline");

// const rl = readline.createInterface({
//   input: process.stdin,
//   output: process.stdout
// });

// rl.question("Enter your name: ", function (name) {
//   // ← you can use `name` here
//   console.log(`Hello, ${name}!`);

//   // e.g. call another function
//   value = Number(name)

//   rl.close();
// });
// console.log(value);
// for (let i = 2 ; i <= b ; i++){
//     if(b%i == 0){
//         num += 1;
//         console.log(i,num)
//     }

// }
// if(num == 1){
//     console.log("The value is prime number", b)
// }
// else{
//     console.log(`The ${b} is Not prime number`)
// }

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Enter a number: ", function (input) {
  const b = Number(input);
  let num = 0;

  for (let i = 2; i <= b; i++) {
    if (b % i === 0) {
      num += 1;
      console.log(i, num);
    }
  }

  if (num === 1) {
    console.log("The value is a prime number:", b);
  } else {
    console.log(`The value ${b} is NOT a prime number`);
  }

  rl.close();
});