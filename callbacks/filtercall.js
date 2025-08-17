const calculation = (number,call) =>{
    const value = number.filter(number => number%2 == 0)
    call(value)
}
const arr = [1,2,3,4,5,6,7,8];
const message = (answer) =>{
    console.log("The answer is :",answer)
}
calculation(arr,message)