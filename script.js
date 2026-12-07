// Show or hide the menu on small screens.
var menuButton = document.getElementById('menuButton');
var mainNav = document.getElementById('mainNav');
if (menuButton) {
  menuButton.onclick = function () {
    mainNav.classList.toggle('open');
  };
}

// Show a random safety tip on the home page.
var tipButton = document.getElementById('tipButton');
if (tipButton) {
  var tips = [
    'Use a different password for each account.',
    'Check the web address before you sign in.',
    'Ask someone you trust if a message feels suspicious.'
  ];
  tipButton.onclick = function () {
    var number = Math.floor(Math.random() * tips.length);
    document.getElementById('tipText').textContent = tips[number];
  };
}

// Search the cyber threats table.
var threatSearch = document.getElementById('threatSearch');
if (threatSearch) {
  threatSearch.oninput = function () {
    var rows = document.querySelectorAll('#threatTable tbody tr');
    var search = threatSearch.value.toLowerCase();
    var count = 0;
    for (var i = 0; i < rows.length; i++) {
      rows[i].hidden = rows[i].textContent.toLowerCase().indexOf(search) === -1;
      if (!rows[i].hidden) count++;
    }
    document.getElementById('searchMessage').textContent = count + ' threats found.';
  };
}

// Count the checked safe browsing habits.
var habits = document.querySelectorAll('.habit-check');
if (habits.length > 0) {
  function updateHabits() {
    var count = 0;
    for (var i = 0; i < habits.length; i++) {
      if (habits[i].checked) count++;
    }
    document.getElementById('progressText').textContent = count + ' of ' + habits.length + ' habits checked';
    document.getElementById('progressBar').style.width = (count / habits.length * 100) + '%';
  }
  for (var i = 0; i < habits.length; i++) {
    habits[i].onchange = updateHabits;
  }
  updateHabits();
  document.getElementById('resetHabits').onclick = function () {
    for (var i = 0; i < habits.length; i++) habits[i].checked = false;
    updateHabits();
  };
}

// Give a simple password strength estimate. Use a made-up example only.
var passwordInput = document.getElementById('passwordInput');
if (passwordInput) {
  passwordInput.oninput = function () {
    var length = passwordInput.value.length;
    var message = 'Needs more characters';
    var width = '25%';
    if (length >= 8) { message = 'Getting stronger'; width = '60%'; }
    if (length >= 12) { message = 'Strong example'; width = '100%'; }
    document.getElementById('strengthText').textContent = 'Strength: ' + message;
    document.getElementById('strengthBar').style.width = width;
  };
  document.getElementById('showPassword').onclick = function () {
    if (passwordInput.type === 'password') passwordInput.type = 'text';
    else passwordInput.type = 'password';
  };
}

// Check answers and show the quiz score.
var quizForm = document.getElementById('quizForm');
if (quizForm) {
  quizForm.onsubmit = function (event) {
    event.preventDefault();
    if (!quizForm.checkValidity()) {
      quizForm.reportValidity();
      return;
    }
    var score = 0;
    if (quizForm.q1.value === 'b') score++;
    if (quizForm.q2.value === 'b') score++;
    if (quizForm.q3.value === 'a') score++;
    document.getElementById('quizResult').textContent = 'You got ' + score + ' out of 3 correct!';
  };
  quizForm.onreset = function () {
    document.getElementById('quizResult').textContent = '';
  };
}
