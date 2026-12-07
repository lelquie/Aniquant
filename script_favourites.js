const query = `
query ($ids: [Int]) {
  Page(page: 1, perPage: 50) {
    media(id_in: $ids, type: ANIME) {
      id
      title { english romaji }
      coverImage { large }
      genres
      status
    }
  }
}
`;

document.querySelector(".fa-magnifying-glass").addEventListener("click", ()=>{
    window.location.href = "catalogue_page.html";
});
document.querySelector("#new").addEventListener("click", ()=>{
    window.location.href = "catalogue_page.html"
});
document.querySelector("#popular").addEventListener("click", ()=>{
    window.location.href = "catalogue_page.html"
});

if(localStorage.getItem("currentUser")){
    const managingUl = document.querySelector(".managingUl");
    managingUl.innerHTML = "";

    const li = document.createElement("li");
    const a = document.createElement("a");

    a.textContent = "Log Out";
    a.className = "listItem nav-link";
    a.href = "#";

    li.appendChild(a);
    managingUl.append(li);

    a.addEventListener("click", ()=>{
        localStorage.removeItem("currentUser");
        window.location.href = "catalogue_page.html";
    });
}

document.addEventListener("DOMContentLoaded", async () => {
    const user = localStorage.getItem("currentUser");

    const container = document.createElement("div");
    container.className = "container mt-5 pt-5";

    const row = document.createElement("div");
    row.className = "row";

    container.appendChild(row);
    document.body.insertBefore(container, document.querySelector("footer"));

    if(!user){
        const msg = document.createElement("p");
        msg.className = "text-white fs-3 text-center mt-5";
        msg.textContent = "Log in to see favourites";
        container.appendChild(msg);
        return;
    }

    const favKey = `favourites_${user}`;
    const favs = JSON.parse(localStorage.getItem(favKey)) || [];

    if(favs.length === 0){
        const msg = document.createElement("p");
        msg.className = "text-white fs-3 text-center mt-5";
        msg.textContent = "No favourites yet";
        container.appendChild(msg);
        return;
    }

    const res = await fetch("https://graphql.anilist.co", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            query,
            variables: { ids: favs }
        })
    });

    const data = await res.json();
    const list = data.data.Page.media;

    list.forEach(item => {
        const card = document.createElement("button");
        card.className = "btn-card bg-dark col-3 d-flex flex-column";

        const img = document.createElement("img");
        img.className = "card-img-top";
        img.src = item.coverImage.large;

        const body = document.createElement("div");
        body.className = "card-body";

        const title = document.createElement("p");
        title.className = "text-white fs-4 m-1";
        title.textContent = item.title.english || item.title.romaji;

        const status = document.createElement("p");
        status.className = "text-white-50 fs-5 m-1";
        status.textContent = item.status;

        const genres = document.createElement("p");
        genres.className = "text-white-50 fs-5 m-1";
        genres.textContent = item.genres.join(", ");

        const favBtn = document.createElement("button");
        favBtn.className = "favBtn";

        const i = document.createElement("i");
        i.className = "fa-solid fa-star";

        favBtn.appendChild(i);

        favBtn.addEventListener("click", (e)=>{
            e.stopPropagation();

            let updated = favs.filter(id => id !== item.id);
            localStorage.setItem(favKey, JSON.stringify(updated));

            card.remove();
        });

        body.append(title, status, genres, favBtn);
        card.append(img, body);

        const animeId = item.id;
        card.addEventListener("click", ()=>{
            window.location.href = `certain_anime.html?id=${animeId}`;
        });

        row.appendChild(card);
    });
});