const d = document.getElementById('form-dialog')
d.showModal()

// const ID_OPTIONS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890";
// let fromMode = "add";
// let editNoteId = "";

// let notes = JSON.parse(localStorage.notes ?? "[]") ?? [];

// class Note {
//   constructor(title, content, priority) {
//     this.id = getRandomId();
//     this.title = title;
//     this.content = content;
//     this.priority = priority;
//   }
// }

// const getRandomId = () => {
//   let rId = "";
//   for (let i = 0; i < 5; ++i) {
//     rId += ID_OPTIONS[Math.floor(Math.random() * ID_OPTIONS.length)];
//   }

//   return "NT-" + rId + Date.now().toString(36).toUpperCase();
// };

// const addBtn = document.getElementById("add-btn");
// const form = document.getElementById("form");

// addBtn.addEventListener("click", () => {
//   form.classList.add("active");
// });

// form.addEventListener("keydown", (e) => {
//   if (e.key === "Escape") {
//     form.classList.remove("active");
//     form.reset();
//   }
// });

// form.addEventListener("submit", (e) => {
//   e.preventDefault();
//   const data = new FormData(e.target);

//   const note = new Note("", "", "");
//   for (const [key, val] of data.entries()) {
//     note[key] = val;
//   }
//   if (!note.title.trim()) {
//     return alert("Empty title!");
//   }

//   if (!note.content.trim()) {
//     return alert("Empty content!");
//   }

//   if (
//     !note.priority.trim() ||
//     !["high", "medium", "low"].includes(note.priority)
//   ) {
//     return alert("Invalid Priority");
//   }

//   if (fromMode === "add") {
//     notes.push(note);
//   } else {
//     const e_note = notes.find((note) => note.id === editNoteId);

//     e_note.title = note.title;
//     e_note.content = note.content;
//     e_note.priority = note.priority;

//     editNoteId = "";
//   }

//   fromMode = "add";
//   form.reset();
//   form.classList.remove("active");
//   saveNotes();
//   renderNotes();
// });

// function saveNotes() {
//   localStorage.notes = JSON.stringify(notes);
// }

// function edit(id) {
//   const note = notes.find((note) => note.id == id);

//   fromMode = "edit";
//   editNoteId = id;
//   form.classList.add("active");
//   form.querySelector("#title").value = note.title;
//   form.querySelector("#content").value = note.content;
//   form.querySelector(`#p-${note.priority}`).checked = true;
// }

// function del(id) {
//   notes = notes.filter((note) => note.id != id);
//   saveNotes();
//   renderNotes();
// }

// function renderNotes() {
//   const notesHolder = document.getElementById("note-holder");
//   notesHolder.innerHTML = "";

//   notes.forEach((note) => {
//     notesHolder.innerHTML += `
//     <div class="note" data-priority="${note.priority}">
//           <div class="header">
//             <h3>${note.title}</h3>
//             <button onclick="edit('${note.id}')" >
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 stroke-width="2"
//                 stroke-linecap="round"
//                 stroke-linejoin="round"
//                 class="lucide lucide-pencil preview-icon"
//               >
//                 <path
//                   d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"
//                 />
//                 <path d="m15 5 4 4" />
//               </svg>
//             </button>
//             <button onclick="del('${note.id}')" >
//               <svg
//                 xmlns="http://www.w3.org/2000/svg"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 stroke-width="2"
//                 stroke-linecap="round"
//                 stroke-linejoin="round"
//                 class="lucide lucide-trash preview-icon"
//               >
//                 <path d="M10 11v6" />
//                 <path d="M14 11v6" />
//                 <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
//                 <path d="M3 6h18" />
//                 <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
//               </svg>
//             </button>
//           </div>
//           <p>${note.content}</p>
//         </div>
//     `;
//   });
// }
