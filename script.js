const checkBtn = document.getElementById('checkBtn');
const result = document.getElementById('result');

checkBtn.addEventListener('click', () => {
  const name = document.getElementById('name').value.trim();
  const age = parseInt(document.getElementById('age').value);

  if (!name || isNaN(age)) {
    result.textContent = "Please enter a valid name and age.";
    result.className = "visible ineligible";
    return;
  }

  if (age >= 18) {
    result.textContent = `Hello ${name}, you are eligible to vote!`;
    result.className = "visible eligible";
  } else {
    result.textContent = `Hello ${name}, you are not eligible to vote.`;
    result.className = "visible ineligible";
  }
});

