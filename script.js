document.addEventListener('DOMContentLoaded', function() {
    updateNotExample();
    updateAndExample();
    updateOrExample();
});

function updateNotExample() {
    const input = document.getElementById('not-input');
    const result = document.getElementById('not-result');
    const statement = input.value.trim() || 'Я дома';
    
    result.innerHTML = `НЕ(А): "<strong>${statement}</strong>" → "<strong>НЕ ${statement}</strong>"`;
    animateResult(result);
}

function updateAndExample() {
    const inputA = document.getElementById('and-a');
    const inputB = document.getElementById('and-b');
    const result = document.getElementById('and-result');
    
    const statementA = inputA.value.trim() || 'Высказывание А';
    const statementB = inputB.value.trim() || 'Высказывание Б';
    
    result.innerHTML = `"<strong>${statementA}</strong> И <strong>${statementB}</strong>"`;
    animateResult(result);
}

function updateOrExample() {
    const inputA = document.getElementById('or-a');
    const inputB = document.getElementById('or-b');
    const result = document.getElementById('or-result');
    
    const statementA = inputA.value.trim() || 'Высказывание А';
    const statementB = inputB.value.trim() || 'Высказывание Б';
    
    result.innerHTML = `"<strong>${statementA}</strong> ИЛИ <strong>${statementB}</strong>"`;
    animateResult(result);
}

function animateResult(element) {
    element.style.transform = 'scale(0.95)';
    element.style.opacity = '0.8';
    
    setTimeout(() => {
        element.style.transform = 'scale(1)';
        element.style.opacity = '1';
    }, 150);
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

document.querySelectorAll('tr').forEach(row => {
    row.addEventListener('mouseenter', function() {
        this.style.backgroundColor = 'rgba(255, 255, 255, 0.3)';
    });
    
    row.addEventListener('mouseleave', function() {
        this.style.backgroundColor = '';
    });
});

document.querySelectorAll('input[type="text"]').forEach(input => {
    input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const card = this.closest('.card');
            if (card.id === 'not-operation') {
                updateNotExample();
            } else if (card.id === 'and-operation') {
                updateAndExample();
            } else if (card.id === 'or-operation') {
                updateOrExample();
            }
        }
    });
});