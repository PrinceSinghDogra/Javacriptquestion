const arr = [ { name: 'Shirt', price: 500 },
  { name: 'Jeans', price: 1200 },
  { name: 'Shoes', price: 1500 }]
  const num = arr.reduce((acc,value)=>{
      acc = acc + value.price
      return acc
  },0)
  console.log(num)