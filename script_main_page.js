const navDiv = document.querySelector("#navDiv");
const currentUser = localStorage.getItem("currentUser");

document.querySelector("#searchBtn").addEventListener("click", ()=>{
    window.location.href = "catalogue_page.html";
});

if(!currentUser){
    navDiv.innerHTML = `<button class="btn btn-dark text-white fw-bold rounded-pill border-1 border-white px-4" id="signUp">Sign Up</button>
    <button class="btn bg-primary text-white fw-bold rounded-pill px-4" id="logIn">Log In</button>`;

    document.querySelector("#signUp").addEventListener("click", ()=>{
        window.location.href = "sign_up_page.html";
    });
    document.querySelector("#logIn").addEventListener("click", ()=>{
        window.location.href = "log_in_page.html";
    });
}
else{
    navDiv.innerHTML = `<div><i class="fa-solid fa-circle-user fs-1 text-secondary"></i></div>
    <button class="btn btn-dark text-white fw-bold rounded-pill border-1 border-white px-4" id="logOut">Log Out</button>`;
    
    const accList = document.querySelector(".accountList");
    accList.innerHTML = "";
    const li = document.createElement("li");
    li.className = "mb-1";
    const a = document.createElement("a");
    a.textContent = "Log Out"
    a.className = "listItem text-secondary nav-link";
    a.href = "#";
    li.appendChild(a);
    accList.appendChild(li);
    
    a.addEventListener("click", ()=>{
        localStorage.removeItem("currentUser");
        window.location.href = "index.html";
    });

    document.querySelector("#logOut").addEventListener("click", ()=>{
        localStorage.removeItem("currentUser");
        window.location.href = "index.html";
    });
}

const detailsBtn = document.querySelector("#detailsBtn");
detailsBtn.addEventListener("click", ()=>{
    const covering = document.querySelector(".covering");
    covering.classList.toggle('expanded');
    detailsBtn.textContent = covering.classList.contains('expanded') ? "Less Details": "More Details";
});

const libraryBtn = document.querySelector("#libraryBtn");
libraryBtn.addEventListener("click", ()=>{
    window.location.href = "catalogue_page.html";
});