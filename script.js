function calculateAge() {
  const birthInput = document.getElementById("birthdate").value;
  if (!birthInput) return alert("Please select your birth date.");

  const birthDate = new Date(birthInput);
  const today = new Date();

  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  let days = today.getDate() - birthDate.getDate();

  if (days < 0) {
    months--;
    days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  // Set values
  document.getElementById("years").innerText = years;
  document.getElementById("months").innerText = months;
  document.getElementById("days").innerText = days;

  // Day of week
  const weekday = birthDate.toLocaleDateString("en-US", { weekday: "long" });
  document.getElementById("birthday").innerText = `You were born on a ${weekday}`;

  // Days lived
  const daysLived = Math.floor((today - birthDate) / (1000 * 60 * 60 * 24));
  document.getElementById("daysLived").innerText = daysLived.toLocaleString();

  // Next birthday
  let nextBirthday = new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate());
  if (nextBirthday < today) {
    nextBirthday.setFullYear(today.getFullYear() + 1);
  }
  const daysUntil = Math.floor((nextBirthday - today) / (1000 * 60 * 60 * 24));
  document.getElementById("nextBirthday").innerText = `${daysUntil} days until you turn ${years + 1}`;

  // Show results
  document.getElementById("results").classList.remove("hidden");
}

function resetForm() {
  document.getElementById("birthdate").value = "";
  document.getElementById("results").classList.add("hidden");
}
