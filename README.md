# Aniquant

Aniquant is an experimental anime search and catalogue website (a small "anime wikipedia"). I built it as an educational project to practice JavaScript, working with APIs and DOM manipulation.

**This is a non-commercial project.** It has no ads, no payments and no monetization of any kind.

## Features

- Browse popular, trending, top-rated and new anime
- Filter by genre, format (TV, movie) and status (ongoing, finished)
- Search by title
- Pagination
- Detail page for each anime with cover, status, genres and description
- Favourites list per user
- Sign up / log in (demo only, see the note below)

## Tech stack

- HTML, CSS, JavaScript (no frameworks)
- Bootstrap and Font Awesome for styling and icons
- [AniList GraphQL API](https://docs.anilist.co) for all anime data

## Data source and disclaimer

Anime data and cover images are provided by the [AniList API](https://docs.anilist.co). They belong to AniList and their respective rights holders.

Aniquant is an **unofficial** project and is not affiliated with or endorsed by AniList. It is used for educational, non-commercial purposes only, in line with the AniList API Terms of Use.

Adult content (Hentai, Ecchi) is filtered out of the results.

## Security note

Login and favourites are a **localStorage demo, not real authentication**. Accounts and passwords are stored unencrypted in your own browser and never leave it. Do not use a real password.

## Live demo

link: https://lelquie.github.io/Aniquant/

## Known limitations

- The AniList API is rate limited (currently around 30 requests per minute). If you click around too fast, results may fail to load for a minute.
- Favourites and accounts exist only in one browser and are lost if its data is cleared.

## License

MIT License (see `LICENSE`). This applies to the code only, not to the AniList data or images.