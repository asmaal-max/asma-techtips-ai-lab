
// Search and filter AI tools
const searchInput = document.getElementById("toolSearch");
const toolCards = document.querySelectorAll(".tool-card");

if (searchInput) {
  searchInput.addEventListener("input", function () {
    const searchValue = this.value.toLowerCase().trim();

    toolCards.forEach((card) => {
      const toolName = card.dataset.name?.toLowerCase() || "";
      const cardText = card.textContent.toLowerCase();

      card.style.display =
        toolName.includes(searchValue) ||
        cardText.includes(searchValue)
          ? ""
          : "none";
    });
  });
}

// Copy prompt buttons
document.querySelectorAll(".copy").forEach((button) => {
  button.addEventListener("click", async function () {
    const promptId = this.dataset.prompt;
    const promptElement = document.getElementById(promptId);

    if (!promptElement) return;

    const promptText = promptElement.textContent.trim();

    try {
      await navigator.clipboard.writeText(promptText);
      const originalText = this.textContent;
      this.textContent = "Copied! ✓";

      setTimeout(() => {
        this.textContent = originalText;
      }, 1800);
    } catch (error) {
      alert("Please select and copy the prompt manually.");
    }
  });
});

// Dynamic copyright year
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
