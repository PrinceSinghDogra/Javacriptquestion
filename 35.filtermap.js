const arr = ['none','mae','prince','ciri']
const num = arr.filter((arr)=>{
    let arr1 = arr.length >= 4
    return arr1
})
console.log(num)
const users = [
  { name: 'Alice', active: true },
  { name: 'Bob', active: false },
  { name: 'Charlie', active: true }
];
const num1 = users.filter((arr)=>{
    let arr2 = arr.active == true;
    return arr2
})

console.log(num1)

const value = ['hello', '', 'world', '', 'JS']
const num2 = value.filter((arr)=>{
   let num = arr != ''
   return num
})
console.log(num2)
const value1 = [0, 1, false, 2, '', 3, null, 'hi']
const num3 = value1.filter((arr)=>{
    let num4 = Boolean(arr)
    return num4
    
})
console.log(num3)
const value2 = [2, 3, 4, 5, 6, 7, 8, 9, 10]
const num5 = value2.filter((arr)=>{
    let counter = 0
    if(2>arr){
        return false
    }
    else if (2<= arr){
        for(let i = 2 ; i<= arr; i++){
            if (arr%i === 0){
                ++counter
            }
        }
        if(counter === 1){
            return true
        }
        
    }
})
console.log(num5)