let btn=document.querySelector('#b button')
let a=document.querySelector('#b')
console.log(btn);
btn.addEventListener('dblclick',()=>{
    a.style.backgroundColor="blue"
});

let c=document.querySelector('#c');
let btn1=document.querySelector('#btn1');
btn1.addEventListener("mouseover",()=>{
    c.style.backgroundColor="orange"
})
btn1.addEventListener("mouseout",()=>{
    c.style.backgroundColor="aqua"
})
