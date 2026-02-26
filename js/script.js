'use strict'

console.log("Helloooo!!! <3");
const wrapper = document.querySelector(".wrapper");
const backBtn = document.querySelector(".back-btn");
const backBtnImg = document.querySelector(".back-btn img");
const menuBtn = document.querySelector(".menu-btn");
const menuBtnImg = document.querySelector("#menu-btn-img");
const moodBtnImg = document.querySelector("#mood-btn-img");
const moodBtn = document.querySelector(".mood-btn");
const imgBackdrop = document.querySelector(".welcome .img .img-backdrop");
const welcome = document.querySelector(".welcome");
const imgBackdropIcon = document.querySelector("#img-backdrop-icon");
const body = document.querySelector("body");
const screenBackdrop = document.querySelector(".screen-backdrop");

const toggleScreen = () => {
    wrapper.classList.toggle("show-category");
};

const toggleAddMood = () =>{
    //TO DO
    console.log("Dark Mood activate");
    body.classList.toggle("dark-mood");
    screenBackdrop.classList.toggle("dark-mood");
    welcome.classList.toggle("dark-mood");
    if(menuBtnImg.src.includes('menu_icon.png')){
        menuBtnImg.src = 'assets/icons/menu_white.png';
    } else {
        menuBtnImg.src = 'assets/icons/menu_icon.png';
    }
    if(moodBtnImg.src.includes('assets/icons/moon_icon.png')){
        moodBtnImg.src = 'assets/icons/moon_white.png';
    } else {
        moodBtnImg.src = 'assets/icons/moon_icon.png';
    }
    if(imgBackdropIcon.src.includes('assets/icons/girl_icon.png')){
        imgBackdropIcon.src = 'assets/icons/girl_white.png';
    } else {
        imgBackdropIcon.src = 'assets/icons/girl_icon.png';
    }
    imgBackdrop.classList.toggle("dark-mood");
    if(backBtnImg.src.includes('assets/icons/left-arrow_icon.png')){
        backBtnImg.src = 'assets/icons/left-arrow_white.png';
    } else {
        backBtnImg.src = 'assets/icons/left-arrow_icon.png';
    }
    renderCategories();
    renderTasks();
}

menuBtn.addEventListener("click", toggleScreen);
backBtn.addEventListener("click", toggleScreen);
moodBtn.addEventListener("click", toggleAddMood);

const addTaskBtn = document.querySelector(".add-task-btn");
const addTaskForm = document.querySelector(".add-task");
const blackBackdrop = document.querySelector(".black-backdrop");

const toggleAddTaskForm = () => {
    addTaskForm.classList.toggle("active");
    blackBackdrop.classList.toggle("active");
    addTaskBtn.classList.toggle("active");
}

addTaskBtn.addEventListener("click", toggleAddTaskForm);
blackBackdrop.addEventListener("click", toggleAddTaskForm);

let categories = [
    {
        title: "Personal",
        img: "girl_icon.png",
    },
    {
        title: "Work",
        img: "work_icon.png",
    },
    {
        title: "Shopping",
        img: "shopping_icon.png",
    },
    {
        title: "Coding",
        img: "coding_icon.png",
    },
    {
        title: "Health",
        img: "health_icon.png",
    },
    {
        title: "Fitness",
        img: "fitness_icon.png",
    },
    {
        title: "Education",
        img: "education_icon.png",
    },
    {
        title: "Finance",
        img: "finance_icon.png",
    },
];

let tasks = [
    {
        id: 1,
        task: "Go to the Mall",
        category: "Shooping",
        completed: false,
    },
    {
        id: 2,
        task: "Read my book",
        category: "Personal",
        completed: false,
    },
    {
        id: 3,
        task: "Join the meeting",
        category: "work",
        completed: false,
    },
    {
        id: 4,
        task: "Complete coding challenge",
        category: "Education",
        completed: false,
    },
    {
        id: 5,
        task: "Get your blood test done",
        category: "Health",
        completed: false,
    },
    {
        id: 6,
        task: "Go to the gym",
        category: "Fitness",
        completed: false,
    },
    {
        id: 7,
        task: "Do the exercises from the class",
        category: "Education",
        completed: false,
    },
    {
        id: 8,
        task: "Update the purchasing excel",
        category: "Finance",
        completed: false,
    },
    {
        id: 9,
        task: "Buy groceries for the week",
        category: "Shooping",
        completed: false,
    },
    {
        id: 10,
        task: "Write in the journal",
        category: "Personal",
        completed: false,
    },
    {
        id: 11,
        task: "Send the emails",
        category: "Work",
        completed: false,
    },
    {
        id: 12,
        task: "Work on a coding side project",
        category: "Coding",
        completed: false,
    },
    {
        id: 13,
        task: "Try a new healthy recipe",
        category: "Health",
        completed: false,
    },
    {
        id: 14,
        task: "Go to market",
        category: "Shooping",
        completed: false,
    },
    {
        id: 14,
        task: "Attend a gym class",
        category: "Fitness",
        completed: false,
    },
    {
        id: 15,
        task: "Read the article about cinema",
        category: "Education",
        completed: false,
    },
    {
        id: 16,
        task: "Pay the bills",
        category: "Finance",
        completed: false,
    },
    {
        id: 17,
        task: "Buy your bithday clothes",
        category: "Shopping",
        completed: false,
    },
    {
        id: 18,
        task: "Pray the Rosary",
        category: "Personal",
        completed: false,
    },
    {
        id: 19,
        task: "Prepare agenda for team meeting",
        category: "Work",
        completed: false,
    },
    {
        id: 20,
        task: "Debug a software issue",
        category: "Coding",
        completed: false,
    },
    {
        id: 21,
        task: "Read the Bible",
        category: "Personal",
        completed: false,
    },
    {
        id: 22,
        task: "Go for a run with your friend",
        category: "Fitness",
        completed: false,
    },
    {
        id: 23,
        task: "Check the uni tasks",
        category: "Education",
        completed: false,
    },
    {
        id: 24,
        task: "Watch an espisode of the serie",
        category: "Personal",
        completed: false,
    },
    {
        id: 25,
        task: "Review investment portfolio",
        category: "Finance",
        completed: false,
    },
    {
        id: 26,
        task: "Lalalalalala",
        category: "Finance",
        completed: false,
    },
];

let selectedCategory = categories[0];

const categoriesContainer = document.querySelector(".categories");
const categoryTitle = document.querySelector(".category-title");
const totalcategoryTasks = document.querySelector(".category-tasks");
const categoryImg = document.querySelector("#category-img");
const totalTasks = document.querySelector(".totalTasks");

const calculateTotal = () => {
    const categoryTasks = tasks.filter(
        (task) => task.category.toLowerCase() === selectedCategory.title.toLowerCase()
    );
    totalcategoryTasks.innerHTML = `${categoryTasks.length} Tasks`;
    totalTasks.innerHTML = tasks.length;
};

const renderCategories = () =>{
    categoriesContainer.innerHTML = "";
    const isDark = body.classList.contains("dark-mood");
    //Aquí está, por cada objeto del arreglo categories, recorriendo todos los objetos del arreglo tasks y guardando en la variable categoryTasks los que cuyo category coincida con el title del objeto del arreglo categories que se está procesando en el bucle. 
    //El resultado va a ser un arreglo compuesto de los objetos del arreglo tasks cuyos category coincidan con el title del arreglo categories que se esté procesando en la iteración del bucle.
    categories.forEach((category) => {
        const categoryTasks = tasks.filter(
            (task) => task.category.toLowerCase() === category.title.toLowerCase()
        );

        //Creamos un div para renderizar la category
        const div = document.createElement("div");
        div.classList.add("category");
        if (isDark == true) {
            div.classList.add("dark-mood");
        }
        div.addEventListener("click", () => {
            wrapper.classList.add("show-category");
            selectedCategory = category;
            categoryTitle.innerHTML = category.title;
            const icon = isDark
            ? category.img.replace("_icon.png", "_white.png")
            : category.img;
            categoryImg.src = `assets/icons/${icon}`;
            calculateTotal();
            //Re-renderizar los tasks cuando la category cambie
            renderTasks();
        });
        const icon = isDark
        ? category.img.replace("_icon.png", "_white.png")
        : category.img;
        div.innerHTML = `
                        <div class="left">
                            <img src="assets/icons/${icon}" alt="${category.title}">
                            <div class="content">
                                <h1>${category.title}</h1>
                                <p>${categoryTasks.length} Tasks</p>
                            </div>
                        </div>
                        <div class="options">
                            <div class="toggle-btn">
                                <img src="assets/icons/menu_icon2.png" alt="menu">
                            </div>
                        </div>
        `;
        categoriesContainer.appendChild(div);
    });
};

const tasksContainer = document.querySelector(".tasks");

const renderTasks = () =>{
    tasksContainer.innerHTML = "";
    const categoryTasks = tasks.filter(
        (task) => task.category.toLowerCase() === selectedCategory.title.toLowerCase()
    );

    //Si no hay tareas para la categoría seleccionada
    if(categoryTasks.length === 0){
        tasksContainer.innerHTML = `
        <p class="no-tasks">No tasks for this category</p> 
        `
    }else{
        //Si sí hay tasks para la category seleccionada, las renderizamos
        categoryTasks.forEach((task) => {
            const div = document.createElement("div");
            div.classList.add("task-wrapper");
            const label = document.createElement("label");
            label.classList.add("task");
            label.setAttribute("for", task.id);
            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.id = task.id;
            //Aquí al checkbox le agregamos la propiedad "checked" que toma valores "true" o "false" dependiendo del valor de la propiedad completed de los miembros del arreglo tasks. Esto ayuda a manejar con el localStorage el estado del input checkbox, cuyo check se mantendrá true en caso de que se haya oprimido la checkbox a través del localStorage, y cambiará a false en caso de que se encienda la banderita del "change" con el addEventListener, y se mantendrá así también con el localStorage hasta que vuelva a cambiar de estado. Básicamente lo que controla el valor de la propiedad checked del input (y por ende los estilos de este) es el "change" que detecte el addEventListener que va guardando cada estado en el localStorage para que SOLO cambie en caso de que se detecte dicho cambio directamente en el input.
            checkbox.checked = task.completed;

            //Añadir la funcionalidad del "completed"
            //Aquí lo que hacemos es, primero encontrear entre toda la lista de miembros del arreglo tasks, el que coincida con el id de la task que estamos procesando por el momento dentro del forEach (es decir, la task de la que el estado de su checkbox se está cambiando al seleccionarlo o clickearlo), y segundo cambiar el valor de la propiedad "completed" de este miembro del arreglo tasks, de false a true o viceversa.
            checkbox.addEventListener("change", () => {
                const index = tasks.findIndex((t) => t.id === task.id);
                //Cambiamos el estado de la propiedad "completed"
                tasks[index].completed = !tasks[index].completed;
                //Guardamos en localStorage el nuevo valor de miembro del arreglo tasks
                saveLocal();
            })

            div.innerHTML = `
            <div class="delete">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 8"><path d="M3 0c-.55 0-1 .45-1 1H1c-.55 0-1 .45-1 1h7c0-.55-.45-1-1-1H5c0-.55-.45-1-1-1H3zM1 3v4.81c0 .11.08.19.19.19h4.63c.11 0 .19-.08.19-.19V3h-1v3.5c0 .28-.22.5-.5.5s-.5-.22-.5-.5V3h-1v3.5c0 .28-.22.5-.5.5s-.5-.22-.5-.5V3h-1z"/></svg>
            </div>
            `;
            label.innerHTML= `
            <span class="checkmark">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
                <path d="M 501.7142857142857 83.42857142857143 Q 512 94.85714285714286 512 109.71428571428571 L 512 109.71428571428571 L 512 109.71428571428571 Q 512 124.57142857142857 501.7142857142857 136 L 209.14285714285714 428.57142857142856 L 209.14285714285714 428.57142857142856 Q 197.71428571428572 438.85714285714283 182.85714285714286 438.85714285714283 Q 168 438.85714285714283 156.57142857142858 428.57142857142856 L 10.285714285714286 282.2857142857143 L 10.285714285714286 282.2857142857143 Q 0 270.85714285714283 0 256 Q 0 241.14285714285714 10.285714285714286 229.71428571428572 Q 21.714285714285715 219.42857142857142 36.57142857142857 219.42857142857142 Q 51.42857142857143 219.42857142857142 62.857142857142854 229.71428571428572 L 182.85714285714286 350.85714285714283 L 182.85714285714286 350.85714285714283 L 449.14285714285717 83.42857142857143 L 449.14285714285717 83.42857142857143 Q 460.57142857142856 73.14285714285714 475.42857142857144 73.14285714285714 Q 490.2857142857143 73.14285714285714 501.7142857142857 83.42857142857143 L 501.7142857142857 83.42857142857143 Z" />
                </svg>
            </span>
            <p>${task.task}</p>
            `
            label.prepend(checkbox);
            div.prepend(label);
            tasksContainer.appendChild(div);

            //Añadir la funcionalidad de borrar la task
            const deleteBtn = div.querySelector(".delete");
            deleteBtn.addEventListener("click", () => {
                const index = tasks.findIndex((t) => t.id === task.id);
                //Eliminar la task
                tasks.splice(index, 1);
                saveLocal();
                renderTasks();
            });
        });
        renderCategories();
        calculateTotal();
    };
};

//Guardar y obtener tasks de local storage
const saveLocal = () =>{
    localStorage.setItem("tasks", JSON.stringify(tasks));
};
const getLocal = () =>{
    const localTasks = JSON.parse(localStorage.getItem("tasks"))

    //Si se encontró una tasks
    if(localTasks) {
        tasks = localTasks;
    }
}

//Funcionalidad de agregar más tareas
const categorySelect = document.querySelector("#category-select");
const cancelBtn = document.querySelector(".cancel-btn");
const addBtn = document.querySelector(".add-btn");
const taskInput = document.querySelector("#task-input");

cancelBtn.addEventListener("click", toggleAddTaskForm);

addBtn.addEventListener("click", () =>{
    const task = taskInput.value;
    const category = categorySelect.value;

    if (task === ""){
        alert("Please type a task");
    }else{
        const newTask = {
            id: tasks.length + 1,
            task,
            category,
            completed: false,
        };
        tasks.push(newTask);
        taskInput.value = "";
        saveLocal();
        toggleAddTaskForm();
        renderTasks();
    };
});

//Renderizamos todas las categorías en el select
categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category.title.toLowerCase();
    option.textContent = category.title;
    categorySelect.appendChild(option);
});

getLocal();
calculateTotal();
renderTasks();