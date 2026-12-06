const notesPage = document.querySelector(".notes-container")
const blurOverlay = document.querySelector(".blur-overlay");

function showNotesPage () {
    if (notesPage.classList.contains('hide')) {
        notesPage.classList.remove('hide')
        blurOverlay.classList.remove('hide');
        blurOverlay.classList.add('blur');
    } else {
        notesPage.classList.add('hide')
        blurOverlay.classList.add('hide')
        blurOverlay.classList.remove('blur')
    };
};

function test () {
    console.log('a')
}

blurOverlay.addEventListener("click", showNotesPage)