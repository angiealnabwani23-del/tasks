let tasks=JSON.parse(localStorage.getItem("tasks")) || [];
let isDark=JSON.parse(localStorage.getItem("mode"))|| false;
let add =document.getElementById("add");
let write =document.getElementById("write")
let task=document.getElementById("tasks")
let num1=document.getElementById("num1")
let num2=document.getElementById("num2")
let num3=document.getElementById("num3")
let num4=document.getElementById("num4")
let num5=document.getElementById("num5")
let num6=document.getElementById("number")
let modes=document.getElementById("mode")
let topLeft=document.querySelector(".top-leftDiv")
let botLeft=document.querySelector(".bot-leftDiv")
let statue=document.getElementById("statueMode")
let widthColor=document.getElementById("widthColor")
let circle=document.getElementById("circle-mode")
function updateNamber(){
let all = tasks.length;
let complete= tasks.filter(t=>t.done).length;
let rest= all - complete
num1.textContent=all;
num2.textContent=rest;
num3.textContent=complete;
num4.textContent=complete;
num5.textContent=rest;
let widthC=(complete*100 / tasks.length || 0).toFixed(2) ;
num6.textContent=widthC + "%" ;
widthColor.style.backgroundColor="#36c911";
widthColor.style.width =num6.textContent ; 
}
function renderTask(){
    task.innerHTML="";
tasks.forEach( (t,index)=>{
let div=document.createElement("div")
let p=document.createElement("p")
let check=document.createElement("i")
let del=document.createElement("i")
p.textContent=t.title;
p.style.marginLeft="5px"
del.innerHTML=`<i data-lucide="trash-2"></i>`
div.classList.add("div")
del.classList.add("del")
checkMode(tasks,index)
p.classList.add("task-text")
check.addEventListener("click",function(){
    checkMode()
toggleTask(tasks,index)
})
if(t.done===true){
    check.innerHTML=`<i data-lucide="check"></i>`
    check.classList.add("icon")

}else{
check.innerHTML= "";
check.classList.remove("icon")
check.classList.add("empty")
}

del.addEventListener("click",function(){
    delet(index)
    checkMode()
})
div.appendChild(p)
div.appendChild(check)
div.appendChild(del)
task.appendChild(div)

})
lucide.createIcons();
}
function delet(index){
tasks.splice(index,1)
updateNamber()
renderTask()
saveTasks()
}
function toggleTask(tasks,index){
    tasks[index].done= !tasks[index].done
updateNamber()
renderTask()
saveTasks()
}
function saveTasks(){
    localStorage.setItem("tasks",JSON.stringify(tasks))
    localStorage.setItem("mode",JSON.stringify(isDark))

}
function checkMode(tasks,index){
    if (isDark){
        circle.style.marginLeft="17px"
statue.textContent=`Light Mode ☀️`
document.body.classList.add("light");
topLeft.classList.add("light");
botLeft.classList.add("light");
num1.classList.add("light")
num2.classList.add("light")
num3.classList.add("light")
num4.classList.add("light")
num5.classList.add("light")
write.classList.remove("dark")  
write.classList.add("light")
}else{
    circle.style.marginLeft="1px"   
    statue.textContent=`Dark Mode 🌙 `
document.body.classList.remove("light");
topLeft.classList.remove("light");
botLeft.classList.remove("light");
num1.classList.remove("light")
num2.classList.remove("light")
num3.classList.remove("light")
num4.classList.remove("light")
num5.classList.remove("light")
write.classList.remove("light")  
write.classList.add("dark")
}}
modes.addEventListener("click",function(){
    isDark= !isDark
    checkMode()
    saveTasks()
})
add.addEventListener("click",function(){
if(write.value.trim()===""){
return;
}
tasks.push({title:write.value, done:false})
renderTask()
checkMode()
updateNamber()
saveTasks()
toggleTask()
write.value=""
})

window.addEventListener("DOMContentLoaded",()=>{
renderTask()
updateNamber()
saveTasks()
})
// // let saved=localStorage.getItem("tasks")
// // if(saved){
// //     tasks=JSON.parse(saved)
// // }
// let add =document.getElementById("add");
// let write =document.getElementById("write")
// let tasks=document.getElementById("tasks")
// let num1=document.getElementById("num1")
//     let num2=document.getElementById("num2")
//     let num3=document.getElementById("num3")
//     let num4=document.getElementById("num4")
//     let num5=document.getElementById("num5")
//     let statue=document.getElementById("statueMode")
//     let color=document.getElementById("widthColor")
//     let number=document.getElementById("number")
// let task= [];
// function updateNamber(){
//     let completed=task.filter(t=>t.done).length
//     let rest=task.length-completed
//     num4.textContent=completed
//     num3.innerHTML=num4.textContent
//     num5.textContent=rest
//     num2.innerHTML=num5.textContent
//     let complete=completed*100 /task.length
// number.innerHTML=complete + "%"
// color.style.backgroundColor=" #36c911"
// color.style.width=number.innerHTML
// }
// let mode=document.getElementById("mode")
// let circleMode=document.getElementById("circle-mode")
// function switchMode(){
//     let top=document.querySelector("#top-div")
// let topLeft =document.querySelector(".top-leftDiv")
// let bot =document.querySelector(".bot-leftDiv")
// top.style.cssText=`background-color:rgb(160, 230, 253);
// color:black;`
// add.style.cssText=`background-color:rgb(160, 230, 253);
// color:black;`
// document.body.style.backgroundColor="rgb(255, 255, 255)"
// topLeft.style.cssText=`background-color:rgb(255, 255, 255);
// color:black;`
// bot.style.cssText=`
// background-color:rgb(255, 255, 255);
// color:black;`
// write.style.cssText=`
// background-color:rgb(255, 255, 255);
// color:black;`
// num1.style.cssText=`
// background-color:rgb(255, 255, 255);
// color:black;`
// num2.style.cssText=`background-color:rgb(255, 255, 255);
// color:black;`
// num3.style.cssText=`background-color:rgb(255, 255, 255);
// color:black;`
// circleMode.style.marginLeft="18px"
// }
// function restmode(){
//     let top=document.querySelector("#top-div")
// let topLeft =document.querySelector(".top-leftDiv")
// let bot =document.querySelector(".bot-leftDiv")
//     top.style.cssText=`background-color:#6d28d9;
//     color:white;`
//     add.style.cssText=`background-color:#6d28d9;
//     color:white;`
//     document.body.style.backgroundColor="#111827"
//     topLeft.style.cssText=`background-color:#1f2937;
//     color:white;`
//     bot.style.cssText=`
//     background-color:#1f2937;
//     color:white;`
//     write.style.cssText=`
//     background-color:#1f2937;
//     color:white;`
//     num1.style.cssText=`
//     background-color:#3d495a;
//     color:white;`
//     num2.style.cssText=`background-color:#3d495a;
//     color:white;`
//     num3.style.cssText=`background-color:#3d495a;
//     color:white;`
//     circleMode.style.marginLeft="2px"
// }
// let isDark=true;
// circleMode.addEventListener("click",function(){
// if (isDark){
//     statue.textContent="Light Mode 🌙";
// switchMode();
// }else{
// statue.textContent="Drak Mode 🌙";
// restmode()}
// isDark =!isDark
// })
// //localStorage.setItem("tasks",JSON.stringify(tasks))
// add.addEventListener("click",function(){
//     if(write.value.trim()===""){
//         return;
//     }
//     task.push({title:write.value,done:false})
//     let index=task.length-1
//     num1.innerHTML=task.length
//    //console.log(task[1].done)
//     let div=document.createElement("div")
//     let delet=document.createElement("input")
//     let div2=document.createElement("div")
//     let para =document.createElement("p")
//     let date=document.createElement("p")
//     div.id="div-create"
//     delet.value="🗑";
//     delet.type="submit";
//     delet.style.cssText=`
// margin-left:70%;
// position:relative;
//     `
//     div2.style.cssText=`
//     border: 1px solid white ;
//     border-radius: 50%;
//     position:relative;
//     display: flex;
//     justify-content:flex-start ;
//     padding:8px;
//     margin-right:97%;
//     margin:10px;
//     margin-left:5px;
//     font-size:12px;
//     backgroundColor:rgb(52, 248, 111);
//     `
//     div.style.cssText=`
// color:white;
// display:flex;
// align-items:center;
// width:96%;
// padding:5px;
// min-height:20px;
// margin:15px;

//     `
// para.style.cssText=`
// margin-left:40px;
// position:relative;
// `
//     date.style.cssText=`
//     font-size:13px;
//     margin-left:58%;
//     position: absolute;
//     `
// para.textContent=write.value;
//     let dateNow=new Date()
//     let month=dateNow.getMonth()+1
//     date.textContent= `${dateNow.getDate()}\-${month}\-${dateNow.getFullYear()}`     
//     div2.addEventListener("click",function(){
//         div2.style.backgroundColor="rgb(52, 248, 111)"
//          div2.style.padding="4px"
//             div2.textContent="✔";
//             para.style.textDecoration="line-through"
//         task[index].done=!task[index].done
//         updateNamber()

//         div2.addEventListener("click",function(){
//             div2.style.padding="8px"
//                div2.textContent="";
//                para.style.textDecoration="none"
//                updateNamber()
//                if(statue.innerHTML==="Light Mode 🌙"){
//                 div.style.color="black"
//                 //para.style.color="black"
//                 div2.style.border="1px solid black"
//                 //tasks.style.color="black"
//                 div2.style.backgroundColor="white"
//                 } 
//         })
//     })
//     delet.addEventListener("click",function(){
//        task.splice(index,1)
//         updateNamber()
    
//     })
//     div.appendChild(div2)
//     div.appendChild(para)
//     div.appendChild(date)
//     div.appendChild(delet)
//     tasks.appendChild(div)
// })


// let num5=document.getElementById("num5")
// let rest=document.getElementById("num2")
// let comp=document.getElementById("num3")
// ++num5.textContent;
// num5.textContent=num5.textContent
// rest.textContent=num5.textContent
// comp.textContent=num4.textContent
// div2.addEventListener("click",function(){
//     div2.addEventListener("click",function(){
//         div2.style.backgroundColor="#111827"
//         div2.textContent=" "
//         div2.style.padding="8px"
//     if(num5.textContent>0){++num5.textContent;
//         ++rest.textContent;}
//     if(num4.textContent>0){--num4.textContent;
//         --comp.textContent;
//     }})
//     div2.style.backgroundColor="rgb(52, 248, 111)"
//     div2.style.padding="3px"
//     div2.textContent="✔";
//     //زيادة واحد على الكومبليت
//     let num4=document.getElementById("num4");
//     ++num4.textContent
//     num4.textContent=num4.textContent;
//     comp.textContent=num4.textContent;
//     if(num5.textContent>0 ){--num5.textContent;--rest.textContent }

// })
// delet.addEventListener("click",function(){
//     div.style.display="none"
    
//     if(num5.textContent>0){
//         --num5.textContent;
//         --rest.textContent;
//     }
//     if(num4.textContent>0){
//         --num4.textContent;
//         --comp.textContent;
//     }
//     if(allt.textContent>0){
//         --allt.textContent
//     }
// })

// let allt=document.getElementById("num1")
// let all=+comp.textContent+ +rest.textContent;
// allt.textContent=all