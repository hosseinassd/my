 const json1=ref(
    [
       {
         title:'farhangi',
        ar:[12,3]
       },
       {
         title:'varzesh',
        ar:[12,3]
       }
    ]
 )
    onMounted(()=>{
        console.log('kj');
        
        //   if(get){
        //     json1=get
        //   }
  
            console.log(json1.value);
        })
        if(import.meta.client){
        // localStorage.setItem('json1',JSON.stringify(json1.value))
         
            
        json1.value= JSON.parse(localStorage.getItem('json1'))
            console.log(json1.value);
            
    }
    export default json1.value