const toast = document.querySelector("#toast");
document.querySelector(".loader-list").addEventListener("click", async event => {
  const button = event.target.closest(".copy");
  if (!button) return;
  try {
    await navigator.clipboard.writeText(button.dataset.code);
    toast.textContent = "CSS copied to clipboard";
  } catch {
    const area = document.createElement("textarea");
    area.value = button.dataset.code;
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    area.remove();
    toast.textContent = "CSS copied to clipboard";
  }
  toast.classList.add("show");
  clearTimeout(window.copyToast);
  window.copyToast = setTimeout(() => toast.classList.remove("show"), 1500);
});
