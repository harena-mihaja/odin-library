const container = document.getElementById("container");
let myLibrary = [];
const form = document.getElementById("form-add-book");

function Book(title, author, pages, read) {
  if (!new.target) {
    throw new Error("You must use the 'new' operator to call the constructor");
  }
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read ? "already read" : "not read yet";
  info = function () {
    return `${this.title} by ${this.author}, ${this.pages} pages, ${this.read}`;
  };
}

function addBookToLibrary(title, author, pages, read) {
  const book = new Book(title, author, pages, read);
  myLibrary.push(book);
  updateDisplay();
}

function deleteBook(id, btn) {
  myLibrary = myLibrary.filter((book) => book.id !== id);
  btn.removeEventListener("click");
  updateDisplay();
}

function displayBooks() {
  const cardToAdd = document.createDocumentFragment();
  myLibrary.forEach((book) => {
    const card = document.createElement("div");
    card.className = "card";
    const title = document.createElement("h3");
    const author = document.createElement("h4");
    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>trash-can-outline</title><path d="M9,3V4H4V6H5V19A2,2 0 0,0 7,21H17A2,2 0 0,0 19,19V6H20V4H15V3H9M7,6H17V19H7V6M9,8V17H11V8H9M13,8V17H15V8H13Z" /></svg>`;
    deleteBtn.className = "delete-btn";
    deleteBtn.dataset.id = book.id;
    deleteBtn.addEventListener("click", (e) => {
      deleteBook(book.id, e.target);
    });
    title.innerText = book.title;
    author.innerText = book.author;
    const titleAndAuthorDiv = document.createElement("div");
    titleAndAuthorDiv.appendChild(title);
    titleAndAuthorDiv.appendChild(deleteBtn);
    titleAndAuthorDiv.appendChild(author);
    const pages = document.createElement("p");
    const read = document.createElement("p");
    pages.innerText = book.pages + " pages";
    read.innerText = "Status: " + book.read;
    const pagesAndRead = document.createElement("div");
    pagesAndRead.appendChild(pages);
    pagesAndRead.appendChild(read);
    card.appendChild(titleAndAuthorDiv);
    card.appendChild(pagesAndRead);
    cardToAdd.appendChild(card);
  });
  container.appendChild(cardToAdd);
}

function clearDisplay() {
  const cards = document.querySelectorAll(".card");
  cards.forEach((card) => {
    container.removeChild(card);
  });
}

function updateDisplay() {
  clearDisplay();
  displayBooks();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const pages = document.getElementById("pages").value;
  const read = document.getElementById("read").checked;
  addBookToLibrary(title, author, pages, read);
  form.reset();
});
