// Получаем элементы DOM
const counterElement = document.getElementById('counter');
const speedPlusButton = document.getElementById('speedPlus');
const speedMinusButton = document.getElementById('speedMinus');
const resetButton = document.getElementById('reset');
const body = document.body;

// Функция для сброса к исходному состоянию
function resetToDefault() {
    body.style.backgroundColor = '#808080'; // Серый фон
    counterElement.style.color = '#000000'; // Черный текст
}

// Обработчик для кнопки Speed +
speedPlusButton.addEventListener('click', function() {
    body.style.backgroundColor = '#90EE90'; // Светло-зеленый фон
    counterElement.style.color = '#FFB6C1'; // Светло-красный текст
});

// Обработчик для кнопки Speed -
speedMinusButton.addEventListener('click', function() {
    body.style.backgroundColor = '#FFB6C1'; // Светло-красный фон
    counterElement.style.color = '#90EE90'; // Светло-зеленый текст
});

// Обработчик для кнопки Reset
resetButton.addEventListener('click', resetToDefault);

// Инициализация начального состояния
resetToDefault();