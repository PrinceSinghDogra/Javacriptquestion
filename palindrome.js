// Online Javascript Editor for free
// Write, Edit and Run your Javascript code using JS Online Compiler
function palindrome(value){
    let string = value
    console.log(string);
    let revstring = value.split('').reverse().join('')
    console.log(revstring)
    return value === string
    
}
console.log(palindrome("madam"));
console.log("Try programiz.pro");