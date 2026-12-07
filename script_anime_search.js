const genreQuery = `{
  GenreCollection
}`;

const mediaQuery = `
query ($page: Int, $search: String, $sort: [MediaSort], $genre: String, $status: MediaStatus, $format: MediaFormat) {
  Page(page: $page, perPage: 25) {
    pageInfo {
      currentPage
      lastPage
      hasNextPage
    }
    media(
      type: ANIME
      search: $search
      sort: $sort
      genre: $genre
      status: $status
      format: $format
    ) {
      id
      title { english romaji }
      coverImage { large }
      genres
      status
    }
  }
}`;

let currentPage = 1;
let currentVariables = {
  sort: ["POPULARITY_DESC"],
  genre: undefined,
  search: undefined,
  format: undefined,
  status: undefined
};

let currentHeading = "Popular Anime";

document.querySelector(".fa-bookmark").addEventListener("click", () => {
  window.location.href = "favourites_page.html";
});

document.querySelector(".fa-magnifying-glass").addEventListener("click", () => {
  window.location.href = "catalogue_page.html";
});
const catBlocks = document.querySelectorAll(".cat-block");
if (catBlocks[0]) {
    catBlocks[0].addEventListener("click", () => {
        catBlocks.forEach(block => block.className = "cat-block container fs-5 m-2");
        catBlocks[0].className = "cat-block container text-white fw-bold fs-4 m-1";

        currentVariables = { sort: ["START_DATE_DESC"] };
        currentHeading = "New Anime";
        currentPage = 1;
        loadAnime(currentVariables, currentPage, currentHeading);
    });
}
if (catBlocks[1]) {
    catBlocks[1].addEventListener("click", () => {
        catBlocks.forEach(block => block.className = "cat-block container fs-5 m-2");
        catBlocks[1].className = "cat-block container text-white fw-bold fs-4 m-1";

        currentVariables = { sort: ["POPULARITY_DESC"] };
        currentHeading = "Popular Anime";
        currentPage = 1;
        loadAnime(currentVariables, currentPage, currentHeading);
    });
}

const subBtn = document.querySelector("#subBtn");

document.addEventListener("DOMContentLoaded", async () => {
    if(localStorage.getItem("currentUser")){
        const accList = document.querySelector(".accountList");
        accList.innerHTML = "";
        const li = document.createElement("li");
        li.className = "mb-1";
        const a = document.createElement("a");
        a.textContent = "Log Out"
        a.className = "listItem text-secondary nav-link";
        a.href = "#";
        a.id = "logOut";
        li.appendChild(a);
        accList.appendChild(li);
        
        a.addEventListener("click", ()=>{
            localStorage.removeItem("currentUser");
            window.location.href = "catalogue_page.html";
        });

        document.querySelector("#logOut").addEventListener("click", ()=>{
            localStorage.removeItem("currentUser");
            window.location.href = "catalogue_page.html";
        });

        const managingUl = document.querySelector(".managingUl");
        managingUl.innerHTML = "";
        const liS = document.createElement("li");
        const aS = document.createElement("a");
        aS.textContent = "Log Out";
        aS.className = "listItem nav-link";
        liS.appendChild(aS);
        managingUl.append(liS);
        
        aS.addEventListener("click", ()=>{
            localStorage.removeItem("currentUser");
            window.location.href = "catalogue_page.html";
        });
    }
    function getParams() {
        const params = new URLSearchParams(window.location.search);
        return {
            genre: params.get("genre"),
            search: params.get("search")
        };
    }

    const { genre, search } = getParams();
    
    const resGenres = await fetch("https://graphql.anilist.co", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: genreQuery })
    });

    if (resGenres.status === 429) return;

    const dataGenres = await resGenres.json();
    const excluded = ["Hentai", "Ecchi"];
    const genres = dataGenres.data.GenreCollection.filter(g => !excluded.includes(g));

    const animeList = document.querySelector(".anime-list");

    genres.forEach(item => {
    const li = document.createElement("li");
    const a = document.createElement("a");

    li.className = "mb-1";
    a.href = "#";
    a.className = "listItem text-secondary nav-link";
    a.textContent = item;

    a.addEventListener("click", e => {
        e.preventDefault();
        currentVariables = {
        sort: ["POPULARITY_DESC"],
        genre: item
        };
        currentHeading = item;
        currentPage = 1;
        loadAnime();
    });

    li.appendChild(a);
    animeList.appendChild(li);
    });

    document.querySelectorAll(".cat-block")[0].addEventListener("click", () => {
        currentVariables = { sort: ["START_DATE_DESC"] };
        currentHeading = "New Anime";
        currentPage = 1;
        loadAnime();
    });

    document.querySelectorAll(".cat-block")[1].addEventListener("click", () => {
        currentVariables = { sort: ["POPULARITY_DESC"] };
        currentHeading = "Popular Anime";
        currentPage = 1;
        loadAnime();
    });

    const trendingLinks = document.querySelectorAll(".trending-list .listItem");

    const trendingMap = [
    { sort: ["TRENDING_DESC"], heading: "Trending" },
    { sort: ["SCORE_DESC"], heading: "Top Rated" },
    { sort: ["START_DATE_DESC"], heading: "New Releases" },
    { format: "MOVIE", sort: ["POPULARITY_DESC"], heading: "Movies" },
    { format: "TV", sort: ["POPULARITY_DESC"], heading: "TV Series" },
    { status: "RELEASING", sort: ["POPULARITY_DESC"], heading: "Ongoing" },
    { status: "FINISHED", sort: ["POPULARITY_DESC"], heading: "Finished" }
    ];

    trendingLinks.forEach((link, i) => {
    link.addEventListener("click", e => {
        e.preventDefault();
        const m = trendingMap[i];
        currentVariables = {
        sort: m.sort,
        format: m.format,
        status: m.status
        };
        currentHeading = m.heading;
        currentPage = 1;
        loadAnime();
    });
    });

    if (genre) {
        currentVariables = {
            sort: ["POPULARITY_DESC"],
            genre: genre
        };
        currentHeading = genre;
    } 
    else if (search) {
        currentVariables = {
            search: search
        };
        currentHeading = `Results for "${search}"`;
    }

    loadAnime();
});

async function loadAnime() {
  const row = document.querySelector(".results");
  row.innerHTML = "";

  const res = await fetch("https://graphql.anilist.co", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      query: mediaQuery,
      variables: { page: currentPage, ...currentVariables }
    })
  });

  if (res.status === 429) return;

  const data = await res.json();
  const pageInfo = data.data.Page.pageInfo;

  const excluded = ["Hentai", "Ecchi"];
  const results = data.data.Page.media.filter(a =>
    !a.genres.some(g => excluded.includes(g))
  );

  document.querySelector("#restxt").textContent = currentHeading;

  results.forEach(item => {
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

    const favouriteBtn = document.createElement("button");
    favouriteBtn.className = "favBtn";
    const i = document.createElement("i");
    i.className = "fa-regular fa-star";
    favouriteBtn.appendChild(i)
    
    body.append(title, status, genres, favouriteBtn);
    card.append(img, body);
    card.addEventListener("click", () => {
        window.location.href = `certain_anime.html?id=${item.id}`;
    });
    
    row.append(card);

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
  });

  renderPagination(pageInfo);
}

function renderPagination(pageInfo) {
    let div = document.querySelector(".pagination-controls");

    if (!div) {
    div = document.createElement("div");
    div.className = "pagination-controls d-flex justify-content-center align-items-center gap-3 mt-4";
    document.querySelector(".result-section .container").appendChild(div);
    }

    div.innerHTML = "";

    const baseStyle = `
    width: 120px;
    height: 45px;
    border: 2px solid white;
    background: transparent;
    color: white;
    border-radius: 8px;
    `;

    const prev = document.createElement("button");
    prev.textContent = "Previous";
    prev.style = baseStyle;
    prev.disabled = pageInfo.currentPage === 1;

    const next = document.createElement("button");
    next.textContent = "Next";
    next.style = baseStyle;
    next.disabled = !pageInfo.hasNextPage;

    const label = document.createElement("span");
    label.className = "text-white";
    label.textContent = `Page ${pageInfo.currentPage} of ${pageInfo.lastPage}`;

    prev.addEventListener("click", () => {
    currentPage--;
    loadAnime();
    });

    next.addEventListener("click", () => {
    currentPage++;
    loadAnime();
    });

    div.append(prev, label, next);
}

subBtn.addEventListener("click", () => {
  const input = document.querySelector("#search").value.trim();
  if (!input) return;

  currentVariables = { search: input };
  currentHeading = `Results for "${input}"`;
  currentPage = 1;

  loadAnime();
});