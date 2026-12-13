const kaart = L.map("kaart").setView([51.21356, 4.25570], 12);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bijdragers'
}).addTo(kaart);

// mijn eigen icoon
const logo = L.icon({
  iconUrl: "images/logo-marker.png",
  iconSize: [48, 48],
  iconAnchor: [24, 24],
  popupAnchor: [0, -26]
});

L.marker([51.21356, 4.25570], { icon: logo, alt: "Rachid Ouarmina, Beveren", title: "Rachid Ouarmina" })
  .addTo(kaart)
  .bindPopup("<b>Rachid Ouarmina</b><br>Beveren, België");
