const equipment = [
    {
        name: "Проектор Epson",
        code: "P-101",
        category: "Техника для съёмки",
        inStock: true,
        description: "Яркий проектор для презентаций и кинопоказов."
    },
    {
        name: "Микшерный пульт",
        code: "A-205",
        category: "Звук и студия",
        inStock: false,
        description: "8-канальный пульт для студийной записи."
    },
    {
        name: "Фотоаппарат Canon",
        code: "C-310",
        category: "Техника для сьемки",
        inStock: true,
        description: "Зеркальный фотоаппарат с обьективом 18-55мм."
    },
    {
        name: "Радиосистема Sennheiser",
        code: "A-124",
        category: "Звук и студия",
        inStock: true,
        description: "Беспроводная петличная система для интервью."
    },
    {
        name: "Монитор LG",
        code: "L-400",
        category: "Компьютерная техника",
        inStock: false,
        description: "27-дюймовый IPS монитор для монтажа и работы."
    },
];
const categoryFilter = document.getElementById('category-filter');
const inStockFilter = document.getElementById('in-stock-filter');
const catalogEl = document.getElementById('catalog');
const showNamesBtn = document.getElementById('show-names-btn');
const namesOutput = document.getElementById('names-output');
const codeInput = document.getElementById('code-input');
const searchBtn = document.getElementById('search-btn');
const searchOutput = document.getElementById('search-output');