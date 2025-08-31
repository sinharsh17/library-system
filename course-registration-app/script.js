// Fetch courses from JSON server
async function loadCourses() {
  const response = await fetch('http://localhost:3001/courses');
  const courses = await response.json();
  displayCourses(courses);
}

function displayCourses(courses) {
  const courseList = document.getElementById('course-list');
  courseList.innerHTML = ''; // clear

  courses.forEach(course => {
    const card = document.createElement('div');
    card.className = 'course-card';
    card.innerHTML = `
      <h3>${course.title}</h3>
      <p>Duration: ${course.duration}</p>
      <button onclick="registerCourse(${course.id}, '${course.title}')">Register</button>
    `;
    courseList.appendChild(card);
  });
}

function registerCourse(id, title) {
  const myCourses = JSON.parse(localStorage.getItem('myCourses')) || [];
  myCourses.push({ id, title });
  localStorage.setItem('myCourses', JSON.stringify(myCourses));
  renderMyCourses();
}

function renderMyCourses() {
  const myCoursesList = document.getElementById('my-courses');
  const myCourses = JSON.parse(localStorage.getItem('myCourses')) || [];
  myCoursesList.innerHTML = '';

  myCourses.forEach(c => {
    const li = document.createElement('li');
    li.textContent = c.title;
    myCoursesList.appendChild(li);
  });
}

loadCourses();
renderMyCourses(); // load on page start
