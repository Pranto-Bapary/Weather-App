const temperature = document.querySelector(".temp");
const weatherIcon = document.querySelector(".weather-icon");
let currentDate = document.querySelector(".date");

const currentDay = () => {
  var weekDay = new Array(7);
  weekDay[0] = "Sunday";
  weekDay[1] = "Monday";
  weekDay[2] = "Tuesday";
  weekDay[3] = "Wednesday";
  weekDay[4] = "Thursday";
  weekDay[5] = "Friday";
  weekDay[6] = "Saturday";

  let date = new Date();
  let day = weekDay[date.getDay()];
  return day;
};

const currentTime = () => {
  let months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "June",
    "July",
    "Aug",
    "Sept",
    "Oct",
    "Nov",
    "Dec",
  ];

  let dateCon = new Date();
  let month = months[dateCon.getMonth()];
  let date = dateCon.getDate();

  let hours = dateCon.getHours();
  let mins = dateCon.getMinutes();
  let period = "AM";

  if (hours > 11) {
    period = "PM";
    if (hours > 12) {
      hours -= 12;
    }
  }

  if (mins < 10) {
    mins = "0" + mins;
  }

  return `${month} ${date} | ${hours}:${mins} ${period}`;
};

currentDate.innerHTML = currentDay() + " | " + currentTime();
