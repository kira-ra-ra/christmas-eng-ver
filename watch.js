const items = [
  // MOVIES
  {
    title: "Home Alone",
    originalTitle: "Home Alone",
    year: 1990,
    type: "movie",
    note: "A classic Christmas comedy",
  },
  {
    title: "How the Grinch Stole Christmas",
    originalTitle: "How the Grinch Stole Christmas",
    year: 2000,
    type: "movie",
    note: "A magical story about the Grinch",
  },
  {
    title: "Elf",
    originalTitle: "Elf",
    year: 2003,
    type: "movie",
    note: "A heartwarming Christmas comedy for the evening",
  },
  {
    title: "The Christmas Chronicles",
    originalTitle: "The Christmas Chronicles",
    year: 2018,
    type: "movie",
    note: "A family adventure movie",
  },
  {
    title: "The Holiday",
    originalTitle: "The Holiday",
    year: 2006,
    type: "movie",
    note: "A romantic Christmas comedy",
  },
  {
    title: "Serendipity",
    originalTitle: "Serendipity",
    year: 2001,
    type: "movie",
    note: "A romantic story about fate and love",
  },

  // ANIMATED MOVIES
  {
    title: "Klaus",
    originalTitle: "Klaus",
    year: 2019,
    type: "animated movie",
    note: "A touching Christmas animated movie",
  },
  {
    title: "The Polar Express",
    originalTitle: "The Polar Express",
    year: 2004,
    type: "animated movie",
    note: "A magical train ride to Santa Claus",
  },
  {
    title: "The Grinch",
    originalTitle: "The Grinch",
    year: 2018,
    type: "animated movie",
    note: "A fun story about the Christmas thief",
  },
  {
    title: "A Christmas Carol",
    originalTitle: "A Christmas Carol",
    year: 2009,
    type: "animated movie",
    note: "A meaningful story about the true spirit of Christmas",
  },
  {
    title: "Arthur Christmas",
    originalTitle: "Arthur Christmas",
    year: 2011,
    type: "animated movie",
    note: "The fun adventures of Santa’s son Arthur",
  },
  {
    title: "Rise of the Guardians",
    originalTitle: "Rise of the Guardians",
    year: 2012,
    type: "animated movie",
    note: "A magical adventure with legendary heroes",
  },
  {
    title: "The Nightmare Before Christmas",
    originalTitle: "The Nightmare Before Christmas",
    year: 1993,
    type: "animated movie",
    note: "An unusual story about Halloween and Christmas",
  },
  {
    title: "Mickey's Once Upon a Christmas",
    originalTitle: "Mickey's Once Upon a Christmas",
    year: 1999,
    type: "animated movie",
    note: "Three festive stories featuring Disney characters",
  },
  {
    title: "Ice Age: A Mammoth Christmas",
    originalTitle: "Ice Age: A Mammoth Christmas",
    year: 2011,
    type: "animated movie",
    note: "Fun Christmas adventures with the Ice Age characters",
  },
  {
    title: "A Charlie Brown Christmas",
    originalTitle: "A Charlie Brown Christmas",
    year: 1965,
    type: "animated movie",
    note: "A cozy story about the true meaning of Christmas",
  },
  {
    title: "That Christmas",
    originalTitle: "That Christmas",
    year: 2024,
    type: "animated movie",
    note: "Touching and funny Christmas adventures",
  },

  // MUSIC
  {
    title: "Last Christmas",
    originalTitle: "Wham!",
    year: 1984,
    type: "music",
    note: "A popular romantic Christmas song",
  },
  {
    title: "All I Want for Christmas Is You",
    originalTitle: "Mariah Carey",
    year: 1994,
    type: "music",
    note: "A cheerful song about love and Christmas",
  },
  {
    title: "Snowman",
    originalTitle: "Sia",
    year: 2017,
    type: "music",
    note: "A gentle winter love song",
  },
  {
    title: "Santa Tell Me",
    originalTitle: "Ariana Grande",
    year: 2014,
    type: "music",
    note: "A fun modern Christmas song",
  },
  {
    title: "Jingle Bell Rock",
    originalTitle: "Bobby Helms",
    year: 1957,
    type: "music",
    note: "An upbeat holiday song",
  },
  {
    title: "Rockin' Around the Christmas Tree",
    originalTitle: "Brenda Lee",
    year: 1958,
    type: "music",
    note: "Fun music for decorating the Christmas tree",
  },
  {
    title: "Mistletoe",
    originalTitle: "Justin Bieber",
    year: 2011,
    type: "music",
    note: "A romantic Christmas song",
  },
  {
    title: "Underneath the Tree",
    originalTitle: "Kelly Clarkson",
    year: 2013,
    type: "music",
    note: "An upbeat song about Christmas love",
  },
  {
    title: "Feliz Navidad",
    originalTitle: "José Feliciano",
    year: 1970,
    type: "music",
    note: "A festive song in Spanish and English",
  },
  {
    title: "It's Beginning to Look a Lot Like Christmas",
    originalTitle: "Michael Bublé",
    year: 2011,
    type: "music",
    note: "A cozy song about Christmas coming soon",
  },
];

// GET ELEMENTS
const listContainer = document.getElementById("list");
const searchInput = document.getElementById("search");

let currentType = "all";

// RENDER CARDS
function render() {
  listContainer.innerHTML = "";

  const text = searchInput.value.toLowerCase().trim();

  for (const item of items) {

    const typeOk =
      currentType === "all" || item.type === currentType;

    const textOk =
      item.title.toLowerCase().includes(text) ||
      item.originalTitle.toLowerCase().includes(text);

    if (typeOk && textOk) {

      listContainer.innerHTML += `
        <div class="card">
          <h3>${item.title}</h3>
          <small>${item.originalTitle} (${item.year})</small>
          <p><strong>${item.type}</strong></p>
          <p>${item.note}</p>
        </div>
      `;
    }
  }
}

// SEARCH
searchInput.addEventListener("input", render);

// FILTER BUTTONS
const buttons = document.querySelectorAll(".filters .btn");

for (const btn of buttons) {

  btn.addEventListener("click", () => {

    currentType = btn.getAttribute("data-type");

    for (const b of buttons) {
      b.classList.remove("active");
    }

    btn.classList.add("active");

    render();
  });
}

// INITIAL RENDER
render();