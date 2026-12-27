// exe 1
function grade(score) {
    if (score >= 90) return "A"
    else if (score >= 80) return "B"
    else if (score >= 70) return "C"
    else if (score >= 60) return "D"
    else return "F"
}
console.log(grade(95))
console.log(grade(82))
console.log(grade(71)) 
console.log(grade(65))
console.log(grade(45))

// exe 2
function dayType(day) {
  switch (day) {
    case "Friday":
    case "Saturday":
      return "weekend";
    case "Sunday":
    case "Monday":
    case "Tuesday":
    case "Wednesday":
    case "Thursday":
      return "weekday";
    default:
      return "unknown";
  }
}
console.log(dayType("Thursday"));
console.log(dayType("Friday"));
console.log(dayType("Saturday"));

// exe 3
function isEven(num) {return num % 2 === 0 ? true : false;}
console.log(isEven(5))

// exe 4
function classify(num) {return num > 0 ? "positive" : num < 0 ? "negative" : "zero";}
console.log(classify(5))
console.log(classify(-3))
console.log(classify(0))

// exe 5
function bmiCategory(bmi) {
  if (bmi < 18.5) return "תת-משקל";
  else if (bmi <= 25) return "תקין";
  else if (bmi <= 30) return "עודף משקל";
  else return "השמנה";
}
console.log(bmiCategory(17))
console.log(bmiCategory(22))
console.log(bmiCategory(27.5))
console.log(bmiCategory(33))

// exe 6
function ticketPrice(age, isStudent) {
  if (age < 12) return 20;
  if (age > 65) return 25;
  if (isStudent) return 30;
  return 45;
}
console.log(ticketPrice(8, false))
console.log(ticketPrice(70, false))
console.log(ticketPrice(25, true))
console.log(ticketPrice(30, false))

// exe 7
function httpStatusMessage(code) {
  switch (code) {
    case 200:
    case 201:
      return "Success";
    case 400:
    case 404:
      return "Client Error";
    case 500:
      return "Server Error";
    default:
      return "Unknown";
  }
}
console.log(httpStatusMessage(201))
console.log(httpStatusMessage(404))
console.log(httpStatusMessage(500))
console.log(httpStatusMessage(999))

// exe 8
function passwordStrength(password) {
  const hasDigit = /\d/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const isLong = password.length >= 8;
  if (hasUpper || hasDigit) return "strong";
  if (isLong) return "medium";
  return "weak";
}
console.log(passwordStrength("abc"))
console.log(passwordStrength("abcdefgh"))
console.log(passwordStrength("Abcdefgh1"))

// exe 9
function triageLevel({ heartRate, temp, oxygenLevel }) {
  if (heartRate > 140 || temp > 39 || oxygenLevel < 90) {
    return "קריטי";
  }
  if (heartRate > 100 || temp >= 38) {
    return "דחוף";
  }
  return "רגיל";
}
console.log(triageLevel({ heartRate: 150, temp: 37, oxygenLevel: 95 }))
console.log(triageLevel({ heartRate: 90, temp: 39.5, oxygenLevel: 96 }))
console.log(triageLevel({ heartRate: 75, temp: 36.8, oxygenLevel: 98 }))