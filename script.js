let myLibrary = [];

class Book{
  constructor(title,author,pages,read){
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
  };

  toggle(){
    return this.read = !this.read;
  };
};

function addBookToLibrary(title, author, pages, read) {
  const book = new Book(title, author, pages, read);
  myLibrary.push(book);
}

function displayBooks() {
  const libraryContainer = document.querySelector("#library");
  libraryContainer.innerHTML = "";

  myLibrary.forEach(book => {
    const card = document.createElement("div");
    card.classList.add("book-card");
    card.setAttribute("data-id", book.id); 
    card.innerHTML = `
      <h2>${book.title}</h2>
      <p>Author: ${book.author}</p>
      <p>Pages: ${book.pages}</p>
      <p>Read: ${book.read ? "Yes" : "No"}</p>
      <button class="toggle-btn">Toggle Read</button>
      <button class="remove">Remove</button>
    `;
    libraryContainer.appendChild(card);
  });

  
  document.querySelectorAll(".toggle-btn").forEach(button => {
    button.addEventListener("click", (e) => {
      const id = e.target.parentElement.getAttribute("data-id");
      const book = myLibrary.find(book => book.id === id);
      if (book) {
        book.toggle();
        displayBooks();
      }
    });
  });

  
  document.querySelectorAll(".remove").forEach(button => {
    button.addEventListener("click", (e) => {
      const id = e.target.parentElement.getAttribute("data-id");
      myLibrary = myLibrary.filter(book => book.id !== id);
      displayBooks();
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const newBtn = document.querySelector("#new-btn");
  const form = document.querySelector("#bookform");

  newBtn.addEventListener("click", () => {
    form.style.display = form.style.display === "none" ? "block" : "none";
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.querySelector("#title").value.trim();
    const author = document.querySelector("#author").value.trim();
    const pages = document.querySelector("#pages").value.trim();
    const read = document.querySelector("#read").checked;

      if (isNaN(pages) || Number(pages) <= 0) {
        alert("Please enter a valid number for pages");
        return;
      }

    if (title && author && pages > 0) {
      addBookToLibrary(title, author, pages, read);
      form.reset();
      form.style.display = "none";
      displayBooks();
    } else {
      return "please fill in all the fields";
    }
  });
  
});

addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 310, true);
addBookToLibrary("1984", "George Orwell", 328, false);
addBookToLibrary("To Kill a Mockingbird", "Harper Lee", 281, true);
addBookToLibrary("Clean Code", "Robert C. Martin", 464, false);
addBookToLibrary("The Pragmatic Programmer", "Andrew Hunt", 352, false);
displayBooks();



       
  

