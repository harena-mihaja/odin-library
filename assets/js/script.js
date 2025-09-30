const container = document.getElementById("container");
const myLibrary = [];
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

function displayBooks() {
  const cardToAdd = document.createDocumentFragment();
  myLibrary.forEach((book) => {
    const card = document.createElement("div");
    card.className = "card";
    const title = document.createElement("h3");
    const author = document.createElement("h4");
    title.innerText = book.title;
    author.innerText = book.author;
    const titleAndAuthorDiv = document.createElement("div");
    titleAndAuthorDiv.appendChild(title);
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