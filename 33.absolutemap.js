const arr = [100,-50,30,-30,20,-40]
let array1 = 0
const array2 = arr.map((arr,index)=>{
    array1 += Math.abs(arr);
    return array1
})
var total= 0
array2.forEach((arr1,index)=>{
    total = arr1
})
console.log(total)

let num = [1,2,3,4,5,6,7,8]
num = num.map((arr)=>{
    if(arr%2 == 0){
        return arr+arr
    }
    else{
        return arr
    }
})
console.log(num)