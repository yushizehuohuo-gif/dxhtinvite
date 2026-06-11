const unlockBtn = document.querySelector("#unlockBtn");
const modal = document.querySelector("#resultModal");
const closeTargets = document.querySelectorAll("[data-close]");

function openModal() {
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
  unlockBtn.focus();
}

unlockBtn.addEventListener("click", () => {
  unlockBtn.classList.add("is-loading");
  unlockBtn.querySelector(".btn-text").textContent = "正在校验天梯分";

  window.setTimeout(() => {
    unlockBtn.classList.remove("is-loading");
    unlockBtn.querySelector(".btn-text").textContent = "再次申请解锁";
    openModal();
  }, 1100);
});

closeTargets.forEach((target) => {
  target.addEventListener("click", closeModal);
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !modal.hidden) {
    closeModal();
  }
});
