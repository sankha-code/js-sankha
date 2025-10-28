let fname=document.querySelector("#name");
let email=document.querySelector("#email");
let password=document.querySelector("#password");
let cpassword=document.querySelector("#cpassword");

let nameError=document.querySelector("#nameError");
let emailError=document.querySelector("#emailError");
let passwordError=document.querySelector("#passwordError");
let cpasswordError=document.querySelector("#cpasswordError");

let btn=document.querySelector("#btn");

btn.addEventListener("click",(e)=>{
    e.preventDefault();
    let isValid=true;
    if(fname.value.trim().length=="" || fname.value.trim().length<=2){
        nameError.innerText="please enter the name and its consists of more than 2 character";
        isValid=false;
    }
    if(email.value.trim().length==0){
        emailError.innerText="please enter the email"
        isValid=false;
    }
    if(password.value.length==0 || password.value.length<8){
        passwordError.innerText="please enter the password with 8 character";
        isValid=false;
    }else{
        let hasLower=false;
        let hasUpper=false;
        let hasNumber=false;
        let hasSpecial=false;
        let password1=password.value;
        for(let i=0;i<password1.length;i++){
            let char=password1[i];
            if(char>='a' && char<='z'){
                hasLower=true;
            }
            else if(char>='A' && char<='Z'){
                hasUpper=true;
            }
            else if(char>='0' && char<='9'){
                hasNumber=true;
            }
            else{
                hasSpecial=true;
            }
        }
        if(!hasLower || !hasNumber || !hasUpper || !hasSpecial  ){
            passwordError.innerText="password  is weak";
            isValid=false;
        }
    if(password.value!=cpassword.value){
        cpasswordError.innerText="password mismatch"
        isValid=false;
    }
    }
    if(isValid){
        let users=JSON.parse(localStorage.getItem("register")) || [];
        
        let payload={
            name:fname.value,
            email:email.value,
            password:password.value,
            confirmPassword:cpassword.value
        }
        users.push(payload);
        localStorage.setItem("register",JSON.stringify(users))
        alert("registration is succesfully done");
        window.location.href="Login.html"
        document.querySelector("#register").reset();
    }
})
