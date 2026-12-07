const form = document.querySelector("#formSignUp");

form.addEventListener("submit", (e)=>{
    e.preventDefault();

    const email = document.querySelector("#email").value.trim();
    const password = document.querySelector("#password").value.trim();
    
    const errortxt = document.querySelector("#errortxtPass");
    const errortxtEm = document.querySelector("#errortxtEm");

    if(email!=""){
        if(!localStorage.getItem(email)){
            errortxtEm.textContent = "Email doesn't exist";
        }
        else{
            errortxtEm.textContent = "";
            if(JSON.parse(localStorage.getItem(email)).password != password){
                errortxt.textContent = "Incorrect password"            
            }
            else{
                errortxt.textContent = "";
                localStorage.setItem("currentUser", email)
                window.location.href = "index.html";
            }
        }
    }else{
        errortxtEm.innerHTML = "";
        errortxtEm.textContent = "Enter the email address"
    }
});
const detailsBtn = document.querySelector("#detailsBtn");

detailsBtn.addEventListener("click", ()=>{
    const covering = document.querySelector(".covering");

    covering.classList.toggle('expanded');
    detailsBtn.textContent = covering.classList.contains('expanded') ? "Less Details": "More Details";
});