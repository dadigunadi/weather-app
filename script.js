const apiKey = "16a0ab306d4ea81306d5e00515449dd3";

document.getElementById("searchBtn").addEventListener("click", () => {
  const city = document.getElementById("cityInput").value;
  if (!city) return;

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`)
    .then(response => response.json())
    .then(data => {
      const name = data.name;
      const temp = data.main.temp;
      const weather = data.weather[0].description;

      const icon = data.weather[0].icon;

document.getElementById("result").innerHTML = `
  <b>${name}</b><br>
  <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="weather icon">
  <div style="font-size: 18px; margin-top: 10px;">
    ${weather} <br>
    <strong>${temp}°C</strong>
  </div>
`;
    })
    .catch(() => {
      document.getElementById("result").innerHTML = "Kota tidak ditemukan!";
    });
});