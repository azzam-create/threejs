function isValidURL(url) {
    const urlPattern = new RegExp(
        '^(https?:\\/\\/)?' + 
        '((([a-z\\d]([a-z\\d-]*[a-z\\d])*)\\.)*[a-z]{2,}|' + 
        '((\\d{1,3}\\.){3}\\d{1,3}))' + 
        '(\\:\\d+)?(\\/[-a-z\\d%@_.~+&:]*)*' +
        '(\\?[;&a-z\\d%@_.,~+=-]*)?' + 
        '(\\#[-a-z\\d_]*)?$', 'i' 
    );
    return !!urlPattern.test(url);
}



const bookmarkForm = document.getElementById('bookmarkForm');
const siteNameInput = document.getElementById('siteName');
const siteURLInput = document.getElementById('siteURL');
const bookmarksList = document.getElementById('bookmarksList');
const urlError = document.getElementById('urlError');

let bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];

bookmarkForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = siteNameInput.value.trim();
    let url = siteURLInput.value.trim();

    if (!isValidURL(url)) {
        urlError.textContent = "Please enter a valid URL (e.g., https://google.com)";
        siteURLInput.classList.add('input-error'); 
        return; 
    } else {
        urlError.textContent = "";
        siteURLInput.classList.remove('input-error');
    }

    if (!url.startsWith('http://') && !url.startsWith('https://')) {
        url = `https://${url}`;
    }

    const bookmark = { name, url };

    bookmarks.push(bookmark);
    saveBookmarks();
    displayBookmarks();

    bookmarkForm.reset();
});

function saveBookmarks() {
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
}

function displayBookmarks() {
    bookmarksList.innerHTML = '';

    bookmarks.forEach((bookmark, index) => {
        const row = bookmarksList.insertRow();
        
        row.insertCell().textContent = index + 1; 

        row.insertCell().textContent = bookmark.name;

        const visitCell = row.insertCell();
        const visitBtn = document.createElement('button');
        visitBtn.textContent = 'Visit';
        visitBtn.classList.add('visit-btn');
        visitBtn.onclick = () => window.open(bookmark.url, '_blank');
        visitCell.appendChild(visitBtn);

        const deleteCell = row.insertCell();
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.classList.add('delete-btn');
        deleteBtn.onclick = () => deleteBookmark(index);
        deleteCell.appendChild(deleteBtn);
    });
}

function deleteBookmark(index) {
    bookmarks.splice(index, 1);
    saveBookmarks();
    displayBookmarks();
}

displayBookmarks();