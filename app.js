/*---------------------
Importing Packages
---------------------*/
const express = require('express')
const bodyParser = require('body-parser')
const https = require('https')
require('dotenv').config()

/*------------
Setting App
------------*/
const app = express()

/*--------------------------------------
Setting the default view engine to EJS
--------------------------------------*/
app.set('view engine', 'ejs')

/*--------------------------
Setting body parser module
--------------------------*/
app.use(bodyParser.urlencoded({
    extended: true
}))
app.use(express.static("public"))

/*------------------------------------
Setting WeatherDetails to a Function
------------------------------------*/
function weatherDetails(req, res, cityname) {
    const apiKey = process.env.API_KEY
    const url = "https://api.openweathermap.org/data/2.5/weather?q=" + cityname + "&appid="+apiKey+"&units=metric"
    https.get(url, function (response) {
        response.on('data', function (data) {
            const weatherData = JSON.parse(data)
            const statusCode = weatherData.cod
            if (statusCode === 200) {
                const temp = weatherData.main.temp
                const tempMin = weatherData.main.temp_min
                const tempMax = weatherData.main.temp_max
                const iconId = weatherData.weather[0].icon
                const iconUrl = "http://openweathermap.org/img/wn/" + iconId + "@2x.png"
                const cityName = weatherData.name
                const countryName = weatherData.sys.country
                const weatherCondition = weatherData.weather[0].main
                res.render('index', {
                    city: cityName,
                    country: countryName,
                    weatherCon: weatherCondition,
                    temperature: Math.round(temp),
                    minTemp: Math.round(tempMin),
                    maxTemp: Math.round(tempMax),
                    icon: iconUrl
                })
            } else {
                res.render('404')
            }
        })
    })
}

/*---------------------
Sending Get Requests
---------------------*/
app.get('/', function (req, res) {
    weatherDetails(req, res, "Dhaka")
})

/*---------------------
Sending Post Requests
---------------------*/
app.post('/', function (req, res) {
    const currentCity = req.body.cityName
    weatherDetails(req, res, currentCity)
})

app.post('/404', function (req, res) {
    res.redirect("/")
})

/*------------------
Setting the Server
------------------*/
app.listen(process.env.PORT || 3000, function () {
    console.log('Server is running successfully on port 3000');
})