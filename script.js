
const pages = document.querySelectorAll(".page");

let currentPage = 0;

function goToPage(index) {
    if (index < 0 || index >= pages.length) return;

    pages.forEach(page => {
        page.classList.remove("active");
    });

    pages[index].classList.add("active");

    currentPage = index;

    document.getElementById("pageNumber").textContent =
        `0${currentPage + 1} / 0${pages.length}`;

    document.getElementById("prevBtn").disabled =
        currentPage === 0;

    document.getElementById("nextBtn").disabled =
        currentPage === pages.length - 1;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function changePage(direction) {
    goToPage(currentPage + direction);
}

// SONG DATA

const songs = [
    ["Adiye", "Kadal", "2013"],
    ["Ennodu Nee Irundhaal", "I", "2015"],
    ["Yennai Maatrum Kadhale", "Naanum Rowdy Dhaan", "2015"],
    ["Thalli Pogathey", "Achcham Yenbadhu Madamaiyada", "2016"],
    ["High On Love", "Pyaar Prema Kaadhal", "2018"],
    ["Inkem Inkem Inkem Kaavaale", "Geetha Govindam", "2018"],
    ["Vachindamma", "Geetha Govindam", "2018"],
    ["Maate Vinadhuga", "Taxiwaala", "2018"],
    ["Maruvaarthai", "Enai Noki Paayum Thota", "2019"],
    ["Yaen Ennai Pirindhaai", "Adithya Varma", "2019"],
    ["Kadhaippoma", "Oh My Kadavule", "2020"],
    ["Samajavaragamana", "Ala Vaikunthapurramuloo", "2020"],
    ["Srivalli", "Pushpa: The Rise", "2021"],
    ["Kalaavathi", "Sarkaru Vaari Paata", "2022"],
    ["Kumkumala", "Brahmastra", "2022"],
    ["Rushivanamlona", "Shaakuntalam", "2023"]
];

const songGrid = document.getElementById("songGrid");

function displaySongs(songList) {
    songGrid.innerHTML = "";

    songList.forEach((song, index) => {
        const card = document.createElement("article");
        card.className = "song-card";

        const art = document.createElement("div");
        art.className = "song-art";
        art.textContent = "♫";

        const title = document.createElement("h3");
        title.textContent = song[0];

        const movie = document.createElement("p");
        movie.textContent = song[1];

        const year = document.createElement("p");
        year.className = "year";
        year.textContent = "Release: " + song[2];

        card.append(art, title, movie, year);
        songGrid.appendChild(card);
    });
}

displaySongs(songs);

// SEARCH SONGS

document.getElementById("searchBox")
.addEventListener("input", function () {

    const searchValue = this.value.toLowerCase();

    const filteredSongs = songs.filter(song =>
        song.join(" ").toLowerCase().includes(searchValue)
    );

    displaySongs(filteredSongs);
});

// FEEDBACK FORM

document.getElementById("feedbackForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("fanName").value;
    const message = document.getElementById("formMessage");

    message.textContent =
        "Thank you " + name +
        "! Your feedback has been submitted successfully.";

    this.reset();
});

// INITIAL PAGE

goToPage(0);
