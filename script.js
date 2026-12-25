// --- 1. Dark Mode Toggle ---
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDark);
    document.getElementById('darkModeBtn').innerText = isDark ? '☀️ Light Mode' : '🌙 Dark Mode';
}

// --- 2. Pomodoro Study Timer ---
let timeLeft = 25 * 60;
let timerInterval = null;

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    document.getElementById('timerDisplay').innerText = 
        `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

function startTimer() {
    if (timerInterval !== null) return;
    timerInterval = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            updateTimerDisplay();
        } else {
            clearInterval(timerInterval);
            timerInterval = null;
            alert("🎉 Study session poora hua! Ab 5 minute ka break lein.");
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

function resetTimer() {
    pauseTimer();
    timeLeft = 25 * 60;
    updateTimerDisplay();
}

// --- 3. SGPA to Percentage Calculator ---
function calculatePercentage() {
    const sgpa = parseFloat(document.getElementById('sgpaInput').value);
    const resultDiv = document.getElementById('sgpaResult');

    if (isNaN(sgpa) || sgpa < 0 || sgpa > 10) {
        resultDiv.style.backgroundColor = "#fee2e2";
        resultDiv.style.color = "#b91c1c";
        resultDiv.innerText = "Please 0 se 10 ke beech sahi SGPA daalein!";
        return;
    }

    const percentage = ((sgpa - 0.75) * 10).toFixed(2);
    resultDiv.style.backgroundColor = "#dcfce7";
    resultDiv.style.color = "#15803d";
    resultDiv.innerText = `Aapka Percentage: ${percentage}%`;
}

// --- 4. 75% Attendance Tracker ---
function checkAttendance() {
    const total = parseInt(document.getElementById('totalClasses').value);
    const attended = parseInt(document.getElementById('attendedClasses').value);
    const resultDiv = document.getElementById('attendanceResult');

    if (isNaN(total) || isNaN(attended) || total <= 0 || attended < 0 || attended > total) {
        resultDiv.style.backgroundColor = "#fee2e2";
        resultDiv.style.color = "#b91c1c";
        resultDiv.innerText = "Sahi numbers daalein!";
        return;
    }

    const currentPercent = ((attended / total) * 100).toFixed(2);

    if (currentPercent >= 75) {
        const canBunk = Math.floor((attended / 0.75) - total);
        resultDiv.style.backgroundColor = "#dcfce7";
        resultDiv.style.color = "#15803d";
        resultDiv.innerText = `Attendance: ${currentPercent}% ✅\nAap agle ${canBunk} lectures miss kar sakte hain.`;
    } else {
        const needed = Math.ceil((0.75 * total - attended) / 0.25);
        resultDiv.style.backgroundColor = "#fef3c7";
        resultDiv.style.color = "#b45309";
        resultDiv.innerText = `Attendance: ${currentPercent}% ⚠️\n75% ke liye lagatar ${needed} classes lagani hongi.`;
    }
}

// --- 5. Notes Search Filter ---
function filterNotes() {
    const query = document.getElementById('noteSearch').value.toLowerCase();
    const items = document.querySelectorAll('#notesList li');

    items.forEach(item => {
        const text = item.innerText.toLowerCase();
        item.style.display = text.includes(query) ? 'flex' : 'none';
    });
}

// --- 6. Exam Revision Checklist (LocalStorage) ---
window.onload = function() {
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
        document.getElementById('darkModeBtn').innerText = '☀️ Light Mode';
    }
    loadTasks();
};

function addTask() {
    const input = document.getElementById('taskInput');
    const taskText = input.value.trim();
    if (taskText === "") return;

    let tasks = JSON.parse(localStorage.getItem('studentTasks')) || [];
    tasks.push(taskText);
    localStorage.setItem('studentTasks', JSON.stringify(tasks));

    input.value = "";
    loadTasks();
}

function loadTasks() {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = "";
    let tasks = JSON.parse(localStorage.getItem('studentTasks')) || [];

    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${task}</span>
            <button class="delete-btn" onclick="deleteTask(${index})">Done</button>
        `;
        taskList.appendChild(li);
    });
}

function deleteTask(index) {
    let tasks = JSON.parse(localStorage.getItem('studentTasks')) || [];
    tasks.splice(index, 1);
    localStorage.setItem('studentTasks', JSON.stringify(tasks));
    loadTasks();
}
