const arr = [{a: 1}, {b: 2}, {c: 3},{f:{d:4},g:{e:5}}];
const obj = {a:1};
console.log({...obj})
console.log(...arr);
const value = Object.assign({},...arr)

console.log(value);
const num = arr.reduce((acc,value)=>{
 acc = {...acc,...value}
 return acc
})
console.log(num)