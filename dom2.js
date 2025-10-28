let li=document.createElement("li");
console.log(li);
let ul=document.querySelector("ul");
console.log(ul);
ul.appendChild(li)
li.innerText="WEB"
li.style.listStyleType="none";
// li.setAttribute("class","list-item");
// console.log(li.getAttribute("class"));
// li.removeAttribute("class");
// li.className="list-item";
li.classList.add("list-item");
console.log(li.classList.contains("lisy-items"));
li.classList.remove("list-item")

