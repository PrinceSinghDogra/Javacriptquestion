Array = [1,2,3,4,5,6]
function reversingarray(){
console.log(Array)
let array1 = []
// let array1 =  Array.reverse()
for(let i = Array.length - 1 ; i >= 0 ; i--){
array1.push(Array[i])
}
console.log(array1);
}
reversingarray()