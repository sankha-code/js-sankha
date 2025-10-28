let fname=document.querySelector("#fname");
let email=document.querySelector("#email");
let password=document.querySelector("#password");
let Cpassword=document.querySelector("#CPassword");

let fnameError=document.querySelector("#fnameError");
let emailError=document.querySelector("#emailError");
let passwordError=document.querySelector("#passwordError");
let cPasswordError=document.querySelector("#cPasswordError");

let btn=document.querySelector("#btn");

btn.addEventListener("click",(e)=>{
    e.preventDefault();
    let isValid=true;
    if(fname.value.trim().length==""){
        fnameError.innerText="please enter the first name";
        isValid=false;
    }
    if(fname.value.trim().length<=2){
        fnameError.innerText="first name should be consist of more than 2 characters";
        isValid=false;
         }
    if(password.value.length<8 || password.value.length==""){
        passwordError.innerText="password must consist of 8 characters";
        isValid=false;
    }
    else{
        let hasLower=false;
        let hasUpper=false;
        let hasNumber=false;
        let hasSpecial=false;

        let password1=password.value;
        for(let i=0;i<password1.length;i++){
            let char=password1[i];
            
            if(char>='A' && char<='Z'){
                hasUpper=true;
            }
            else if(char>='a' && char<='z'){
                hasLower=true;
            }
            else if(char>='0' && char<='9'){
                hasNumber=true;
            }
            else{
                hasSpecial=true;
            }
        }
        if(!hasUpper || !hasLower || !hasNumber || !hasSpecial){
               passwordError.innerText="Password must consist of at least one uppercase ,lowercase,number and special characters ";
            isValid=false;
        }
    }
    if(password.value!=cPasswordError.value){
        cPasswordError.innerText="Password mismatched";
    }
    if(isValid){
        alert("Form validation is successfull");
    }
    document.querySelector("#signup").reset();
})