const makingtea1 = (addingtealeafs1) => {
    console.log(" cooking water")
    setTimeout(()=>{addingtealeafs1(addingginger1)},5000)
    return null
}

const addingtealeafs1 = (addingginger1) =>{
    console.log( "Tea leafs are added")
    setTimeout(()=>{addingginger1(sugaradded1)},5000)
}

const addingginger1 = (sugaradded1) => {
    console.log("Ginger is added.")
    setTimeout(()=>{sugaradded1(milkadded1)},5000)
}

const sugaradded1 = (milkadded1) => {
    console.log("Sugar is added")
    setTimeout(()=>{milkadded1(cooked1)},5000)
}

const milkadded1 = (cooked1) =>{
    console.log("milk is added")
    setTimeout(()=>{cooked1()},5000)
}
const cooked1 = ()=>{
    console.log("Tea is ready.")
}

makingtea1(addingtealeafs1)

// second method
 const makingtea = (addingtealeafs) => {
     console.log("cooking water")
    setTimeout(()=>{addingtealeafs(addingmilk)},5000)
    
}
 const addingtealeafs = (addingmilk) =>{
     console.log( "Tea leafs are added")
    setTimeout(()=>{addingmilk(cookingtea)},5000)
 }
 const addingmilk = (cookingtea) =>{
    console.log("milk is added")
    setTimeout(()=>{
        cookingtea(teaready)},5000)
    
 }
 const cookingtea = (teaready)=>{
    console.log("cooking and boiling the tea")
    setTimeout(()=>{
        teaready()
    },5000)
 }
 const teaready = () =>{
    console.log("Tea is ready")
 }
makingtea(()=>{

    addingtealeafs(()=>{
      
        addingmilk(()=>{
        
            cookingtea(()=>{
            
                teaready(()=>{
            
                })
            })
        })
    })
})

