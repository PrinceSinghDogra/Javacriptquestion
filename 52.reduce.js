const arr = ['yes' , 'no', 'yes', 'yes', 'no', 'yes']

const value = arr.reduce((acc,value)=>{
    acc[value] = (acc[value]||0 ) +1
    return acc
},[])
console.log(value)
