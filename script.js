const copyBtn = document.getElementById("copy-phone-btn");
const statusEl = document.getElementById("phone-status");
const phoneDisplay = "867-332-0784";

if (copyBtn && statusEl) {
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(phoneDisplay);
      statusEl.textContent = `Copied ${phoneDisplay}. Call Mon–Sat, 11am–6pm to book.`;
    } catch {
      statusEl.textContent = `Phone: ${phoneDisplay}. Appointments by phone only.`;
    }
  });
}

