let item=document.querySelectorAll(".item")
let body=document.querySelector("body")
let input=document.querySelector("input")

let str=""
for(let i=0;i<item.length;i++){
    item[i].addEventListener("click",function (){
        if(item[i].innerText=="="){
            str=eval(str)
           input.value=str
        }else if(item[i].innerText=="AC"){
            str=""
            input.value=str
        }else if(item[i].innerText=="DEL"){
           str=str.substring(0,str.length-1)
           input.value=str
        }
        else{
       str+=item[i].innerText;
       input.value=str
        }
 }
)
}




