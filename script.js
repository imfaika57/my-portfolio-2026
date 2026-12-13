const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");

let tasks = JSON.parse(localStorage.getItem("nammaTasks")) || [];

function saveTasks() {
    localStorage.setItem("nammaTasks", JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = "";
    document.getElementById("taskCount").textContent = tasks.length;
    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        const span = document.createElement("span");
        span.textContent = task.name;

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.style.flex = "0 0 auto";

        checkbox.addEventListener("change", () => {
            tasks[index].completed = checkbox.checked;
            saveTasks();
            renderTasks();
            updateDashboardSummary();
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", () => {
            tasks.splice(index, 1);
            saveTasks();
            renderTasks();
        });

        li.append(checkbox, span, deleteBtn);
        taskList.appendChild(li);
    });

    taskCount.textContent = tasks.length;
}

function addTask() {
    const name = taskInput.value.trim();

    if (name === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        name: name,
        completed: false
    });

    saveTasks();
    renderTasks();

    taskInput.value = "";
    taskInput.focus();
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        addTask();
    }
});
let expenses = JSON.parse(localStorage.getItem("lifeSyncExpenses")) || [];

function addExpense() {
    const nameInput = document.getElementById("expenseName");
    const amountInput = document.getElementById("expenseAmount");

    const name = nameInput.value.trim();
    const amount = Number(amountInput.value);

    if (name === "" || amount <= 0 || !Number.isFinite(amount)) {
        alert("Please enter a valid expense!");
        return;
    }

    expenses.push({ name, amount });

    localStorage.setItem("lifeSyncExpenses", JSON.stringify(expenses));

    nameInput.value = "";
    amountInput.value = "";

    displayExpenses();
}

function displayExpenses() {
    const list = document.getElementById("expenseList");
    const total = document.getElementById("totalExpense");

    if (!list || !total) return;

    list.innerHTML = "";
    let totalAmount = 0;

    expenses.forEach(function(expense) {
        totalAmount += expense.amount;

        const item = document.createElement("li");
        item.textContent = expense.name + " - Rs. " + expense.amount;

        list.appendChild(item);
    });

    total.textContent = totalAmount.toLocaleString();
}

displayExpenses();

let studyTasks = JSON.parse(localStorage.getItem("lifeSyncStudyTasks")) || [];

function addStudyTask() {
    const subject = document.getElementById("subjectName").value.trim();
    const task = document.getElementById("studyTask").value.trim();
    const date = document.getElementById("studyDate").value;

    if (subject === "" || task === "") {
        alert("Please enter subject and study task!");
        return;
    }

    studyTasks.push({
        subject: subject,
        task: task,
        date: date,
        completed: false
    });

    localStorage.setItem("lifeSyncStudyTasks", JSON.stringify(studyTasks));

    document.getElementById("subjectName").value = "";
    document.getElementById("studyTask").value = "";
    document.getElementById("studyDate").value = "";

    displayStudyTasks();
}

function displayStudyTasks() {
    const list = document.getElementById("studyList");
    if (!list) return;

    list.innerHTML = "";

    studyTasks.forEach(function(item, index) {
        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = item.completed;

        checkbox.addEventListener("change", function() {
            studyTasks[index].completed = checkbox.checked;
            localStorage.setItem("lifeSyncStudyTasks", JSON.stringify(studyTasks));
            displayStudyTasks();
        });

        const text = document.createElement("span");
        text.textContent = item.subject + " - " + item.task +
            (item.date ? " (Due: " + item.date + ")" : "");

        if (item.completed) {
            text.style.textDecoration = "line-through";
        }

        li.appendChild(checkbox);
        li.appendChild(text);
        list.appendChild(li);
    });
}

displayStudyTasks();

let myNotes = JSON.parse(localStorage.getItem("lifeSyncNotes")) || [];

function addNote() {
    const title = document.getElementById("noteTitle").value.trim();
    const content = document.getElementById("noteContent").value.trim();

    if (title === "" || content === "") {
        alert("Please enter note title and content!");
        return;
    }

    myNotes.push({ title, content });

    localStorage.setItem("lifeSyncNotes", JSON.stringify(myNotes));

    document.getElementById("noteTitle").value = "";
    document.getElementById("noteContent").value = "";

    displayNotes();
}

function displayNotes() {
    const list = document.getElementById("notesList");
    if (!list) return;

    list.innerHTML = "";

    myNotes.forEach(function(note, index) {
        const li = document.createElement("li");

        const heading = document.createElement("strong");
        heading.textContent = note.title;

        const paragraph = document.createElement("p");
        paragraph.textContent = note.content;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            myNotes.splice(index, 1);
            localStorage.setItem("lifeSyncNotes", JSON.stringify(myNotes));
            displayNotes();
        });

        li.appendChild(heading);
        li.appendChild(paragraph);
        li.appendChild(deleteButton);

        list.appendChild(li);
    });
}

displayNotes();

const motivations = [
    {
        quote: "Believe in Yourself! 🌟",
        message: "You are capable of achieving great things."
    },
    {
        quote: "Never Give Up! 💪",
        message: "Every failure is a step towards success."
    },
    {
        quote: "Dream Big! ✨",
        message: "Your dreams are worth working for."
    },
    {
        quote: "Stay Positive! 🌈",
        message: "A positive mind creates a positive life."
    },
    {
        quote: "Small Steps Matter! ❤️",
        message: "Little progress every day leads to big results."
    }
];

function newMotivation() {
    const randomIndex = Math.floor(Math.random() * motivations.length);

    document.getElementById("motivationQuote").textContent =
        motivations[randomIndex].quote;

    document.getElementById("motivationMessage").textContent =
        motivations[randomIndex].message;
}

newMotivation();

let currentLanguage = "en";

function toggleLanguage() {
    currentLanguage = currentLanguage === "en" ? "ta" : "en";

    const tamil = currentLanguage === "ta";

    document.getElementById("languageButton").textContent =
        tamil ? "English" : "தமிழ்";

    const translations = {
        "My Expenses": "எனது செலவுகள்",
        "Study Planner": "படிப்பு திட்டம்",
        "Personal Notes": "தனிப்பட்ட குறிப்புகள்",
        "Daily Motivation": "தினசரி ஊக்கம்"
    };

    document.querySelectorAll(".card h2").forEach(function(heading) {
        const englishText = heading.dataset.english || heading.textContent.trim();
        heading.dataset.english = englishText;
        heading.textContent = tamil
            ? (translations[englishText] || englishText)
            : englishText;
    });

    document.getElementById("expenseName").placeholder =
        tamil ? "செலவு பெயர்" : "Expense name";

    document.getElementById("expenseAmount").placeholder =
        tamil ? "தொகை (ரூபாய்)" : "Amount (Rs.)";

    document.getElementById("subjectName").placeholder =
        tamil ? "பாடத்தின் பெயர்" : "Subject name";

    document.getElementById("studyTask").placeholder =
        tamil ? "படிக்க வேண்டியது" : "What to study?";

    document.getElementById("noteTitle").placeholder =
        tamil ? "குறிப்பின் தலைப்பு" : "Note title";

    document.getElementById("noteContent").placeholder =
        tamil ? "உங்கள் குறிப்புகளை எழுதுங்கள்..." : "Write your notes here...";
}

function updateDashboardSummary() {
    const taskCount = tasks.length;

    const expenseTotal = expenses.reduce(function(sum, item) {
        return sum + item.amount;
    }, 0);

    document.getElementById("taskCount").textContent = taskCount;

    document.getElementById("expenseSummary").textContent =
        "Rs. " + expenseTotal.toLocaleString();

    document.getElementById("studyCount").textContent =
        studyTasks.length;

    document.getElementById("noteCount").textContent =
        myNotes.length;
}

updateDashboardSummary();

renderTasks();