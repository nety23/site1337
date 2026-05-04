 === ЧАСТЬ 1 ЧАТ С РЕГИСТРАЦИЕЙ ===

let currentUser = null;
let messages = [];

 Загрузка сообщений из localStorage
function loadMessages() {
    const saved = localStorage.getItem('chatMessages');
    if (saved) {
        messages = JSON.parse(saved);
    } else {
         Стартовые сообщения
        messages = [
            { user 'Ученик_9А', text 'Всем привет! Как подготовиться к ОГЭ', time new Date(Date.now() - 3600000).toLocaleTimeString() },
            { user 'Отличница_9Б', text 'Привет! Я решаю варианты на Решу ОГЭ', time new Date(Date.now() - 3500000).toLocaleTimeString() }
        ];
    }
}

function saveMessages() {
    localStorage.setItem('chatMessages', JSON.stringify(messages));
}

function renderMessages() {
    const container = document.getElementById('messages');
    if (!container) return;
    
    container.innerHTML = '';
    messages.forEach(msg = {
        const msgDiv = document.createElement('div');
        msgDiv.className = 'message' + (currentUser === msg.user  ' message-own'  '');
        msgDiv.innerHTML = `
            div class=message-header
                ${escapeHtml(msg.user)}
                span class=message-time${msg.time}span
            div
            div class=message-text${escapeHtml(msg.text)}div
        `;
        container.appendChild(msgDiv);
    });
    container.scrollTop = container.scrollHeight;
}

function login() {
    const nicknameInput = document.getElementById('nickname');
    const nickname = nicknameInput.value.trim();
    const errorDiv = document.getElementById('login-error');
    
    if (nickname === '') {
        errorDiv.textContent = 'Придумай никнейм!';
        return;
    }
    if (nickname.length  20) {
        errorDiv.textContent = 'Никнейм не длиннее 20 символов';
        return;
    }
    
    currentUser = nickname;
    localStorage.setItem('chatUser', currentUser);
    
    document.getElementById('login-area').style.display = 'none';
    document.getElementById('chat-area').style.display = 'block';
    document.getElementById('current-user').textContent = currentUser;
    
    loadMessages();
    renderMessages();
}

function logout() {
    currentUser = null;
    localStorage.removeItem('chatUser');
    document.getElementById('login-area').style.display = 'block';
    document.getElementById('chat-area').style.display = 'none';
    document.getElementById('nickname').value = '';
}

function sendMessage() {
    const input = document.getElementById('message-input');
    const text = input.value.trim();
    
    if (text === '') return;
    if (!currentUser) {
        alert('Сначала войди в чат!');
        return;
    }
    
    messages.push({
        user currentUser,
        text text,
        time new Date().toLocaleTimeString()
    });
    
    saveMessages();
    renderMessages();
    input.value = '';
}

function escapeHtml(str) {
    return str.replace([&]g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '') return '&lt;';
        if (m === '') return '&gt;';
        return m;
    });
}

 Автоматический вход, если пользователь уже заходил
window.addEventListener('DOMContentLoaded', function() {
    const savedUser = localStorage.getItem('chatUser');
    if (savedUser && document.getElementById('login-area')) {
        currentUser = savedUser;
        document.getElementById('login-area').style.display = 'none';
        document.getElementById('chat-area').style.display = 'block';
        document.getElementById('current-user').textContent = currentUser;
        loadMessages();
        renderMessages();
    }
    
     Настройка кнопки Enter в чате
    const msgInput = document.getElementById('message-input');
    if (msgInput) {
        msgInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') sendMessage();
        });
    }
    
    const nicknameInput = document.getElementById('nickname');
    if (nicknameInput) {
        nicknameInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') login();
        });
    }
});

 === ЧАСТЬ 2 ЛАЙКИ ДЛЯ СТРАНИЦЫ ОБСУЖДЕНИЯ (если есть) ===
function likePost(button) {
    let countSpan = button.querySelector('.like-count');
    if (countSpan) {
        let currentCount = parseInt(countSpan.innerText);
        countSpan.innerText = currentCount + 1;
        button.style.transform = scale(1.1);
        setTimeout(() = { button.style.transform = scale(1); }, 200);
    }
}