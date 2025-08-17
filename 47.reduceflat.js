const arr = [[1,2],[3,4],[5,6],[[[7,[8]],[9,10]]]]
const arr1 = arr.reduce((acc , value)=>{
    let num = value.flat(Infinity);
    acc = acc.concat(num)
    return acc
},[])
console.log(arr1)