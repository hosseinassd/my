import sql from 'mssql'
import type {config} from 'mssql'

export default defineEventHandler(()=>{
   const conconfig:config={
    server:'localhost',
    database:'test',
    user:'sa',
    password:'H.m20102010',
    options:{
        encrypt:false,
        trustServerCertificate:true
    }
    }
    const pool=new sql.ConnectionPool(conconfig)
    pool.connect().then(async function(poll){
        let res=await poll.query('SELECT * FROM dbo.Table_1')
        console.log(res.recordset);
        // return 'res'
        
    }).catch((err)=>{
        console.log('wrong');
        
    })
    // console.log(ev);
    // return 'klklj  '
    // switch (req) {
    //     case 'y':
            
    //        console.log('hello');
           
    
       
    // }
   
})