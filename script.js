const myLibrary = [];

function Book(title, author, pages, read) {
  if(!new.target){
    throw Error("Please user the constructer with new keyword");
  }

  // Generates a random id
  this.id = crypto.randomUUID();
  this.author = author;
  this.title = title;
  this.pages = pages;
  this.read = read;                       
}

function displayBooks(){
  // Get the table id so we know where to render
  const table = document.getElementById("library-body");
  table.innerHTML = ""; // Clear all previous rows

  // Loop through the myLibrary variable so we can see the books
  myLibrary.forEach((book) => {
    // Create table row
    const row = document.createElement("tr");

    // Create table data
    // Title
    const titleCell = document.createElement("td");
    titleCell.textContent = book.title;
    row.appendChild(titleCell);

    // Author
    const authorCell = document.createElement("td");
    authorCell.textContent = book.author;
    row.appendChild(authorCell);

    // Pages
    const pageCell = document.createElement("td");
    pageCell.textContent = book.pages;
    row.appendChild(pageCell);

    // Status
    const readCell = document.createElement("td");
    readCell.textContent = book.read ? "Already read" : "Not yet read"; // True or false
    row.appendChild(readCell);

    // Remove button
    const removeCell = document.createElement("td");
    const removeButton = document.createElement("button");
    removeButton.textContent = "Remove";
    removeButton.dataset.id = book.id;


    // Append to the table
    removeCell.appendChild(removeButton); // Append removeButton to removeCell
    row.appendChild(removeCell); // Then append removeCell to the row
    
    table.appendChild(row);
  });
}



myLibrary.push(new Book("Hobbit", "Tolkien", 362, false));
myLibrary.push(new Book("Hunger Games", "Suzzane Collins", 634, true));
displayBooks();

// Function to add book to libraby 
function addBookToLibrary(title, author, pages, read) {
  const book = new Book(title, author, pages, read);
  myLibrary.push(book);
}

const form = document.querySelector("form");
form.addEventListener("submit", function(event){
  event.preventDefault(); // Stops page from reloading

  // Get values from input
  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const pages = document.getElementById("pages").value;
  const read = document.getElementById("read").checked;

  // Add Book to the library 
  addBookToLibrary(title, author, pages, read);

  // Re-redner the table
  displayBooks();

  // Clear the form for next entry
  form.reset();
});
