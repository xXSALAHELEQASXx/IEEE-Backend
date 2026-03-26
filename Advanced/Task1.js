//Student Manager
let roster = [];

function enrollStudent(fullName, studentAge, scoreList) {
  roster.push({ fullName, studentAge, scoreList });
}

function dropStudent(fullName) {
  roster = roster.filter(entry => entry.fullName !== fullName);
}

function displayRoster() {
  console.log(roster);
}

function calcAverage(scoreList) {
  let total = scoreList.reduce((acc, score) => acc + score, 0);
  return total / scoreList.length;
}

function evaluateStatus(entry) {
  let avg = calcAverage(entry.scoreList);
  return avg >= 50 ? "Pass" : "Fail";
}

enrollStudent("Ali", 20, [60, 70, 80]);
enrollStudent("Sara", 21, [40, 50, 60]);
displayRoster();
console.log("Status Ali:", evaluateStatus(roster[0]));
console.log("Status Sara:", evaluateStatus(roster[1]));
