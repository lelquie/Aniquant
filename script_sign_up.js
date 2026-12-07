const form = document.querySelector("#formSignUp");

form.addEventListener("submit", (e)=>{
    e.preventDefault();

    const email = document.querySelector("#email").value.trim();
    const password = document.querySelector("#password").value.trim();
    
    const errortxt = document.querySelector("#errortxtPass");
    const errortxtEm = document.querySelector("#errortxtEm");

    if(email!=""){
        const user_data = {
            email: email,
            password: password
        }
        console.log(email, password);
        const existed = localStorage.getItem(email);

        if(existed){
            const a = document.createElement("a");            
            errortxtEm.textContent = "Account already exists. ";
            a.className = "text-primary text-decoration-none fw-bold";
            a.textContent = "LOG IN";
            a.href = "log_in_page.html";
            errortxtEm.appendChild(a);
            const data = JSON.parse(existed);
            console.log(`${data.email} - exists`);
            console.log(localStorage.length)
        }
        else{
            const passwordRegex = /^\S{5,}$/;
            if(passwordRegex.test(password)){
                errortxt.textContent = "";
                errortxtEm.textContent = "";
                localStorage.setItem(email, JSON.stringify(user_data));
                localStorage.setItem("currentUser", email)
                window.location.href = "index.html";
            }
            else{
                errortxt.textContent = "Invalid Passport";
            }
        }
    }
});
const detailsBtn = document.querySelector("#detailsBtn");

detailsBtn.addEventListener("click", ()=>{
    const covering = document.querySelector(".covering");

    covering.classList.toggle('expanded');
    detailsBtn.textContent = covering.classList.contains('expanded') ? "Less Details": "More Details";
});