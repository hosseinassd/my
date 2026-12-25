
export const useshaketest=()=>{
    const getshakhetest=useState('mytestusestatetest2',()=>{

        if(import.meta.client){
            // if(localStorage.getItem('shakheha')){
            //     console.log(localStorage.getItem('shakheha'));
                
            // }
            return JSON.parse(localStorage.getItem('shakhehatest')) || [{title:'شاخه تست',ar:[]}]

        }
        
    })
    const shakhelengthtest=computed(()=> getshakhetest.value.length)
    const setshakhetest=(val)=>{
        getshakhetest.value.push(val)
        
            if(import.meta.client){
                localStorage.setItem('shakhehatest',JSON.stringify(getshakhetest.value))
            }
        // return getshakhe.value.
    }
     const changeshakhetest=(index,val)=>{
        getshakhetest.value[index]=val
        
            if(import.meta.client){
                localStorage.setItem('shakhehatest',JSON.stringify(getshakhetest.value))
            }
    }
    const clearshakhetest=()=>{
        if(import.meta.client){
            localStorage.setItem('shakhehatest',JSON.stringify([]))
        }
    }
    return {getshakhetest,setshakhetest,clearshakhetest,shakhelengthtest,changeshakhetest}
}
