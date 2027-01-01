// =========================
// Book Search and Filtering
// =========================

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

const booksGrid = document.getElementById("booksGrid");
const bookCards = document.querySelectorAll(".book-card");
const emptyMessage = document.getElementById("emptyMessage");

function filterBooks() {
  const searchValue = searchInput.value.toLowerCase().trim();
  const selectedCategory = categoryFilter.value;

  let visibleBooks = 0;

  bookCards.forEach((card) => {
    const title = card.querySelector("h3").textContent.toLowerCase();
    const author = card.querySelector(".book-info p").textContent.toLowerCase();

    const category = card.dataset.category;

    const matchesSearch =
      title.includes(searchValue) || author.includes(searchValue);

    const matchesCategory =
      selectedCategory === "all" || category === selectedCategory;

    if (matchesSearch && matchesCategory) {
      card.style.display = "block";
      visibleBooks++;
    } else {
      card.style.display = "none";
    }
  });

  emptyMessage.hidden = visibleBooks !== 0;
}

searchInput.addEventListener("input", filterBooks);

categoryFilter.addEventListener("change", filterBooks);

// =========================
// Notify Me Buttons
// =========================

const notifyButtons = document.querySelectorAll(".notify-button");

const selectedBook = document.getElementById("selectedBook");

notifyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const bookName = button.dataset.book;

    selectedBook.value = bookName;

    document.getElementById("notify").scrollIntoView({
      behavior: "smooth",
    });
  });
});

// =========================
// Notify Me Form
// =========================

const notifyForm = document.getElementById("notifyForm");

const formMessage = document.getElementById("formMessage");

notifyForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const customerName = document.getElementById("customerName").value.trim();

  const customerEmail = document.getElementById("customerEmail").value.trim();

  const bookName = selectedBook.value;

  if (!customerName || !customerEmail || !bookName) {
    formMessage.textContent = "Please complete all fields.";

    return;
  }

  formMessage.textContent = `Thank you ${customerName}! You are interested in "${bookName}".`;

  formMessage.style.color = "#493528";

  console.log("New notification request:", {
    name: customerName,
    email: customerEmail,
    book: bookName,
  });

  notifyForm.reset();
});
