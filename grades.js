let students = [
  { name: "John", score: 85 },
  { name: "Mary", score: 72 },
  { name: "David", score: 63 },
  { name: "Sarah", score: 48 },
  { name: "Peter", score: 35 },
];

function getGrade(score) {
  if (score >= 70 && score <= 100) {
    return "A";
  } else if (score >= 60) {
    return "B";
  } else if (score >= 50) {
    return "C";
  } else if (score >= 45) {
    return "D";
  } else {
    return "F";
  }
}

// Function to display each student
function displayStudents() {
  console.log("STUDENT RESULTS");
  console.log(""); // empty line

  for (let student of students) {
    console.log(
      student.name +
        " - " +
        student.score +
        " - Grade " +
        getGrade(student.score),
    );
  }
}

// Function to calculate class average
function calculateAverage() {
  let total = 0;

  for (let student of students) {
    total += student.score;
  }

  let average = total / students.length;

  console.log("");
  console.log("Class Average: " + average.toFixed(2));
}

// Function to display student with highest score
function getHighestScorer() {
  let highest = students[0];

  for (let student of students) {
    if (student.score > highest.score) {
      highest = student;
    }
  }

  console.log(
    "Highest Scorer: " +
      highest.name +
      " - " +
      highest.score +
      " - Grade " +
      getGrade(highest.score),
  );
}

displayStudents();
calculateAverage();
getHighestScorer();
