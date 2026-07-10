(function() {
    const display = document.querySelector('.calc__display');
    const buttons = document.querySelectorAll('.calc__button');

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const value = button.textContent;

            if (value === 'C') {
                display.value = '';
            } else if (value === '←') {
                display.value = display.value.slice(0, -1);
            } else if (value === '=') {
                try {
                    display.value = eval(display.value);
                } catch (error) {
                    display.value = 'Ошибка';
                }
            } else {
                display.value += value;
            }
        });
    });

    document.addEventListener('keydown', event => {
        const value = event.key;

        if (value >= '0' && value <= '9') {
            display.value += value;
        } else if (value === '+' || value === '-' || value === '*' || value === '/') {
            display.value += value;
        } else if (value === 'Enter') {
            try {
                display.value = eval(display.value);
            } catch (error) {
                display.value = 'Ошибка';
            }
        } else if (value === 'Backspace') {
            display.value = display.value.slice(0, -1);
        }
    });
})();