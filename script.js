let myLibrary = [];
function Books(title, author, pages, status){
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.status = status;
}
function createBook(title, author, pages, status){
    const book = new Books(title, author, pages, status);
    book.id = crypto.randomUUID();
    myLibrary.push(book);
    bookCard(myLibrary);
}
const container = document.querySelector('.container');
const addBook = document.querySelector('.add-book');
const dialog = document.getElementById('dialog');
const saveButton = document.querySelector('.save');
const cancelButton = document.querySelector('.cancel');
const form = document.querySelector('form');
function bookCard(arr){
    arr.forEach(book => {
        const foundation = document.createElement('div');
        foundation.setAttribute('class', 'foundation');
        container.appendChild(foundation);
        const title = document.createElement('h2');
        title.textContent = `"${book.title}"`;
        const author = document.createElement('h3');
        author.setAttribute('class', 'author');
        author.textContent = book.author;
        const pages = document.createElement('p');
        pages.textContent = `${book.pages} pages`
        pages.setAttribute('class', 'pages');
        foundation.appendChild(title);
        foundation.appendChild(author);
        foundation.appendChild(pages);
        const status = document.createElement('p');
        status.setAttribute('class', 'status');
        status.textContent = book.status;
        foundation.appendChild(status);
    });
}

/*createBook('Anne Karenina', 'Leo Tolstoy', 900, 'Read');
bookCard(myLibrary);*/
addBook.addEventListener('click', (e) =>{
    dialog.showModal()
})
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const titleInput = document.getElementById('title');
    const authorInput = document.getElementById('author');
    const pagesInput = document.getElementById('pages');
    const statusInput = document.getElementById('status');
    createBook(titleInput.value, authorInput.value, pagesInput.value, statusInput.value);

})
