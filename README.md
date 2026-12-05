# 🌤️ SkyDial — Interactive Weather Experience

SkyDial is an interactive weather web application built using HTML, CSS and JavaScript. It transforms weather forecasting into a visual experience where users can explore changing skies, temperatures and atmospheric animations throughout the day.

## ✨ Features

- **Interactive Time Slider:** Explore different hours of the day and watch the weather environment change.
- **Animated Sky:** Dynamic sun and moon movement, clouds, stars, rain, snow and lightning effects.
- **Temperature Visualization:** A smooth temperature curve representing temperature variations throughout the day.
- **Multiple Locations:** Explore weather information for 31 Indian locations.
- **Live Temperature Data:** Fetches hourly temperature data using the Open-Meteo API.
- **Responsive Design:** Optimized for mobile phones and desktop screens.
- **Glassmorphism UI:** Modern interface with translucent cards and gradient effects.

## 🛠️ Tech Stack

- HTML5
- CSS3
- JavaScript
- Canvas API
- Open-Meteo API

## 🧠 Technical Highlights

- Used Canvas API to create animated sky elements.
- Implemented `requestAnimationFrame()` for continuous animation.
- Used mathematical functions such as sine waves for temperature visualization and celestial movement.
- Applied CSS Flexbox, responsive layouts and `clamp()` for adaptive design.
- Integrated Open-Meteo API for hourly temperature data.
- Implemented graceful fallback using demo data when live data is unavailable.

## ⚠️ Data Transparency

Some weather information is simulated for demonstration purposes:
- Weather conditions are predefined for each location.
- Wind speed and humidity use demo values.
- The feels-like temperature is calculated using a simplified formula.
- The five-day outlook is generated using demo variations rather than an actual forecast.

Hourly temperature data can be retrieved from Open-Meteo when the API request succeeds.

## 💻 Built With

Developed using HTML, CSS and JavaScript in Visual Studio Code, without external frameworks or build tools.


## 📸 Screenshots

### Homepage
![SkyDial Homepage](screenshots/homepage.png)

### Interactive Weather Slider
![Interactive Slider](screenshots/interactive-slider.png)

### Mobile Responsive View
![Mobile View](screenshots/mobile-view.png)


## 👩‍💻 Developer

**Arpita Singh**

- GitHub: https://github.com/arpitasingh-hash
- LinkedIn: https://www.linkedin.com/in/arpita-s-272a18417/

---

⭐ If you find SkyDial interesting, consider giving this repository a star!
