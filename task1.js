let h1=document.querySelector("h1");
let inc=document.querySelector("#inc");
let res=document.querySelector("#res");
let decr=document.querySelector("#decr");

let counter=0;
// function increment(){
//     counter++;
//     h1.innerText=counter;
// }
inc.addEventListener("click",()=>{
    counter++;
    h1.innerText=counter;
})
function decrement(){
    counter--;
    h1.innerText=counter;
}
function reset(){
    counter=0;
    h1.innerText=counter;
}
// inc.addEventListener("click",increment);
decr.addEventListener("click",decrement);
res.addEventListener("click",reset);


