// Tamil Nadu Cities

const cities = [
  "Tamil Nadu", "Chennai", "Tambaram", "Velachery", "Sholinganallur", "Adyar",
  "Coimbatore", "Perur", "Pollachi", "Sulur", "Mettupalayam",
  "Madurai", "Thirumangalam", "Usilampatti", "Melur", "Samanur",
  "Tiruchirappalli", "Srirangam", "Thuraiyur", "Lalgudi", "Manapparai",
  "Salem", "Omalur", "Attur", "Edappadi", "Mettur",
  "Thanjavur", "Kumbakonam", "Pattukkottai", "Papanasam", "Orathanadu",
  "Tirunelveli", "Palayamkottai", "Ambasamudram", "Nanguneri", "Tenkasi",
  "Vellore", "Ambur", "Gudiyatham", "Arcot", "Tirupattur",
  "Erode", "Perundurai", "Bhavani", "Gobichettipalayam", "Modakurichi",
  "Nagapattinam", "Velankanni", "Thirukkuvalai", "Vedaranyam", "Kilvelur",
  "Krishnagiri", "Hosur", "Pochampalli", "Uthangarai", "Veppanapalli",
  "Thiruvarur", "Mannargudi", "Nannilam", "Koothanallur", "Valangaiman",
  "Pudukkottai", "Aranthangi", "Alangudi", "Avudaiyarkoil", "Ilayangudi","Kovilvenni"
  
];


// Populate datalist
function loadCitySuggestions() {
  const list = document.getElementById("cityList");
  list.innerHTML = "";
  cities.forEach(city => {
    const option = document.createElement("option");
    option.value = city;
    list.appendChild(option);
  });
}

// Background change
function changeBackground(condition) {
  const body = document.body;
  condition = condition.toLowerCase();

  if (condition.includes("sun") || condition.includes("clear")) {
    body.style.background = "var(--sunny)";
  } else if (condition.includes("rain")) {
    body.style.background = "var(--rainy)";
  } else if (condition.includes("cloud")) {
    body.style.background = "var(--cloudy)";
  } else if (condition.includes("mist") || condition.includes("fog")) {
    body.style.background = "var(--mist)";
  } else {
    body.style.background = "var(--night)";
  }
}

// Fetch Weather
async function getWeather(defaultCity = "Chennai") {
  const city = document.getElementById("cityInput").value || defaultCity;

  try {
    const res = await fetch(`/api/weather/${city}`);
    const data = await res.json();

    document.getElementById("cityName").innerText = data.city;
    document.getElementById("temperature").innerText = data.temp_C;
    document.getElementById("condition").innerText = data.weatherDesc;

    // Weather icon
    let icon = "☀️";
    const desc = data.weatherDesc.toLowerCase();
    if (desc.includes("rain")) icon = "🌧️";
    else if (desc.includes("cloud")) icon = "☁️";
    else if (desc.includes("snow")) icon = "❄️";
    else if (desc.includes("storm")) icon = "⛈️";
    else if (desc.includes("mist") || desc.includes("fog")) icon = "🌫️";
    document.getElementById("weatherIcon").innerText = icon;

    document.getElementById("humidity").innerText = data.humidity + "%";
    document.getElementById("wind").innerText = data.windSpeedKmph + " km/h";
    document.getElementById("sunrise").innerText = data.sunrise;
    document.getElementById("sunset").innerText = data.sunset;

    changeBackground(data.weatherDesc);
  } catch (err) {
    console.error(err);
    document.getElementById("cityName").innerText = "Error fetching data";
  }
}

// Init
window.onload = () => {
  loadCitySuggestions();
  getWeather();
};
