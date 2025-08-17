const arr = [10,20,10,20]
const average = arr.reduce((acc,value,index,array)=>{
    acc +=  value;
    
    if(index == array.length - 1){
      return acc/array.length
    }
    else{
        return acc
    }
},0)
console.log(average)