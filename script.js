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
    bookCard(myLibrary.slice(-1));
}
const container = document.querySelector('.container');
const addBook = document.querySelector('.add-book');
const dialog = document.getElementById('dialog');
const saveButton = document.querySelector('.save');
const cancelButton = document.querySelector('.cancel');
const form = document.querySelector('form');
const status = document.querySelector('#status');
const body = document.body;
function bookCard(arr){
    arr.forEach(book => {
        const foundation = document.createElement('div');
        foundation.setAttribute('class', 'foundation');
        container.appendChild(foundation);

        const foundationButtons = document.createElement('div');
        foundationButtons.setAttribute('class', 'foundationButtons');
        foundation.setAttribute('data-id', book.id);

        const title = document.createElement('p');
        title.setAttribute('class', 'title');
        title.textContent = `Title: "${book.title}"`;

        const author = document.createElement('p');
        author.setAttribute('class', 'author');
        author.textContent = `Author: ${book.author}`;

        const pages = document.createElement('p');
        pages.textContent = `Number of pages: ${book.pages} pages`
        pages.setAttribute('class', 'pages');

        foundation.appendChild(title);
        foundation.appendChild(author);
        foundation.appendChild(pages);

        const statusLine = document.createElement('p');
        statusLine.setAttribute('class', 'status');
        statusLine.textContent = `The book is ${book.status.toLowerCase()}`;
        foundation.appendChild(statusLine);

        const toggle = document.createElement('button');
        toggle.setAttribute('class', 'toggle');
        toggle.textContent = 'Toggle';
        toggle.addEventListener('click', () => {
            book.toggles();
            statusLine.textContent = `The book is ${book.status.toLowerCase()}`
        })
        foundation.appendChild(toggle);
        const remove = document.createElement('button');
        remove.setAttribute('class', 'remove');
        remove.textContent = "Remove";
        foundation.appendChild(remove);
        remove.addEventListener('click', () => {
            foundation.innerHTML = '';
            container.removeChild(foundation);
            remover(foundation);
        });   
        
        foundationButtons.appendChild(remove);
        foundationButtons.appendChild(toggle);
        foundation.appendChild(foundationButtons);
    });
}

function remover(card){
    for (let i = 0; i < myLibrary.length; i++){
        if (card.getAttribute('data-id') === myLibrary[i].id){
            myLibrary.splice(i, 1);
        }
    }
}

Books.prototype.toggles = function() {
    if (this.status.toLowerCase().includes('not')){
        this.status = 'Read';
    } else{
        this.status = 'Not Read';
    }
};

/*createBook('Anne Karenina', 'Leo Tolstoy', 900, 'Read');
bookCard(myLibrary);*/
addBook.addEventListener('click', () =>{
    body.style.filter = 'blur(4px)';
    dialog.showModal()
})
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const titleInput = document.getElementById('title');
    const authorInput = document.getElementById('author');
    const pagesInput = document.getElementById('pages');
    const statusInput = document.getElementById('status');
    createBook(titleInput.value, authorInput.value, pagesInput.value, statusInput.value.toLowerCase());
    dialog.close();
    titleInput.value = '';
    authorInput.value = '';
    pagesInput.value = '';
    statusInput.value = 'Read';
    body.style.filter = 'blur(0px)';
})
cancelButton.addEventListener('click', () => {
    dialog.close();
    body.style.filter = 'blur(0px)';
})
createBook('Anne Karenina', 'Leo Tolstoy', 999, 'Read');
createBook('To Kill A Mockinbird', 'Harper Lee', 320, 'Read');
createBook('Jane Eyre', 'Charlotte Bronte', 528, 'Not Read');



