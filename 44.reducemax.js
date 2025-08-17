const num = [1,2,3,4,5,6]
const largest = num.reduce((accumulator,currentvalue)=>{
    if(accumulator<currentvalue){
        accumulator = currentvalue
    }
    return accumulator
},0)
console.log(largest)
console.log("Try programiz.pro");