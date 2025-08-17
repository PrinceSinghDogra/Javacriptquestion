arr = [3,0,5,1,4,2,2,5];
revarr =[]
console.log(arr)
let a = 0;
let c = 0;
let index = 0;
arr = arr.sort((a,b)=>a-b);
console.log(arr)
for(let i = 0 ; i < arr.length ; i++){
  for(let j = i+1 ; j < arr.length; j++){
      if(arr[i]=== arr[j]){
          
        arr.splice(arr[j],1);
      }
  }
}
  console.log(arr)