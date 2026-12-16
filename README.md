<div align="center">

<img src="app/icon.svg" alt="My Shelf logo: an open book with a pink lily" width="120">

# My Shelf

**A personal reading journal in flamingo pink.**
Track what you have read and want to read, rate books with hearts instead of stars, keep one quote from every book, and collect poetry you love.

[Live demo](https://YOUR-USERNAME.github.io/YOUR-REPO/) · [User guide](docs/USER-GUIDE.md) · [Deploy guide](docs/DEPLOY.md)

![HTML5](https://img.shields.io/badge/HTML5-F4698F?style=flat-square) ![CSS3](https://img.shields.io/badge/CSS3-FC8EAC?style=flat-square) ![JavaScript](https://img.shields.io/badge/JavaScript-4A1D33?style=flat-square) ![No dependencies](https://img.shields.io/badge/dependencies-none-F4698F?style=flat-square) ![License MIT](https://img.shields.io/badge/license-MIT-FC8EAC?style=flat-square)

</div>

---

## Screenshots

[`<p align="center">
  <img src="docs/screenshots/home.png" alt="Books tab with a list of books, hearts and quotes" width="320">
 <img src="docs/screenshots/add-book.png" alt="Add a book window" width="320">
</p>
<p align="center">
  <img src="docs/screenshots/group-by-writer.png" alt="Books grouped by writer" width="320">
  <img src="docs/screenshots/poetry.png" alt="Poetry and quotes tab" width="320">
</p>
<p align="center">
  <img src="docs/screenshots/dark-mode.png" alt="Dark mode" width="320">
  <img src="docs/screenshots/mobile.png" alt="My Shelf on a phone" width="160">`]
</p>



## Table of contents

- [Features](#features)
- [Getting started](#getting-started)
- [How to use](#how-to-use)
- [Your data and privacy](#your-data-and-privacy)
- [Backup file format](#backup-file-format)
- [Project structure](#project-structure)
- [Customising](#customising)
- [Browser support](#browser-support)
- [Troubleshooting](#troubleshooting)
- [Roadmap](#roadmap)
- [License](#license)

## Features

**Books**
- Two shelves: **Read** and **Want to read**.
- Record how you consumed each book: **Audiobook**, **PDF**, **Physical**, or any mix.
- Save the **writer's name** for every book. Names you have used before are suggested as you type, so one writer is never split into two spellings.
- **Group by writer** to see all books by the same writer together.
- Rate with **hearts (1 to 5)** instead of stars.
- Keep **one quote** from each book.
- Search by title, writer or quote. Filter by shelf or format. Sort by newest or most loved.

**Poetry and quotes**
- A separate section for poems and quotes.
- The **writer's name** sits at the end of each piece in small type.
- Line breaks in poems are kept exactly as you typed them.
- Search by text, title or writer, and filter by poems or quotes.

**Everything else**
- Flamingo pink design with an automatic **dark mode** and a manual switch.
- **Back up and restore** your data as a file.
- Works on phones, tablets and computers.
- No account, no server, no tracking, no cost.

## Getting started

My Shelf is plain HTML, CSS and JavaScript. There is nothing to install or build.

### Option 1: Use it on your computer
1. Download or clone this repository.
2. Open `index.html` in your browser.

### Option 2: Host it free on GitHub Pages
1. Push the project to a public GitHub repository.
2. Go to **Settings > Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
3. Your app will be live at `https://YOUR-USERNAME.github.io/YOUR-REPO/` after a minute.

Full steps are in [docs/DEPLOY.md](docs/DEPLOY.md).

## How to use

| I want to... | Do this |
|---|---|
| Add a book | Books tab, then **Add book** |
| Mark a book as read or to-read | Choose the **Shelf** in the form |
| Record audiobook, PDF or physical | Tick the **Format** boxes |
| Give a rating | Tap hearts. Tap the same heart again to clear |
| Keep a quote | Type it in **One quote I keep** |
| See a writer's books together | Pick **Group by writer** in the arrange menu |
| Find a book | Use the search box or the filters |
| Edit or delete | Use the buttons on a book. Delete needs a second tap to confirm |
| Save a poem or quote | **Poetry & quotes** tab, then **Add poem or quote** |
| Back up | **Back up my data** at the bottom of the page |
| Restore | **Restore from backup**, then pick your backup file |

More detail is in the [user guide](docs/USER-GUIDE.md).

## Your data and privacy

- Everything is saved in your own browser using `localStorage` under the key `myshelf.v1`.
- Nothing is sent anywhere. There are no analytics, cookies, accounts or outside services, and no fonts or scripts are loaded from other sites.
- Data is **per browser and per device**. It will not appear on another phone or computer unless you back up and restore it.
- Clearing your browser data erases your shelf. **Back up regularly.**
- Do not commit your personal backup file to a public repository.

## Backup file format

A backup is a readable JSON file named `my-shelf-backup.json`. Restoring **adds** missing items and never deletes or overwrites yours. Items are matched by `id`, so restoring the same file twice adds nothing.

```json
{
  "app": "My Shelf",
  "version": 1,
  "books": [
    {
      "id": "s1",
      "title": "Emma",
      "author": "Jane Austen",
      "status": "read",
      "formats": ["Physical"],
      "love": 5,
      "quote": "There is no charm equal to tenderness of heart.",
      "added": 1700000000000
    }
  ],
  "poems": [
    {
      "id": "p1",
      "kind": "poem",
      "title": "Stray Birds",
      "text": "Let life be beautiful like summer flowers\nand death like autumn leaves.",
      "writer": "Rabindranath Tagore",
      "added": 1700000300000
    }
  ]
}
```

| Field | Values |
|---|---|
| `status` | `read` or `want` |
| `formats` | any of `Audiobook`, `PDF`, `Physical` |
| `love` | whole number from 0 to 5 |
| `kind` | `poem` or `quote` |

An example file is in [`data/sample-backup.json`](data/sample-backup.json).

## Project structure

```
my-shelf/
├── index.html            Page structure and windows
├── app/
│   ├── app.js            Screens, search, forms and buttons
│   ├── style.css         Flamingo pink design, light and dark
│   └── icon.svg          Logo: open book with a pink lily
├── lib/
│   ├── util.js           Small helpers (safe text, ids, hearts)
│   └── store.js          Saving, loading, backup and restore
├── docs/
│   ├── USER-GUIDE.md     How to use the app
│   ├── DEPLOY.md         Free hosting on GitHub Pages
│   └── screenshots/      Put your screenshots here
├── data/
│   ├── sample-backup.json
│   └── README.md
├── LICENSE
└── README.md
```

Scripts load in this order: `lib/util.js`, `lib/store.js`, `app/app.js`.

## Customising

Colours are set at the top of [`app/style.css`](app/style.css) as variables. Change them to restyle the whole app.

| Variable | Used for | Default |
|---|---|---|
| `--pink` | Buttons, hearts, accents | `#F4698F` |
| `--flam` | Tabs, borders, highlights | `#FC8EAC` |
| `--pale` | Chips and soft fills | `#FFD9E3` |
| `--bg` | Page background | `#FFF1F4` |
| `--ink` | Text | `#4A1D33` |

Dark mode values are defined in the same file. To change the name, edit the `<title>` and the `<h1>` in `index.html`.

## Browser support

Current versions of Chrome, Edge, Firefox and Safari, on desktop and mobile. The app uses the standard `<dialog>` element and `localStorage`.

## Troubleshooting

**My books disappeared.** Data is stored per browser. Check you are using the same browser and the same address (an `http://localhost` copy and a GitHub Pages copy do not share data). Restore from a backup if you have one. Private or incognito windows forget data when closed.

**Pages shows a 404.** Make sure the file is named `index.html`, it is at the top level of the repository, and Pages is set to `main` and `/ (root)`. It can take a few minutes after the first deploy.

**Screenshots do not show in this README.** The file names in `docs/screenshots/` must match exactly, including lower case.

**Restore says "not a My Shelf backup".** Use a file made by **Back up my data**, and do not edit it so that the JSON becomes invalid.

## Roadmap

Ideas for the future, none of them required:

- [ ] Edit and share quotes as images
- [ ] Reading dates and yearly reading count
- [ ] Optional tags such as genre or language
- [ ] Import from a spreadsheet (CSV)

## License

Released under the [MIT License](LICENSE).

<div align="center">Made with love for books and poetry.</div>
