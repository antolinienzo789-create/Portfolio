import { showToast } from "./toast.js";

import { db, auth } from "./firebase.js";

import {
    collection,
    addDoc,
    getDocs,
    query,
    where
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";

// =======================
// Récupération des éléments
// =======================

const openButton = document.querySelector("#open-modal");

const cancelButton = document.querySelector("#cancel-course");
const saveButton = document.querySelector("#save-course");

const modal = document.querySelector("#course-modal");
const overlay = document.querySelector("#overlay");

const titleInput = document.querySelector("#course-title");
const categoryInput = document.querySelector("#course-category");
const contentInput = document.querySelector("#course-content");

const coursesGrid = document.querySelector("#courses-grid");


// =======================
// Ouvrir la popup
// =======================

openButton.addEventListener("click", openModal);

cancelButton.addEventListener("click", closeModal);

overlay.addEventListener("click", closeModal);


// =======================
// Fonctions
// =======================

function openModal() {

    modal.classList.add("active");
    overlay.classList.add("active");

}

function closeModal() {

    modal.classList.remove("active");
    overlay.classList.remove("active");

}


// =======================
// Sauvegarder un cours
// =======================


saveButton.addEventListener("click", async () => {

    const title = titleInput.value.trim();
    const category = categoryInput.value.trim();
    const content = contentInput.value.trim();


    if (!title || !category || !content) {

        showToast("Veuillez remplir tous les champs.");

        return;

    }


    try {

        const docRef = await addDoc(collection(db, "cours"), {

    titre: title,

    categorie: category,

    contenu: content,

    date: new Date(),

    userId: auth.currentUser.uid

});


        createCourseCard(
            docRef.id,
            title,
            category,
            content
        );


        titleInput.value = "";
        categoryInput.value = "";
        contentInput.value = "";


        closeModal();


        console.log("Cours enregistré !");


    } catch(error) {

        console.error("Erreur Firebase :", error);

    }

});

function createCourseCard(id, title, category, content) {


    const card = document.createElement("div");


    card.className = "course-card";


    card.innerHTML = `

        <h2>${title}</h2>

        <p class="course-category">
            ${category}
        </p>

        <p>
            ${content.substring(0,120)}...
        </p>

    `;


    card.addEventListener("click", ()=>{

        window.location.href = `cours-view.html?id=${id}`;

    });


    coursesGrid.appendChild(card);

}

async function loadCourses(){

    const q = query(

        collection(db, "cours"),

        where("userId", "==", auth.currentUser.uid)

    );

    const coursesSnapshot = await getDocs(q);

    coursesSnapshot.forEach((doc)=>{

        const course = doc.data();

        createCourseCard(

            doc.id,

            course.titre,

            course.categorie,

            course.contenu

        );

    });

}

onAuthStateChanged(auth, (user) => {

    if(user){

        loadCourses();

    }

});