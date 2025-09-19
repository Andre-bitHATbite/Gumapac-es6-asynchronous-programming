
class Student {
  constructor(name, age, course) {
    this.name = name;
    this.age = age;
    this.course = course;
  }

  getDetails() {
    return `
      <h3>${this.name}</h3>
      <p><strong>Age:</strong> ${this.age}</p>
      <p><strong>Course:</strong> ${this.course}</p>
    `;
  }
}

class Course {
  constructor(title, description) {
    this.title = title;
    this.description = description;
  }

  getDetails() {
    return `
      <h3>${this.title}</h3>
      <p>${this.description}</p>
    `;
  }
}

class Instructor {
  constructor(name, subject) {
    this.name = name;
    this.subject = subject;
  }

  getDetails() {
    return `
      <h3>${this.name}</h3>
      <p><strong>Subject:</strong> ${this.subject}</p>
    `;
  }
}


async function fetchData() {
  try {
    const response = await fetch("data/students.json");
    if (!response.ok) throw new Error("Failed to fetch data");
    return await response.json();
  } catch (err) {
    console.error("Error:", err);
  }
}


fetchData().then(data => {
  if (!data) return;

  // Students
  const studentList = document.getElementById("student-list");
  const studentDetails = document.getElementById("student-details");

  data.students.forEach(s => {
    const student = new Student(s.name, s.age, s.course);
    const card = document.createElement("div");
    card.className = "student-card";
    card.textContent = student.name;

    card.addEventListener("click", () => {
      studentDetails.innerHTML = student.getDetails();
      studentDetails.classList.remove("hidden");
    });

    studentList.appendChild(card);
  });

  // Courses
  const courseList = document.getElementById("course-list");
  data.courses.forEach(c => {
    const course = new Course(c.title, c.description);
    const card = document.createElement("div");
    card.className = "course-card";
    card.innerHTML = course.getDetails();
    courseList.appendChild(card);
  });

  // Instructors
  const instructorList = document.getElementById("instructor-list");
  data.instructors.forEach(i => {
    const instructor = new Instructor(i.name, i.subject);
    const card = document.createElement("div");
    card.className = "instructor-card";
    card.innerHTML = instructor.getDetails();
    instructorList.appendChild(card);
  });
});
