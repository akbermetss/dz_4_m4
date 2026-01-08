
const xhr = new XMLHttpRequest();
xhr.open("GET", "characters.json");
xhr.send();

xhr.onload = function () {
    const princesses = JSON.parse(xhr.responseText);
    showPrincesses(princesses);
};

function showPrincesses(list) {
    const container = document.getElementById("characters");

    list.forEach(princess => {
        const card = document.createElement("div");
        card.className = "card";

    card.innerHTML = `
        <img src="${princess.person_photo}" alt="${princess.name}">
        <h3>${princess.name}</h3>
        <p>Movie: ${princess.movie}</p>
        <p>Country: ${princess.country}</p>
    `;

    container.append(card);
  });
}

const bioRequest = new XMLHttpRequest();
bioRequest.open("GET", "bio.json");
bioRequest.send();

bioRequest.onload = function () {
    const bio = JSON.parse(bioRequest.responseText);
    console.log("Bio information:", bio);
};