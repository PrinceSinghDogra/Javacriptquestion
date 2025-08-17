const greet = (name = "Prince")=>{
    console.log(name)
}
greet("Rahul")
greet();
const greet1 = (...arr)=>{
console.log(arr)
}
greet1(1,2,3)