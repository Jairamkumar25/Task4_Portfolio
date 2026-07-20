let taskInput = document.getElementById("taskInput");
let addTaskBtn = document.getElementById("addTaskBtn");
let taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

displayTasks();

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(event){

    if(event.key === "Enter"){

        addTask();

    }

});

function addTask(){

    let task = taskInput.value.trim();

    if(task === ""){

        alert("Please enter a task.");

        return;

    }

    if(tasks.includes(task)){

        alert("Task already exists.");

        return;

    }

    tasks.push(task);

    saveTasks();

    displayTasks();

    taskInput.value = "";

    taskInput.focus();

}

function displayTasks(){

    taskList.innerHTML = "";

    tasks.forEach(function(task,index){

        let li = document.createElement("li");

        li.innerHTML = `
            <span>${task}</span>
            <button onclick="deleteTask(${index})">
                Delete
            </button>
        `;

        taskList.appendChild(li);

    });

}

function deleteTask(index){

    tasks.splice(index,1);

    saveTasks();

    displayTasks();

}

function saveTasks(){

    localStorage.setItem("tasks",JSON.stringify(tasks));

}

const products = [

    {
        name:"Laptop",
        category:"Electronics",
        price:55000,
        image:"images/laptop.jpg"
    },

    {
        name:"Smartphone",
        category:"Electronics",
        price:25000,
        image:"images/phone.jpg"
    },

    {
        name:"Headphones",
        category:"Accessories",
        price:2500,
        image:"images/hphones.jpg"
    },

    {
        name:"Smart Watch",
        category:"Accessories",
        price:5000,
        image:"images/smartw.jpg"
    },

    {
        name:"Keyboard",
        category:"Accessories",
        price:1800,
        image:"images/keyboard.jpg"
    },

    {
        name:"Mouse",
        category:"Accessories",
        price:1200,
        image:"images/mouse.jpg"
    },

    {
        name:"Monitor",
        category:"Electronics",
        price:12000,
        image:"images/monitor.jpg"
    },

    {
        name:"Speaker",
        category:"Electronics",
        price:3500,
        image:"images/speaker.jpg"
    }

];

const productContainer = document.getElementById("productContainer");
const searchBox = document.getElementById("searchBox");
const sortProducts = document.getElementById("sortProducts");

displayProducts(products);

function displayProducts(productArray){

    productContainer.innerHTML = "";

    productArray.forEach(function(product){

        productContainer.innerHTML += `

        <div class="product-card">

            <img src="${product.image}" alt="${product.name}">

            <h3>${product.name}</h3>

            <p>${product.category}</p>

            <p class="price">₹${product.price}</p>

        </div>

        `;

    });

}

searchBox.addEventListener("input",function(){

    let keyword = searchBox.value.toLowerCase();

    let filtered = products.filter(function(product){

        return product.name.toLowerCase().includes(keyword);

    });

    displayProducts(filtered);

});

sortProducts.addEventListener("change",function(){

    let sorted = [...products];

    if(sortProducts.value === "low"){

        sorted.sort(function(a,b){

            return a.price - b.price;

        });

    }

    else if(sortProducts.value === "high"){

        sorted.sort(function(a,b){

            return b.price - a.price;

        });

    }

    displayProducts(sorted);

});
