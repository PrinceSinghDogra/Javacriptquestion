function countevennum(arr){
    let b = 0;
for(let a = 0 ; a < arr.length ; a++){
    
   if(arr[a] % 2 === 0){
    b = b + 1;
   }
}
return b;
}
console.log(countevennum([1,2,3,4,10,6,7]))