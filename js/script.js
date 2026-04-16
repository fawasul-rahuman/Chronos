// Earth age
const EARTH_AGE_YEARS = 4540000000n;

// time constants
const MIN = 60n;
const HOUR = 60n * MIN;
const DAY = 24n * HOUR;
const WEEK = 7n * DAY;
const YEAR = 31557600n;
const MONTH = YEAR / 12n;

// base age
const baseSeconds = EARTH_AGE_YEARS * YEAR;

// elements
const ageElements = document.querySelectorAll(".age h1");

function updateEarthAge() {
  const now = BigInt(Math.floor(Date.now() / 1000));
  let total = baseSeconds + now;

  // breakdown
  const years = total / YEAR;
  total %= YEAR;

  const months = total / MONTH;
  total %= MONTH;

  const weeks = total / WEEK;
  total %= WEEK;

  const days = total / DAY;
  total %= DAY;

  const hours = total / HOUR;
  total %= HOUR;

  const minutes = total / MIN;
  total %= MIN;

  const seconds = total;

  // derived large units
  const millionYears = years / 1000000n;
  const centuries = years / 100n;

  // ✅ EXACTLY 9 values (matches HTML)
  const values = [
    millionYears,
    centuries,
    years,
    months,
    weeks,
    days,
    hours,
    minutes,
    seconds
  ];

  values.forEach((val, i) => {
    if (ageElements[i]) {
      ageElements[i].textContent = val.toString();
    }
  });
}

// update every second
setInterval(updateEarthAge, 1000);
updateEarthAge();