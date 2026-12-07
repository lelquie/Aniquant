const query = `
{
    Page(page: 1, perPage: 25) {
        media(type: ANIME, sort: POPULARITY_DESC) {
            id
            title { english romaji }
            coverImage { large }
            genres
            status
        }
    }
}`;

const genreQuery = `{
    GenreCollection
}`;

document.addEventListener("DOMContentLoaded", async ()=>{
    const response = await fetch('https://graphql.anilist.co', {
        method: "POST", 
        headers: {'Content-Type': "application/json"}, 
        body: JSON.stringify({query})
    });
    if(response.status == 429){
        alert("Busy Network. Rare limited, try again later.");
        return;
    }
    const data = await response.json();
    const content = data.data.Page.media;
    console.log(content);

    const response_genres = await fetch('https://graphql.anilist.co', {
        method: "POST",
        headers: {'Content-Type': "application/json"},
        body: JSON.stringify({query: genreQuery})
    });
    const genres_data = await response_genres.json();
    const excluded = ["Hentai", "Ecchi"];
    const genres_content = genres_data.data.GenreCollection.filter(g => !excluded.includes(g));
    console.log(genres_content)

    if(response.ok){
        const animesDiv = document.querySelector(".animesDiv")
        const row_div = document.createElement("div");
        row_div.className = "row align-items-stretch";
        for(let item of content.slice(0,16)){
            const cont_button = document.createElement("button");
            cont_button.className = "btn-card bg-dark col-3 d-flex flex-column";
            const card_img = document.createElement("img");
            card_img.className = "card card-img-top";
            card_img.src = item.coverImage.large;
            card_img.onerror = () => {
                card_img.src = 'https://placehold.co/300x400?text=No+Image';
            };
            const card_div = document.createElement("div");
            card_div.className = "card-body";
            const p_title = document.createElement("p");
            p_title.className = "anime-name text-white fs-4";
            p_title.textContent = item.title.english;
            const p_desc = document.createElement("p");
            p_desc.className = "anime-desc text-white-50 fs-4"
            p_desc.textContent = item.status;
            const p_genres = document.createElement("p");
            p_genres.className = "anime-genre text-white-50 fs-4";
            p_genres.textContent = item.genres.join(", ");
            const favouriteBtn = document.createElement("button");
            favouriteBtn.className = "favBtn";
            const i = document.createElement("i");
            i.className = "fa-regular fa-star";
            favouriteBtn.appendChild(i);
            card_div.appendChild(favouriteBtn);
            card_div.appendChild(p_title);
            card_div.appendChild(p_desc);
            card_div.appendChild(p_genres);
            cont_button.appendChild(card_img);
            cont_button.appendChild(card_div);
            cont_button.addEventListener("click", () => {
              window.location.href = `certain_anime.html?id=${item.id}`;
            });
            row_div.appendChild(cont_button);
            if(animesDiv) {
                animesDiv.appendChild(row_div);
            }
            favouriteBtn.addEventListener("click", (e)=>{
                e.stopPropagation();
                i.classList.toggle("fa-solid");
                i.classList.toggle("fa-regular");
                const user = localStorage.getItem("currentUser");
                if(!user){
                    alert("Log in first");
                    return;
                }
                const favKey = `favourites_${user}`;
                let favs = JSON.parse(localStorage.getItem(favKey)) || [];

                if(favs.includes(item.id)){
                    favs = favs.filter(id => id !== item.id);
                    i.classList.remove("fa-solid");
                    i.classList.add("fa-regular");
                } else {
                    favs.push(item.id);
                    i.classList.remove("fa-regular");
                    i.classList.add("fa-solid");
                }
                localStorage.setItem(favKey, JSON.stringify(favs));
            });
        }
        const animeList = document.querySelector(".anime-list");
        for(let item of genres_content){
            const li = document.createElement("li");
            const a = document.createElement("a");
            a.href = "#";
            a.className = "listItem nav-link";
            a.textContent = item;
            li.appendChild(a);
            animeList.appendChild(li);
            a.addEventListener("click", (e) => {
                e.preventDefault();
                window.location.href = `catalogue_page.html?genre=${encodeURIComponent(item)}`;
            });
        }
        const animeNameList = document.querySelector(".animeNames-list")
        for(let item of content.slice(0,16)){
            const li = document.createElement("li");
            const a = document.createElement("a");
            a.href = "#";
            a.className = "listItem nav-link";
            a.textContent = item.title.english;
            li.appendChild(a);
            animeNameList.appendChild(li);
            a.addEventListener("click", (e) => {
            e.preventDefault();
            const name = item.title.english || item.title.romaji;
            window.location.href = `catalogue_page.html?search=${encodeURIComponent(name)}`;
        });
        }
}
});