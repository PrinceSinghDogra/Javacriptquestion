const arr = [1,2,3,4,5,6,7,8]

const arr1 = arr.filter((arr)=>{
    let arr2 = arr%2 == 0;
    return arr2
})
console.log(arr1)
const arr3 = arr.map((arr)=>{
    let arr4 = arr%2 == 0;
    return arr4
})
console.log(arr3)
