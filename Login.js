function verify(e){
    e.preventDefault();
    let username=document.querySelector("#email").value;
    let password=document.querySelector("#password").value;

    let data=JSON.parse(localStorage.getItem("register"))
    data.map((x)=>{
        if(x.email==username && x.password==password){
            window.location.href="./Home.html"
            alert("login successfully done")
        }
        else{
            document.querySelector("#error").innerText="Invalid username or password"
        }
    })
}
document.querySelector("#btn1").addEventListener("click",verify)