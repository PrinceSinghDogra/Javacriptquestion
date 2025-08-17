const array = ['apple', 'banana' , 'guava' , 'grapes' , 'strawberry' ,'watermelon', 'papaya', 'mango' , 'pear' , 'pomegranate' , 'blackberry'];
const array1 = array.map((arr,index)=>{
    arr = arr.toUpperCase()
    return arr
});
console.log(array1)

const array2 = [5,10,15,20]
let total = 0 ;
array2.forEach((arr,index)=>{
    
  total = total + arr;

})
console.log(total)