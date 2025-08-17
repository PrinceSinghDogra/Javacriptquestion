const arr = ['apple', 'banana' , 'guava' , 'grapes' , 'strawberry' ,'watermelon', 'papaya', 'mango' , 'pear' , 'pomegranate' , 'blackberry' ];
const array3 = arr.forEach((array,index)=>{
    console.log(`the value is ${array}`);
    return array
})
console.log(array3)
const array1 = [1,2,3,4,5,6,7,8,9]
const array2 = array1.map((array,index)=>{
    array = array+1
    console.log(array+"the index is "+index)
    return array
})
console.log(array2)
console.log("Try programiz.pro");