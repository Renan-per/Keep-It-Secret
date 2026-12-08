const notesPage = document.querySelector(".notes-container");
const blurOverlay = document.querySelector(".blur-overlay");
const titleField = document.getElementById('title-field');
const notesButton = document.querySelector('.add-notes-button')
const mobileReturnButton = document.querySelector('.mobile-return-button')

console.log(notesButton)

function showNotesPage() {
    if (notesPage.classList.contains('hide')) {
        notesPage.classList.remove('hide');
        blurOverlay.classList.remove('hide');
        blurOverlay.classList.add('blur');
        titleField.focus();
        notesButton.classList.add('hide');
    } else {
        notesPage.classList.add('hide');
        blurOverlay.classList.add('hide');
        blurOverlay.classList.remove('blur');
        notesButton.classList.remove('hide');
    };
};
if (notesPage) {
    blurOverlay.addEventListener("click", showNotesPage);
};

const nameinput = document.getElementById('name-input');

if (nameinput) {
    nameinput.focus();
};
