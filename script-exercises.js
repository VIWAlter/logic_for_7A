const correctAnswers = {
    1: "0",
    2: "0",
    3: "1",
    4: "0",
    5: "0",
    6: "0",
    7: "0",
    8: "0",
    9: "A1B1",
    10: "A0B0",
    11: "1",
    12: "1",
    13: "8",
    14: "AND",
    15: "notA_and_notB",
    16: "4",
    17: "A1B1C0",
    18: "notA_and_B",
    19: "child_or_pensioner",
    20: "both_same",
    21: "1"
};

const explanations = {
    1: "Правильно! Операция И дает истину только когда ОБА высказывания истинны. Здесь А=1, Б=0, поэтому результат 0.",
    2: "Правильно! Отрицание меняет значение на противоположное. Истина становится ложью.",
    3: "Правильно! Операция ИЛИ дает истину когда ХОТЯ БЫ одно высказывание истинно. Здесь оба истинны.",
    4: "Правильно! Для операции И нужны две истины. Здесь А=0, поэтому результат 0.",
    5: "Правильно! Операция ИЛИ ложна только когда ОБА высказывания ложны. Здесь А=0 и Б=0, поэтому результат 0.",
    6: "Правильно! Сначала НЕ(А) = 0, затем 0 И 0 = 0.",
    7: "Правильно! А=0, НЕ(Б)=0, поэтому 0 ИЛИ 0 = 0.",
    8: "Правильно! (1 И 0) = 0, (0 И 1) = 0, поэтому 0 ИЛИ 0 = 0.",
    9: "Правильно! Операция И истинна только когда А=1 и В=1.",
    10: "Правильно! ИЛИ ложно только когда оба операнда ложны.",
    11: "Правильно! Двойное отрицание возвращает исходное значение.",
    12: "Правильно! А И Б = 0 (поскольку Б ложно), НЕ(0) = 1.",
    13: "Правильно! Для n переменных в таблице истинности 2ⁿ строк. 2³ = 8.",
    14: "Правильно! Операция И (AND) требует истинности всех операндов.",
    15: "Правильно! Это один из законов де Моргана: НЕ(А ИЛИ В) = НЕ(А) И НЕ(В).",
    16: "Правильно! Это выражение описывает эквивалентность и истинно во всех 4 случаях.",
    17: "Правильно! Выражение истинно когда (А ИЛИ В)=1 и С=0.",
    18: "Правильно! По закону де Моргана: НЕ(А ИЛИ НЕ(В)) = НЕ(А) И НЕ(НЕ(В)) = НЕ(А) И В.",
    19: "Правильно! Используется ИЛИ, так как подходит любая из категорий.",
    20: "Правильно! Эквивалентность истинна когда значения одинаковы.",
    21: "Правильно! (1 И 1) = 1, (0 И 0) = 0, 1 ИЛИ 0 = 1."
};

const wrongExplanations = {
    1: "Нет! Операция И дает истину только когда ОБА высказывания истинны. Здесь А=1, Б=0, поэтому результат 0.",
    2: "Нет! Отрицание меняет значение на противоположное. Истина становится ложью, поэтому НЕ(истина) = ложь.",
    3: "Нет! Операция ИЛИ дает истину когда ХОТЯ БЫ одно высказывание истинно. Здесь оба истинны, поэтому результат 1.",
    4: "Нет! Для операции И нужны две истины. Здесь А=0 (ложь), поэтому результат 0.",
    5: "Нет! Операция ИЛИ ложна только когда ОБА высказывания ложны. Здесь так и есть, поэтому результат 0.",
    6: "Нет! Сначала НЕ(А) = 0, затем 0 И 0 = 0.",
    7: "Нет! А=0, НЕ(Б)=0, поэтому 0 ИЛИ 0 = 0.",
    8: "Нет! (1 И 0) = 0, (0 И 1) = 0, поэтому 0 ИЛИ 0 = 0.",
    9: "Нет! Вспомни: операция И истинна только когда ОБА значения истинны.",
    10: "Нет! ИЛИ ложно только когда оба операнда ложны. Во всех остальных случаях - истинно.",
    11: "Нет! Двойное отрицание возвращает исходное значение: НЕ(НЕ(1)) = 1.",
    12: "Нет! А И Б = 0 (поскольку Б ложно), НЕ(0) = 1.",
    13: "Нет! Для n переменных в таблице истинности 2ⁿ строк. 2³ = 8.",
    14: "Нет! Операция И (AND) требует истинности всех операндов. ИЛИ дает истину когда хотя бы один истинен.",
    15: "Нет! Это закон де Моргана: НЕ(А ИЛИ В) = НЕ(А) И НЕ(В).",
    16: "Нет! Это выражение эквивалентности, оно истинно во всех 4 случаях таблицы истинности.",
    17: "Нет! Выражение истинно когда (А ИЛИ В)=1 и С=0.",
    18: "Нет! Примени закон де Моргана: НЕ(А ИЛИ НЕ(В)) = НЕ(А) И В.",
    19: "Нет! Для бесплатного билета подходит ЛЮБАЯ из категорий, поэтому используется ИЛИ.",
    20: "Нет! Эквивалентность истинна когда значения ОДИНАКОВЫ (оба 0 или оба 1).",
    21: "Нет! (1 И 1) = 1, (0 И 0) = 0, 1 ИЛИ 0 = 1."
};

let userProgress = {
    completed: 0,
    answers: {}
};

function loadProgress() {
    const saved = localStorage.getItem('logicExercisesProgress');
    if (saved) {
        userProgress = JSON.parse(saved);
        updateProgressBar();
        updateAllStatuses();
        disableAnsweredQuestions();
    }
}

function saveProgress() {
    localStorage.setItem('logicExercisesProgress', JSON.stringify(userProgress));
}

function updateProgressBar() {
    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');
    const totalExercises = Object.keys(correctAnswers).length;
    const percentage = (userProgress.completed / totalExercises) * 100;
    
    progressFill.style.width = `${percentage}%`;
    progressText.textContent = `${userProgress.completed}/${totalExercises} выполнено`;
}

function updateAllStatuses() {
    for (let id in userProgress.answers) {
        updateExerciseStatus(parseInt(id), userProgress.answers[id]);
    }
}

function updateExerciseStatus(id, isCorrect) {
    const statusElement = document.getElementById(`status-${id}`);
    const selectElement = document.getElementById(`answer-${id}`);
    const buttonElement = selectElement?.nextElementSibling;
    
    if (statusElement) {
        statusElement.textContent = isCorrect ? '✓ Верно' : '✗ Неверно';
        statusElement.className = `exercise-status ${isCorrect ? 'status-correct' : 'status-incorrect'}`;
    }
    
    if (selectElement) {
        selectElement.disabled = true;
        selectElement.style.opacity = '0.7';
        selectElement.style.cursor = 'not-allowed';
    }
    
    if (buttonElement) {
        buttonElement.disabled = true;
        buttonElement.textContent = isCorrect ? '✓ Ответ дан' : '✗ Ответ дан';
        buttonElement.style.opacity = '0.7';
        buttonElement.style.cursor = 'not-allowed';
        buttonElement.style.background = isCorrect ? '#48bb78' : '#f56565';
    }
}

function disableAnsweredQuestions() {
    for (let id in userProgress.answers) {
        const selectElement = document.getElementById(`answer-${id}`);
        const buttonElement = selectElement?.nextElementSibling;
        const isCorrect = userProgress.answers[id];
        
        if (selectElement) {
            selectElement.disabled = true;
            selectElement.style.opacity = '0.7';
            selectElement.style.cursor = 'not-allowed';
        }
        
        if (buttonElement) {
            buttonElement.disabled = true;
            buttonElement.textContent = isCorrect ? '✓ Ответ дан' : '✗ Ответ дан';
            buttonElement.style.opacity = '0.7';
            buttonElement.style.cursor = 'not-allowed';
            buttonElement.style.background = isCorrect ? '#48bb78' : '#f56565';
        }
    }
}

function checkAnswer(exerciseId) {
    const selectElement = document.getElementById(`answer-${exerciseId}`);
    const buttonElement = selectElement.nextElementSibling;
    const feedbackElement = document.getElementById(`feedback-${exerciseId}`);
    const userAnswer = selectElement.value;
    
    if (!userAnswer) {
        alert('Пожалуйста, выберите ответ!');
        return;
    }
    
    if (userProgress.answers[exerciseId] !== undefined) {
        alert('Вы уже ответили на этот вопрос!');
        return;
    }
    
    const isCorrect = userAnswer === correctAnswers[exerciseId];
    const explanation = isCorrect ? explanations[exerciseId] : wrongExplanations[exerciseId];
    
    feedbackElement.innerHTML = `
        <strong>${isCorrect ? 'Да' : 'Нет'}!</strong> ${explanation}
    `;
    feedbackElement.className = `exercise-feedback ${isCorrect ? 'feedback-correct' : 'feedback-incorrect'}`;
    
    userProgress.answers[exerciseId] = isCorrect;
    if (isCorrect) {
        userProgress.completed++;
    }
    saveProgress();
    updateProgressBar();
    
    selectElement.disabled = true;
    selectElement.style.opacity = '0.7';
    selectElement.style.cursor = 'not-allowed';
    
    buttonElement.disabled = true;
    buttonElement.textContent = isCorrect ? '✓ Ответ дан' : '✗ Ответ дан';
    buttonElement.style.opacity = '0.7';
    buttonElement.style.cursor = 'not-allowed';
    buttonElement.style.background = isCorrect ? '#48bb78' : '#f56565';
    
    updateExerciseStatus(exerciseId, isCorrect);
    
    const card = document.querySelector(`[data-id="${exerciseId}"]`);
    card.style.transform = 'scale(1.02)';
    setTimeout(() => {
        card.style.transform = 'scale(1)';
    }, 200);
}

function showLevel(level) {
    document.querySelectorAll('.level-section').forEach(section => {
        section.classList.remove('active');
    });
    
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    document.getElementById(`${level}-level`).classList.add('active');
    event.target.classList.add('active');
}

function resetProgress() {
    if (confirm('Вы уверены, что хотите сбросить весь прогресс? Все ваши ответы будут удалены.')) {
        userProgress = {
            completed: 0,
            answers: {}
        };
        saveProgress();
        updateProgressBar();
        
        for (let id in correctAnswers) {
            const statusElement = document.getElementById(`status-${id}`);
            const feedbackElement = document.getElementById(`feedback-${id}`);
            const selectElement = document.getElementById(`answer-${id}`);
            const buttonElement = selectElement?.nextElementSibling;
            
            if (statusElement) {
                statusElement.textContent = '';
                statusElement.className = 'exercise-status';
            }
            if (feedbackElement) {
                feedbackElement.style.display = 'none';
                feedbackElement.className = 'exercise-feedback';
                feedbackElement.innerHTML = '';
            }
            if (selectElement) {
                selectElement.value = '';
                selectElement.disabled = false;
                selectElement.style.opacity = '1';
                selectElement.style.cursor = 'default';
            }
            if (buttonElement) {
                buttonElement.disabled = false;
                buttonElement.textContent = 'Проверить';
                buttonElement.style.opacity = '1';
                buttonElement.style.cursor = 'pointer';
                buttonElement.style.background = '#4299e1';
            }
        }
        
        alert('Прогресс сброшен! Теперь вы можете пройти задания заново.');
    }
}

document.addEventListener('keydown', function(e) {
    if (e.ctrlKey || e.metaKey) {
        switch(e.key) {
            case '1':
                e.preventDefault();
                showLevel('basic');
                break;
            case '2':
                e.preventDefault();
                showLevel('intermediate');
                break;
            case '3':
                e.preventDefault();
                showLevel('advanced');
                break;
        }
    }
});

document.addEventListener('DOMContentLoaded', function() {
    loadProgress();
    
    document.querySelectorAll('select').forEach(select => {
        select.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && !this.disabled) {
                const exerciseId = this.id.split('-')[1];
                checkAnswer(parseInt(exerciseId));
            }
        });
    });
});