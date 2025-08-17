const arr1 = [1,2,3,4,5,6,7];
const num = arr1.reduce((accumulator,currentvalue)=>{
    return accumulator + currentvalue
},0);
console.log(num);