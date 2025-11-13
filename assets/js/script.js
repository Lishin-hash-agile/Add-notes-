// Grabbing HTML Elements
let notesGrid = document.getElementById("notesGrid");
let newBtn = document.getElementById("newNoteBtn");
let modalBg = document.getElementById("modalBg");
let titleInput = document.getElementById("modalTitle");
let contentInput = document.getElementById("modalContent");
let saveBtn = document.getElementById("modalSaveBtn");
let cancelBtn = document.getElementById("modalCancelBtn");
let searchInput = document.getElementById("search");

// NOTES Storage
let notes = JSON.parse(localStorage.getItem("notes")) || [];
let editIndex = null;

// Displaying notes

function showNotes(filter = "") {
  notesGrid.innerHTML = ""; 

// Filtering Notes
  let filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(filter.toLowerCase())
  );
// If no notes found
  if (filteredNotes.length === 0) {
    notesGrid.innerHTML = "<p style='grid-column: span 2; color: gray;'>No notes found</p>";
    return;
  }

// Creating card notes it will go one by one 

  filteredNotes.forEach((note, index) => {
    let div = document.createElement("div");
    div.className = "note";
    div.innerHTML = `
      <h3>${note.title}</h3>
      <p>${note.content}</p>
       <button class="edit">Edit</button>
       <button class="delete">Delete</button>
    `;

  //  Edit button
    div.querySelector(".edit").addEventListener("click", () => openModal(index));

    // Delete Button
    div.querySelector(".delete").addEventListener("click", () => {
      if (confirm("Do you want to delete this note?")) {
        notes.splice(index, 1);  
        saveNotes();
        showNotes(searchInput.value);
      }
    });
    // Adding the note card
    notesGrid.appendChild(div);
  });
}
// Opening the card modal
function openModal(index = null) {
  editIndex = index;

  if (index !== null) {
   
    titleInput.value = notes[index].title;
    contentInput.value = notes[index].content;
    saveBtn.textContent = "Update";
  } else {
    
    titleInput.value = "";
    contentInput.value = "";
    saveBtn.textContent = "Save";
  }

  modalBg.style.display = "flex";  
  titleInput.focus();
}

// Closing the modal
function closeModal() {
  modalBg.style.display = "none";
}

// Save Button
saveBtn.addEventListener("click", () => {
  let title = titleInput.value.trim();
  let content = contentInput.value.trim();

  if (!title || !content) {
    alert("Please fill in both fields");
    return;
  }

  if (editIndex !== null) {
    notes[editIndex] = { title, content }; 
  } else {
    notes.push({ title, content }); 
  }

  saveNotes();
  closeModal();
  showNotes(searchInput.value);
});

// Cancel Btn
cancelBtn.addEventListener("click", closeModal);

// Saving Notes
function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

// New note button
newBtn.addEventListener("click", () => openModal());

// SearchInput
searchInput.addEventListener("input", () => showNotes(searchInput.value));

// Finalload
showNotes();

  