import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Русский язык
const ru = {
    translation: {
        common: {
            dashboard: 'Дашборд',
            products: 'Товары',
            loans: 'Кредиты',
            profile: 'Профиль',
            settings: 'Настройки',
            logout: 'Выйти',
            save: 'Сохранить',
            cancel: 'Отмена',
            delete: 'Удалить',
            edit: 'Редактировать',
            add: 'Добавить',
            close: 'Закрыть',
            language: 'Язык',
            russian: 'Русский',
            english: 'English',
            loading: 'Загрузка...',
            creating: 'Создание...',
            create: 'Создать',
            error: 'Ошибка',
            noData: 'Нет данных',
            success: 'Успех'
        },
        dashboard: {
            title: 'Дашборд',
            subtitle: 'Обзор вашего бизнеса',
            inventoryValue: 'Стоимость инвентаря',
            totalProducts: 'Всего товаров',
            activeLoans: 'Активных кредитов',
            totalDebt: 'Общий долг',
            recentActivity: 'Недавняя активность',
            quickActions: 'Быстрые действия'
        },
        products: {
            title: 'Товары',
            subtitle: 'Управление инвентарем',
            addProduct: 'Добавить товар',
            name: 'Название',
            namePlaceholder: 'Введите название товара',
            category: 'Категория',
            categoryPlaceholder: 'Введите категорию',
            quantity: 'Количество',
            buyPrice: 'Цена покупки',
            sellPrice: 'Цена продажи',
            profit: 'Прибыль',
            actions: 'Действия',
            noProducts: 'Нет товаров. Создайте первый товар!',
            description: 'Описание',
            descriptionPlaceholder: 'Введите описание (необязательно)',
            nameRequired: 'Название товара обязательно',
            pricesRequired: 'Цены должны быть больше 0',
            priceInvalid: 'Цена продажи должна быть больше цены покупки',
            quantityNegative: 'Количество не может быть отрицательным',
            confirmDelete: 'Вы уверены, что хотите удалить "{{name}}"?'
        },
        loans: {
            title: 'Кредиты',
            subtitle: 'Управление кредитами клиентов',
            newLoan: 'Новый кредит',
            client: 'Клиент',
            clientNickname: 'Никнейм клиента',
            clientPlaceholder: 'Введите никнейм клиента',
            loanAmount: 'Сумма кредита',
            LoanPlaceHolder: 'Введите сумму кредита',
            startSum: 'Начальная сумма',
            currentSum: 'Текущая сумма',
            currentDebt: 'Текущий долг',
            dailyPercent: 'Дневной %',
            status: 'Статус',
            active: 'Активный',
            closed: 'Закрыт',
            created: 'Создан',
            actions: 'Действия',
            payment: 'Платеж',
            paymentAmount: 'Сумма платежа',
            amountPlaceholder: 'Введите сумму',
            processPayment: 'Внести платеж',
            makePayment: 'Внести платеж',
            close: 'Закрыть',
            history: 'История',
            historyTitle: 'История кредита',
            noLoans: 'Нет кредитов. Создайте первый кредит!',
            totalActiveLoans: 'Активных кредитов',
            totalDebt: 'Общий долг',
            closedLoans: 'Закрытых кредитов',
            interestAuto: 'Проценты будут начисляться автоматически ежедневно',
            createLoan: 'Создать кредит',
            fillRequired: 'Пожалуйста, заполните все обязательные поля',
            validAmount: 'Пожалуйста, введите корректную сумму',
            confirmClose: 'Вы уверены, что хотите закрыть кредит для {{name}}?',
            increaseLoan: 'Увеличить кредит',
            additionalAmount: 'Дополнительная сумма',
            currentLoanAmount: 'Текущая сумма кредита',
            increaseLoanTitle: 'Увеличение суммы кредита',
            // История операций
            LoanCreated: 'Кредит создан',
            InterestAdded: 'Начислены проценты',
            PaymentMade: 'Внесён платёж',
            RateChanged: 'Изменена ставка',
            LoanClosed: 'Кредит закрыт',
            LoanIncreased: 'Кредит увеличен',
            TotalPaid: 'Всего оплачено',
            TotalInterest: 'Всего процентов',
            Balanceafter: 'Баланс после',
            RoundedUp: 'Округление вверх'
        },
        settings: {
            title: 'Настройки',
            subtitle: 'Управление настройками приложения',
            appearance: 'Внешний вид',
            language: 'Язык интерфейса',
            selectLanguage: 'Выберите язык'
        },
        auth: {
            login: 'Вход',
            enterApiKey: 'Введите ваш API ключ',
            apiKey: 'API Ключ',
            loginButton: 'Войти',
            noKey: 'Нет API ключа? Обратитесь к администратору',
            defaultKey: 'Ключ администратора по умолчанию: NR_ADMIN_2026_MASTER_KEY'
        }
    }
};

// Английский язык
const en = {
    translation: {
        common: {
            dashboard: 'Dashboard',
            products: 'Products',
            loans: 'Loans',
            profile: 'Profile',
            settings: 'Settings',
            logout: 'Logout',
            save: 'Save',
            cancel: 'Cancel',
            delete: 'Delete',
            edit: 'Edit',
            add: 'Add',
            close: 'Close',
            language: 'Language',
            russian: 'Russian',
            english: 'English',
            loading: 'Loading...',
            creating: 'Creating...',
            create: 'Create',
            error: 'Error',
            noData: 'No data',
            success: 'Success'
        },
        dashboard: {
            title: 'Dashboard',
            subtitle: 'Your business overview',
            inventoryValue: 'Inventory Value',
            totalProducts: 'Total Products',
            activeLoans: 'Active Loans',
            totalDebt: 'Total Debt',
            recentActivity: 'Recent Activity',
            quickActions: 'Quick Actions'
        },
        products: {
            title: 'Products',
            subtitle: 'Manage your inventory',
            addProduct: 'Add Product',
            name: 'Name',
            namePlaceholder: 'Enter product name',
            category: 'Category',
            categoryPlaceholder: 'Enter category',
            quantity: 'Quantity',
            buyPrice: 'Buy Price',
            sellPrice: 'Sell Price',
            profit: 'Profit',
            actions: 'Actions',
            noProducts: 'No products yet. Create your first product!',
            description: 'Description',
            descriptionPlaceholder: 'Enter description (optional)',
            nameRequired: 'Product name is required',
            pricesRequired: 'Prices must be greater than 0',
            priceInvalid: 'Sell price must be greater than buy price',
            quantityNegative: 'Quantity cannot be negative',
            confirmDelete: 'Are you sure you want to delete "{{name}}"?'
        },
        loans: {
            title: 'Loans',
            subtitle: 'Manage client loans',
            newLoan: 'New Loan',
            client: 'Client',
            clientNickname: 'Client Nickname',
            clientPlaceholder: 'Enter client nickname',
            loanAmount: 'Loan Amount',
            LoanPlaceHolder: 'Enter loan amount',
            startSum: 'Start Sum',
            currentSum: 'Current Sum',
            currentDebt: 'Current Debt',
            dailyPercent: 'Daily %',
            status: 'Status',
            active: 'Active',
            closed: 'Closed',
            created: 'Created',
            actions: 'Actions',
            payment: 'Payment',
            paymentAmount: 'Payment Amount',
            amountPlaceholder: 'Enter amount',
            processPayment: 'Process Payment',
            makePayment: 'Make Payment',
            close: 'Close',
            history: 'History',
            historyTitle: 'Loan History',
            noLoans: 'No loans yet. Create your first loan!',
            totalActiveLoans: 'Active Loans',
            totalDebt: 'Total Debt',
            closedLoans: 'Closed Loans',
            interestAuto: 'Interest will be calculated automatically daily',
            createLoan: 'Create Loan',
            fillRequired: 'Please fill all required fields',
            validAmount: 'Please enter a valid amount',
            confirmClose: 'Are you sure you want to close loan for {{name}}?',
            increaseLoan: 'Increase Loan',
            additionalAmount: 'Additional Amount',
            currentLoanAmount: 'Current Loan Amount',
            increaseLoanTitle: 'Increase Loan Amount',
            // Operation history
            LoanCreated: 'Loan Created',
            InterestAdded: 'Interest Added',
            PaymentMade: 'Payment Made',
            RateChanged: 'Rate Changed',
            LoanClosed: 'Loan Closed',
            LoanIncreased: 'Loan Increased',
            TotalPaid: 'Total Paid',
            TotalInterest: 'Total Interest',
            Balanceafter: 'Balance after',
            RoundedUp: 'Rounded Up'
        },
        settings: {
            title: 'Settings',
            subtitle: 'Manage application settings',
            appearance: 'Appearance',
            language: 'Interface Language',
            selectLanguage: 'Select language'
        },
        auth: {
            login: 'Login',
            enterApiKey: 'Enter your API key',
            apiKey: 'API Key',
            loginButton: 'Login',
            noKey: "Don't have an API key? Contact your administrator",
            defaultKey: 'Default admin key: NR_ADMIN_2026_MASTER_KEY'
        }
    }
};

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
        resources: {
            ru,
            en
        },
        fallbackLng: 'ru',
        debug: true,
        interpolation: {
            escapeValue: false
        }
    });

export default i18n;