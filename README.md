# 🌦️ Weather App

A simple and elegant **real-time Weather Application** built with **HTML, CSS, EJS, Node.js, and Express.js**.  
This app fetches live weather data from the **OpenWeatherMap API** and displays it in a clean, user-friendly UI.

---

## 🚀 Features
- 🌍 **Real-time Weather** data fetched from OpenWeatherMap API.  
- 🔍 **Search Functionality** – Search weather for any city or country.  
- 📍 Displays **Temperature, Weather Condition, Location, and Time**.  
- ❌ **404 Error Page** – Handles cases where a city or country is not found.  
- 🎨 Clean and responsive **UI design** built with HTML & CSS.  

---

## 🛠️ Tech Stack
- **Frontend:** HTML, CSS, EJS (Template Engine)  
- **Backend:** Node.js, Express.js  
- **API:** [OpenWeatherMap API](https://openweathermap.org/api)  

---

## 📸 Screenshot
![Weather App Screenshot](./public/images/screenshot.JPG)  

---

## ⚙️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/pranto-bapary/weather-app.git
   cd weather-app
   ```
2. **Install dependencies**
    ```bash
    npm install
    ```
3. **Add OpenWeatherMap API Key**
 - Create a .env file in the project root.
 - Add your API key like this:
 ```bash
 WEATHER_API_KEY=your_api_key_here
 ```
4. **Run the app**
    ```bash
    npm start
    ```
    App will be running on:
    👉 http://localhost:3000

---
## 📂 Project Structure
```
weather-app/
│-- public/          # Static files (CSS, Images, JS)
│-- views/           # EJS templates
│-- app.js           # Main server file
│-- package.json     
│-- .env     
│-- README.md
```

## 🙌 Acknowledgements

- OpenWeatherMap for providing real-time weather data.
- Node.js & Express.js community for backend support.