<template>
   <div dir="rtl">

    <div class="mahsolat_text">
        <span>محصولات</span>
    </div>
   <div class="search">
    <input type="search" placeholder="جستجو کنید...">
   </div>
    <div id="all">
            <div class="each" id="ech"  v-for="(x,i) in products">
            <div class="img" >
                <!-- <img src='../photos/${}' alt="cakekhame"> -->
            </div>
           <div class="info">
            <div class="name">{{x.name}}</div>
           
            <div class="price"> {{x.price.toLocaleString()}} تومان</div>
            <div class="f_btn">
    
            
            </div>
           
            </div>
       
           </div>
    </div>
    <div id="notfound" style="margin-right: 10px;display: none;">موردی یافت نشد</div>



   </div>
</template>
<style>
    /* .each{
        background-color: red;
    } */
</style>
<style scoped>
 /* @font-face {
            font-family: iransans;
            src: url(../fonts/IRANSansWeb\(FaNum\)_Light.ttf);
        }  
        @font-face {
            font-family: iran;
            src: url(../fonts/IRANSansWeb\(FaNum\).ttf);
        }   */
        /* *{
            font-family: iransans;
        } */
        body {
            /* background-color: #ffdcb37a; */
            margin: 0;
            /* margin-bottom: 60px; */
            /* max-width: 420px; */

        }
.f_nav{
    display: flex;
    justify-content: center;
}
        .nav{
            z-index: 4;
            border: 2px solid #0b1849;
            background-color: #ffffff;
            position: fixed;
            height: 55px;
            width: 85%;
            margin-bottom: 10px;
            bottom: 0;
            border-radius: 20px;
            display: flex;
            flex-direction: row;
         }
         .nav a{
            width: 100%;
            display: flex;
            justify-content: center;
            flex-direction: column;
            align-items: center;
            text-decoration: none;
         }
        .nav div{
            width: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            /* border-left: 1px solid #007979; */
        }
        .nav div span{
            font-size: 13px;
            color: #0b1849;

        }
        .nav div svg{
            font-size: 20px;
            color: #0b1849;
        }
/* start header */

.head{
    /* position: absolute;
    top: 0; */
    display: flex;
    justify-content: center;
    align-items: center;
    /* background-color: #0b1849; */
    background-color: #3d39fd;
    position: relative;
    padding: 10px;
    /* position: absolute;
    top: 0; */
    /* border-bottom: 10px solid #3863ff; */
    /* padding-top: 5px; */
}
.head .menue{
    position: absolute;
    right: 3%;
    /* background-color: #0b1849; */
}
.head .menue div{
    width: 17px;
    height: 2px;
    background-color: #ffffff;
    margin: 3px;
    
}
body>.menue{
    background-color: rgb(255, 255, 255);
    height: 100vh;
    width: 80%;
    position: fixed;
    top: 0;
    z-index: 1000;
    transform: translateX(-150%);
    /* display: none; */
    transition: all 0.5s;
}
body>.menue ul a{
    text-decoration: none;
    color: #000000;
}
body>.menue ul{
    padding: 2px;
}
body>.menue ul li{
    list-style-type: none;
    /* margin: 20px 0; */
    border-bottom: 1px solid rgb(230, 230, 230);
    /* background-color: #264edf; */
    padding: 10px ;

}

.close{
    position: absolute;
    left: 6px;
    top: 6px;

}
.head .icons_part{
    /* background-color: #fffddf; */
    /* text-align: left; */
    position: absolute;
    left: 5%;
    /* top: 0%; */
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: row-reverse;
}
.head .icons_part svg{
    color: #faf3e1;
    margin: 0 10px;
}
.head h1{
    font-size: 18px;
    color: #ffffff;
    /* background-color: red; */
    margin: 0;

     text-align: center;
}
.head_div{
    /* background-color: #636363; */
    padding: 0px 15px;
    display: flex;
    justify-content: center;
    flex-direction: column;
    text-align: center;

}
.head_div div {
    /* margin-top: 0; */
    color: #ffffff;
    display: flex;
    font-size:12px;
    justify-content: center;
    /* flex-direction: column; */
    /* background-color: aquamarine; */
}
/* end header */
.search{
    display: flex;
    justify-content: center;
}
.search input{
    width: 95%;
    border-radius: 20px;
    border: 1px solid #b9b9b9;
    padding:5px 15px;
}
.mahsolat_text{
    margin:10px ;
    font-size: 15px;
}
        #all{
            display: flex;

            flex-direction: row;
            flex-wrap: wrap;
            justify-content: space-evenly;
            margin-top: 50px;
        }



        .each{
        position: relative; 
        margin-bottom: 40px;
        padding: 5px;
        border-radius: 10px;
        /* background-color: #462626; */
        /* padding-bottom: 110px; */
        /* margin: 0; */
        display: flex;
        justify-content: center;
        flex-direction: column;
        /* box-shadow: 0px 0px 5px 1px #d9d7f1; */
        border: 1px solid #222;
        width:38%;
/* margin: 10px; */
/* padding-bottom: 10px; */
        }
        .each img{
            width: 100%;
            border-radius: 10px;

        }
        .img{
            /* background-color: #9b9b9b; */
            width: 100%;
            height: 160px;
            margin-bottom: 20px;
        }

        .name,.price{
            margin-bottom: 8px;
            text-align: center;
            
        }
        
         .f_btn{
            margin-top: 15px;
            margin-bottom: 5px;
            display: flex;
            justify-content: center;
            /* margin-bottom: 0; */
         }
         .btn{
            width: 90%;
            /* background-color: #e4b028; */
            border-radius: 10px;
            color: #000000;
            /* border: none; */
         }
       /* footer */
footer{
    /* background-color: #f8f8f8; */
    /* background-color: #0b1849; */
    /* background: linear-gradient(red blueviolet); */
        background: linear-gradient(to bottom , #0b1849 20%, #1a369e 100%);
color: #fffddf;
    /* height: 400px; */
    padding: 40px 20px;
    border-top:1px solid rgb(197, 197, 197) ;
    margin-top: 100px;
    padding-bottom: 200px;
}
.tazmin{
    /* background-color: #fffddf; */
    display: flex;
    align-items: center;
    flex-direction: column;
}
.f_box_tazmin{
    /* background-color: #8f8c6a; */
    margin-top: 50px;
    border-top: 1px solid gray;
padding-top: 20px;
}
.box_tazmin{
    /* background-color: rebeccapurple; */
    display: flex;
    flex-direction: row;
    justify-content: space-evenly;
    margin-top: 50px;
    /*  */
}
.box_tazmin span{
    font-size: 14px;
}
.proud span{
    font-size: 18px;
    font-weight: 900;
}
footer .tamas{
    display: flex;
    flex-direction: row;
    /* background-color: #007979; */
    align-items: center;
    justify-content: start;
}
.tamas h4{
    margin-right: 5px;
}
.ertebat{
    /* background: red; */
    border-top: 1px solid gray;
    
}
footer a{
    margin-right: 10px;
    color: rgb(255, 255, 255);
    text-decoration: none;
    
    
}
.address{
    margin-top: 50px;
    border-top: 1px solid gray;
padding-top: 50px;

}.f_quickacces{
    margin-bottom: 50px;
}
.quickacces{
    /* background-color: red; */
    position: relative;
}
.quickacces img{
    position: absolute;
    left: 0;
}
.list{
    display: none;
}
.list li{
    margin: 5px 0;
}
/* footer */
  
         
</style>
<script setup>

// localStorage.clear('finded')
// let all=document.getElementById('all')
let products=[
    {
        name:"کاور رختخواب سایز 8",
        code:100,
        price:495000,
        img:['1.jpg'],
        size:"50 سانتی متر*40سانتی متر*10سانتی متر",
        gens:'نخ'
    },
     {
        name:"ساک لباس سایز 3",
        code:101,
        price:145000,
        img:['2.jpg'],size:"50 سانتی متر*40سانتی متر*10سانتی متر",
        gens:'نخ و پلاستیک'
    },
    {
        name:"کاور رختخواب مخصوص باربند ماشین",
        code:102,
        price:495000,
        img:['3.jpg'],size:"50 سانتی متر*75سانتی متر*75سانتی متر",
        gens:'پلاستیک'
    },
     {
        name:"جاجیم جامدادی",
        code:103,
        price:29000,
        img:['4.jpg'],size:"50 سانتی متر*40سانتی متر*10سانتی متر",
        gens:'نخ و پلاستیک'
    },
    {
        name:"ست فلاکسی سه تکه",
        code:104,
        price:390000,
        img:['5.jpg'],size:"50 سانتی متر*40سانتی متر*10سانتی متر",
        gens:'پلاستیک'
    },
    {
        name:"زیرانداز جاجیم با لمینت 60گرم",
        code:105,
        price:480000,
        
        img:['1 (1).jpg','1 (2).jpg','1 (3).jpg'],
        size:"50 سانتی متر*40سانتی متر*10سانتی متر",
        
        gens:'پلاستیک'
    }
     
]
// let index_img=1
// for(let i in products){
//     all.innerHTML+=``
//             index_img++
// }

// let btn=document.querySelectorAll('.btn')

// document.querySelectorAll('.each').forEach((x,index)=> {
//     console.log(x,index);
    
//     x.addEventListener('click',function(){
//     // console.log(products[index].code);

//         go(products[index].code)
//     })

// })

// function go(code){
// let f=products.find(x=> code==x.code)
// sessionStorage.setItem('finded',JSON.stringify(f))
// console.log(f);

// window.location.href="mahsol.html"
// }
// console.log(

//     products.every(x=> x.code==100)
// );
// // products[i].img.length
// // document.addEventListener('keydown',(ev)=>{
// //     console.log(ev);

// //     if(ev.key.toLocaleLowerCase()=='f12'){
// //         ev.preventDefault()
// //     }
    
// // })

// let search=document.querySelector('.search input')
// let each=document.querySelectorAll('.each')
// search.addEventListener('input',()=>{
//     each.forEach((item,index)=>{
//     let searched=search.value+''
//     let r=searched.split(' ').every(w=>products[index].name.includes(w))
//         // console.log(r);
        
//         if(r){
//             item.style.display='block'
//             products[index].isShow=true
//         }else{
//             item.style.display='none'
//             products[index].isShow=false

//         }
//     })
    
//     let isShow=products.some((x)=> x.isShow==true)
//     // console.log(isShow);
//     let notfound=document.getElementById('notfound')
//     if(isShow){
//         notfound.style.display='none'
//     }else{
//         notfound.style.display='block'

//     }
    
// })

// </script>