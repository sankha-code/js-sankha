let head=document.getElementById("head")
console.log(head);
head.style.color="hotpink"
let list=document.getElementsByClassName("list-item")
console.log(list);
// list.map((x)=>{
//     x.style.color="red"
// })
// console.log(Array.isArray(list));
let list1=Array.from(list);
console.log(Array.isArray(list1));
list1.map((x)=>{
    x.style.color="orange"
})

list[0].style.color="blue"
list[1].style.color="pink"
list[3].style.color="red"
// list[4].style.color="green"
for(let i=0;i<list.length;i++){
    list[i].style.backgroundColor="yellow";
}
//tagname
let tag=document.getElementsByTagName("li");
console.log(tag);
console.log(Array.isArray(tag));
for(let i=0;i<tag.length;i++){
    tag[i].style.color="tomata"
}

let q=document.querySelector("#head")
console.log(q);
q.style.color="red"

let qs=document.querySelectorAll(".list-item")
console.log(qs);
console.log(Array.isArray(qs));
qs.forEach((x)=>{
    x.style.backgroundColor="aqua"
})

//createElement()

let li=document.createElement("li");
console.log(li);
let ul=document.querySelector("ul");
console.log(ul);
ul.append(li)
// li.textContent="hii baby"
// li.textContent=`<h1>hiii baby</h1>`
// li.innerText="PHP"
// li.innerText=`<h1>PHD</h1>`
// li.innerText="hiii"
li.innerHTML=`<h1>RUBY</h1>`
li.style.listStyleType="none"






//using javascript create one table without using html



