export const useshake=()=>{
    const getshakhe=useState('mytestusestate',()=>{

        if(import.meta.client){
            // if(localStorage.getItem('shakheha')){
            //     console.log(localStorage.getItem('shakheha'));
                
            // }
            return JSON.parse(localStorage.getItem('shakheha')) || defaultshakhe

        }
        
    })
    const shakhelength=computed(()=> getshakhe.value.length)
    const setshakhe=(val)=>{
        getshakhe.value.push(val)
        
            if(import.meta.client){
                localStorage.setItem('shakheha',JSON.stringify(getshakhe.value))
            }
        // return getshakhe.value.
    }
     const changeshakhe=(index,val)=>{
        getshakhe.value[index]=val
        
            if(import.meta.client){
                localStorage.setItem('shakheha',JSON.stringify(getshakhe.value))
            }
    }
    const clearshakhe=()=>{
        if(import.meta.client){
            localStorage.setItem('shakheha',JSON.stringify([]))
        }
    }
    return {getshakhe,setshakhe,clearshakhe,shakhelength,changeshakhe}
}
