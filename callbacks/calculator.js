const calculator = (num1 , num2 , cal) => {
 return cal(num1,num2)
}

const add = (num1,num2) =>{
    return num1+num2
}
const sub = (num1, num2) =>{
    return num1 - num2
}
const multiply = (num1 , num2) =>{
    return num1 * num2
}
const divide = (num1 , num2) =>{
    return num1/num2
}

console.log(calculator(4,2,add));
console.log(calculator(4,2,sub));
console.log(calculator(4,2,multiply));
console.log(calculator(4,2,divide));