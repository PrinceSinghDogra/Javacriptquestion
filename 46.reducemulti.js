const arr = [2,4,6,8];
const product = arr.reduce((acc,value)=>{
    acc = acc*value;
    return acc
},1)
console.log(product)
