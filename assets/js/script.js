// DOM Elements - Cache references for better performance
const container = document.getElementById("container");
const form = document.getElementById("form-add-book");

// Application State
let myLibrary = [];

/**
 * Book Constructor
 * Creates a book object with unique ID and properties
 * @param {string} title - The book title
 * @param {string} author - The book author
 * @param {number} pages - Number of pages
 * @param {boolean} read - Whether the book has been read
 */
function Book(title, author, pages, read) {
  if (!new.target) {
    throw new Error("You must use the 'new' operator to call the constructor");
  }
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}

/**
 * Get formatted book information
 * @returns {string} Formatted book info string
 */
Book.prototype.getInfo = function () {
  const readStatus = this.read ? "already read" : "not read yet";
  return `${this.title} by ${this.author}, ${this.pages} pages, ${readStatus}`;
};

/**
 * Get formatted read status for display
 * @returns {string} Human-readable read status
 */
Book.prototype.getReadStatus = function () {
  return this.read ? "already read" : "not read yet";
};

/**
 * Add a new book to the library
 * @param {string} title - The book title
 * @param {string} author - The book author
 * @param {number} pages - Number of pages
 * @param {boolean} read - Whether the book has been read
 */
function addBookToLibrary(title, author, pages, read) {
  const book = new Book(title, author, pages, read);
  myLibrary.push(book);
  updateDisplay();
}

/**
 * Delete a book from the library by ID
 * @param {string} id - The unique ID of the book to delete
 */
function deleteBook(id) {
  myLibrary = myLibrary.filter((book) => book.id !== id);
  updateDisplay();
}

/**
 * Create a delete button element with SVG icon
 * @param {string} bookId - The ID of the book this button will delete
 * @returns {HTMLButtonElement} The delete button element
 */
function createDeleteButton(bookId) {
  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-btn";
  deleteBtn.dataset.id = bookId;
  deleteBtn.setAttribute("aria-label", "Delete book");
  deleteBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>trash-can-outline</title><path d="M9,3V4H4V6H5V19A2,2 0 0,0 7,21H17A2,2 0 0,0 19,19V6H20V4H15V3H9M7,6H17V19H7V6M9,8V17H11V8H9M13,8V17H15V8H13Z" /></svg>`;
  deleteBtn.addEventListener("click", () => deleteBook(bookId));
  return deleteBtn;
}

function createToggleReadCheckbox(bookId, isRead) {
  const toggleBtn = document.createElement("input");
  toggleBtn.type = "checkbox";
  toggleBtn.className = "read-toggle";
  toggleBtn.dataset.id = bookId;
  toggleBtn.checked = isRead;
  toggleBtn.setAttribute("aria-label", "Toggle read status");
  toggleBtn.addEventListener("change", () => toggleReadStatus(bookId));
  return toggleBtn;
}

function toggleReadStatus(id) {
  const book = myLibrary.find((book) => book.id === id);
  book.read = !book.read;
  updateDisplay();
}

/**
 * Create a card element for a single book
 * @param {Book} book - The book object to create a card for
 * @returns {HTMLDivElement} The card element
 */
function createBookCard(book) {
  const card = document.createElement("div");
  card.className = "card";
  card.dataset.bookId = book.id;

  // Header section with title, author, and delete button
  const headerDiv = document.createElement("div");

  const title = document.createElement("h3");
  title.textContent = book.title;

  const deleteBtn = createDeleteButton(book.id);

  const author = document.createElement("h4");
  author.textContent = book.author;

  headerDiv.appendChild(title);
  headerDiv.appendChild(deleteBtn);
  headerDiv.appendChild(author);

  // Footer section with pages and read status
  const footerDiv = document.createElement("div");

  const pagesText = document.createElement("p");
  pagesText.textContent = `${book.pages} pages`;

  const readStatus = document.createElement("p");
  readStatus.textContent = `Status: ${book.getReadStatus()}`;
  const toggleBtn = createToggleReadCheckbox(book.id, book.read);

  footerDiv.appendChild(pagesText);
  footerDiv.appendChild(readStatus);
  footerDiv.appendChild(toggleBtn);

  // Assemble the card
  card.appendChild(headerDiv);
  card.appendChild(footerDiv);

  return card;
}

/**
 * Display all books in the library
 * Uses DocumentFragment for better performance
 */
function displayBooks() {
  const fragment = document.createDocumentFragment();

  myLibrary.forEach((book) => {
    const card = createBookCard(book);
    fragment.appendChild(card);
  });

  container.appendChild(fragment);
}

/**
 * Clear all book cards from the display
 * More efficient method using innerHTML
 */
function clearDisplay() {
  container.innerHTML = "";
}

/**
 * Update the display by clearing and re-rendering all books
 */
function updateDisplay() {
  clearDisplay();
  displayBooks();
}

/**
 * Handle form submission to add a new book
 * @param {Event} e - The submit event
 */
function handleFormSubmit(e) {
  e.preventDefault();

  // Get form values
  const formData = new FormData(form);
  const title = formData.get("title").trim();
  const author = formData.get("author").trim();
  const pages = parseInt(formData.get("pages"), 10);
  const read = formData.get("read") === "on";

  // Validate input (basic validation)
  if (!title || !author || !pages || pages < 1) {
    console.error("Invalid form data");
    return;
  }

  // Add book and reset form
  addBookToLibrary(title, author, pages, read);
  form.reset();
}

// Initialize event listeners
form.addEventListener("submit", handleFormSubmit);
