// Using Prototypes

// function Book(title, author, year){
//     this.title = title;
//     this.author = author;
//     this.year = year;
// }

// Book.prototype.getDetails = function(){
//     return `The book  ${this.title}, was written by ${this.author}, in ${this.year}`
// }

// const book1 = new Book ("Can't Hurt Me", "David Goggins", 2018);
// const book2 = new Book ("As a Man Thinketh", "James Alien", 1903);

// const bookList = document.getElementById("book-list");

// bookList.innerHTML =`
// <p>${book1.getDetails()}</p>
// <p>${book2.getDetails()}</p>
// `;

// document.getElementById("add-book").addEventListener("click", () => {
//    const newBook = new Book ("Atomic Habits", "James Clear", 2016);
//    bookList.innerHTML += `<p>${newBook.getDetails()}</p>`

// })

// // console.log(book1.getDetails());
// // console.log(book2.getDetails());



function Book(title, author, year){
    this.title = title;
    this.author = author;
    this.year = year;
}

Book.prototype.getDetails = function(){
    return `${this.title}, written by ${this.author} was published in ${this.year}.`;
}

const bookList = document.getElementById("book-list");
const form = document.getElementById("book-form");

// Form Submission
form.addEventListener("submit", function(e){
    e.preventDefault(); 

    // Get Values From inputs
    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const year = document.getElementById("year").value;

    // Create a new Book
    const newBook = new Book(title, author, year);


    // Create a new <li> and add to list
    const li = document.createElement("li");
    li.textContent = newBook.getDetails();

    // Add it inside <ul>
    bookList.appendChild(li);

    // Clear the form;
     
    form.reset();
});