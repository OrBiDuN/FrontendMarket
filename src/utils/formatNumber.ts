// Форматирование числа с пробелами как разделителями тысяч
export const formatNumber = (value: number): string => {
    if (value === undefined || value === null) return '';
    return new Intl.NumberFormat('ru-RU').format(value);
};

// Парсинг отформатированной строки обратно в число
export const parseFormattedNumber = (formattedValue: string): number => {
    if (!formattedValue) return 0;
    // Удаляем все пробелы и заменяем запятую на точку
    const cleanValue = formattedValue.replace(/\s/g, '').replace(',', '.');
    const number = parseFloat(cleanValue);
    return isNaN(number) ? 0 : number;
};

// Обработчик ввода с форматированием на лету
export const handleNumberInput = (
    e: React.ChangeEvent<HTMLInputElement>,
    onChange: (value: number) => void
) => {
    let rawValue = e.target.value;
    // Удаляем все не-цифры и не-точки
    const cleanValue = rawValue.replace(/[^0-9.]/g, '');
    const number = parseFloat(cleanValue);

    if (!isNaN(number)) {
        onChange(number);
    } else if (cleanValue === '') {
        onChange(0);
    }
};

// Форматирование для отображения в инпуте
export const formatForInput = (value: number): string => {
    if (value === 0) return '';
    return formatNumber(value);
};