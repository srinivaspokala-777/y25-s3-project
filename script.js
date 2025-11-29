function login(role) {
  localStorage.setItem('role', role);
  if (role === 'admin') location.href = 'admin.html';
  if (role === 'student') location.href = 'student.html';
  if (role === 'employer') location.href = 'employer.html';
  if (role === 'officer') location.href = 'officer.html';
}