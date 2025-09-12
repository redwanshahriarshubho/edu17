function showSection(sectionId) {
  // Hide all sections
  document.querySelectorAll('section').forEach(sec => {
    sec.classList.add('hidden');
  });

  // Show selected section
  document.getElementById(sectionId).classList.remove('hidden');

  // Update page title
  const titles = {
    dashboard: 'Dashboard',
    classroom: 'Classrooms',
    attendance: 'Attendance',
    courses: 'Courses',
    students: 'Students',
    teachers: 'Teachers'
  };
  document.getElementById('page-title').textContent = titles[sectionId];

  // Reset active nav
  document.querySelectorAll('nav button').forEach(btn => {
    btn.classList.remove('bg-indigo-700', 'text-white');
    btn.classList.add('hover:bg-indigo-700', 'text-white');
  });

  // Highlight active button
  event.target.classList.add('bg-indigo-700', 'text-white');
}

// On load, show dashboard by default
document.addEventListener('DOMContentLoaded', () => {
  showSection('dashboard');
});