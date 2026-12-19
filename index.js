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
const categories = [...new Set(equipment.map(item => item.category))];
categories.forEach(cat => {
    const option = document.createElement('option');
    option.value = cat;
    option.textContent = cat;
    categoryFilter.appendChild(option);
});
