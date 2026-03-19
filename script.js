function calculate() {
  const dobValue = document.getElementById("dob").value;
  if (!dobValue) return;

  const dob = new Date(dobValue);
  const now = new Date();
  if (dob > now) return;

  let years = now.getFullYear() - dob.getFullYear();
  let months = now.getMonth() - dob.getMonth();
  let days = now.getDate() - dob.getDate();

  if (days < 0) {
    months--;
    days += new Date(now.getFullYear(), now.getMonth(), 0).getDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }

  document.getElementById("years").textContent = years;
  document.getElementById("months").textContent = months;
  document.getElementById("days").textContent = days;
  document.getElementById("result").hidden = false;
}

document.getElementById("calc").addEventListener("click", calculate);
