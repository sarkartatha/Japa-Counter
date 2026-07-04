let count=0;
let c=0;
const cd= document.querySelector("#count");
const ml=document.querySelector("#mala")
const ib= document.querySelector("#increase");
const db= document.querySelector("#decrease");
const rs= document.querySelector("#reset");
const m= document.querySelector("#message");
const max= 5000;
const min= -10;
function updateCounter(){
    cd.innerHTML= count;
    if(count > 0){
        cd.style.color= "green";
    } else if(count < 0){
        cd.style.color= "red";
    } else{
        cd.style.color= "black";
    }

    //
    if(count === max){
        m.innerHTML = "Max limit reached!";
    } else if(count === min){
        m.innerHTML = "Min limit reached!"; 
    } else if(count % 108 === 0 && count!=0){
        m.innerHTML = "Haribol!";
    }
     else{
        m.innerHTML="";
    }
    
    if(count%108==0 && count!=0){
        c++;
        ml.innerHTML= c;
    }
}
ib.addEventListener("click", function (){
    if(count < max){
        count++;
        updateCounter();
    }
});
db.addEventListener("click", function(){
    if(count > min){
        count--;
        updateCounter();
    }
});
rs.addEventListener("click", function(){
    if(count > min){
        count=0;
        updateCounter();
    }
});
updateCounter();