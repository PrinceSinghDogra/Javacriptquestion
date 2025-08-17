// Online Javascript Editor for free
// Write, Edit and Run your Javascript code using JS Online Compiler
let age = 1
const prince = (num)=>{
 if('aeiouAEIOU'.includes(num)){
     console.log("it is vowel");
 }
 else if(String(num).match(/[a-zA-Z]/)){
     console.log("it is not vowel")
 }
 else{
     console.log("It is not character ")
 }
}
prince(age)