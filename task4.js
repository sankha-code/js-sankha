function store(e){
    e.preventDefault();
let username=document.querySelector("#email").value;
let password=document.querySelector("#password").value;

let user=[];
let  payload={
    username,
    password
}
user.push(payload);
localStorage.setItem("login",JSON.stringify(user))
    
}
let btn=document.querySelector("button");
btn.addEventListener("click",store)

let data=JSON.parse(localStorage.getItem("login"))
console.log(data);
