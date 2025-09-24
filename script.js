const checkboxes = document.querySelectorAll("input[type=checkbox]");
const progress = document.getElementById("progress");
const progressFill = document.getElementById("progress-fill");
const deadline = document.getElementById("deadline");

const deadlineDate = new Date("2025-09-05T23:59:59");
deadline.textContent = "Deadline: " + deadlineDate.toLocaleDateString("id-ID");

document.querySelectorAll(".acc-head").forEach((btn) => {
  btn.addEventListener("click", () => {
    const acc = btn.closest(".accordion");
    acc.classList.toggle("open");
  });
});

function updateProgress() {
  const accordions = document.querySelectorAll(".accordion.track");

  let totalTasks = 0;
  let totalDone = 0;

  accordions.forEach(acc => {
    const checkboxes = acc.querySelectorAll("input[type='checkbox']");
    const finished = Array.from(checkboxes).filter(cb => cb.checked).length;

    const doneSpan = acc.querySelector(".acc-done");
    const totalSpan = acc.querySelector(".acc-total");

    if (doneSpan) doneSpan.textContent = finished;
    if (totalSpan) totalSpan.textContent = checkboxes.length;

    totalTasks += checkboxes.length;
    totalDone += finished;
  });

  progress.textContent = `Progress: ${totalDone}/${totalTasks} tugas selesai`;

  if (progressFill && totalTasks > 0) {
    const percent = (totalDone / totalTasks) * 100;
    progressFill.style.width = percent + "%";
  }
}

checkboxes.forEach(cb => cb.addEventListener("change", updateProgress));

updateProgress();