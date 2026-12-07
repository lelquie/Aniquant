const query = `
query ($id: Int) {
  Media(id: $id, type: ANIME) {
    id
    title { english romaji }
    coverImage { large }
    genres
    status
    description
  }
}
`;

function getId() {
    const params = new URLSearchParams(window.location.search);
    return params.get("id");
}

document.addEventListener("DOMContentLoaded", async () => {
    const id = getId();
    if (!id) return;

    const res = await fetch("https://graphql.anilist.co", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
        query,
        variables: { id: Number(id) }
    })
    });

    const data = await res.json();
    const anime = data.data.Media;

    renderAnime(anime);
});

function renderAnime(anime) {
    const container = document.querySelector(".anime-container");

    const div_left = document.createElement("div");
    div_left.className = "m-2";

    const div_right = document.createElement("div");
    div_right.className = "m-2";

    const title = document.createElement("h1");
    title.className = "text-primary h1 fw-bold mb-4";
    title.textContent = anime.title.english || anime.title.romaji;

    const img = document.createElement("img");
    img.className = "mx-4";
    img.src = anime.coverImage.large;
    img.style.width = "500px";
    img.style.height = "700px"
    img.style.borderRadius = "20px";

    const status = document.createElement("p");
    status.className = "fs-4 text-white";
    status.textContent = `Status: ${anime.status}`;

    const genres = document.createElement("p");
    genres.className = "fs-4 text-white";
    genres.textContent = `Genres: ${anime.genres.join(", ")}`;

    const txt = document.createElement("p");
    txt.className = "fs-2 text-primary fw-bold mt-5";
    txt.textContent = "Description:";

    const desc = document.createElement("p");
    desc.className = "fs-4 text-white";
    desc.style.width = "800px";
    desc.innerHTML = anime.description;

    div_left.appendChild(img);
    div_right.appendChild(title);
    div_right.appendChild(status);
    div_right.appendChild(genres);
    div_right.appendChild(txt);
    div_right.appendChild(desc);

    container.append(div_left, div_right);
}

const currentUser = localStorage.getItem("currentUser");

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

    document.querySelector("#logOut").addEventListener("click", ()=>{
        localStorage.removeItem("currentUser");
        window.location.href = "index.html";
    });
}