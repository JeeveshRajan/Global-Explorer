let countries = [];
let filterCountries = [];
let currentpage = 1;
const perpage = 10;

async function fetchData() {
  try {
    let res = await fetch("https://restcountries.com/v3.1/region/europe");
    countries = await res.json();
    filterCountries = [...countries];
    render();
  } catch (err) {
    console.log("Error while fetching Data");
  }
}

function render() {
  let container = document.getElementById("countries");
  container.innerHTML = "";

  let start = (currentpage - 1) * perpage;
  let end = start + perpage;

  let pagination = filterCountries.slice(start, end);

  pagination.map((country) => {
    let card = document.createElement("div");
    card.className = "card";
    card.innerHTML = "";
    card.innerHTML = `
         <img src="${country.flags.png}" alt="${country.name.common}">
        <h3>${country.name.common}</h3>
        <p>Population: ${country.population.toLocaleString()}</p>
        <p>Capital: ${country.capital ? country.capital[0] : "N/A"}</p>
        `;

    container.appendChild(card);
  });

  updatedSummary();
  updatedPagination();
}

function updatedSummary() {
  let totalCountries = filterCountries.length;
  let totalPopulation = filterCountries.reduce(
    (sum, c) => sum + c.population,
    0
  );

  document.getElementById("summary").innerHTML = `
    
        <p> Total Countries : ${totalCountries} </p>
        <p> Total Population : ${totalPopulation.toLocaleString()} </p>
    `;
}

function updatedPagination() {
  document.getElementById("prev").disabled = currentpage === 1;
  document.getElementById("next").disabled =
    currentpage * perpage >= filterCountries.length;
}

document.getElementById("sort").addEventListener("change", (e) => {
  let value = e.target.value;
  if (value === "name-asc") {
    filterCountries.sort((a, b) => a.name.common.localeCompare(b.name.common));
  } else if (value === "name-desc") {
    filterCountries.sort((a, b) => b.name.common.localeCompare(a.name.common));
  } else if (value === "pop-asc") {
    filterCountries.sort((a, b) => a.population - b.population);
  } else if (value === "pop-desc") {
    filterCountries.sort((a, b) => b.population - a.population);
  }
  currentpage = 1;
  render();
});

document.getElementById("search").addEventListener("input", (e) => {
  let enterText = e.target.value.toLowerCase();
  filterCountries = countries.filter((c) =>
    c.name.common.toLowerCase().includes(enterText)
  );
  currentpage = 1;
  render();
});

document.getElementById("prev").addEventListener("click", () => {
  if (currentpage > 1) {
    currentpage--;
    render();
  }
});
document.getElementById("next").addEventListener("click", () => {
  if (currentpage * perpage < filterCountries.length) {
    currentpage++;
    render();
  }
});

fetchData();
