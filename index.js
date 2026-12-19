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
const inStockFilter = document.getElementById('in-stock-filter');

function getFilteredItems() {
    const selectedCategory = categoryFilter.value;
    const onlyInStock = inStockFilter.checked;

    return equipment.filter(item => {
        const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
        const matchesStock = !onlyInStock || item.inStock;
        return matchesCategory && matchesStock;
    });
}

function updateCatalog() {
    renderCatalog(getFilteredItems());
}

categoryFilter.addEventListener('change', updateCatalog);
inStockFilter.addEventListener('change', updateCatalog);
const showNamesBtn = document.getElementById('show-names-btn');
const namesOutput = document.getElementById('names-output');

showNamesBtn.addEventListener('click', () => {
    const filtered = getFilteredItems();

    if (filtered.length === 0) {
        namesOutput.textContent = 'Оборудование не найдено';
        return;
    }

    const names = filtered.map(item => item.name);
    namesOutput.textContent = names.join(', ');
});
const codeInput = document.getElementById('code-input');
const searchBtn = document.getElementById('search-btn');
const searchOutput = document.getElementById('search-output');

searchBtn.addEventListener('click', () => {
    const code = codeInput.value.trim().toLowerCase();

    const found = equipment.find(item => item.code.toLowerCase() === code);

    if (!found) {
        searchOutput.textContent = 'Предмет с таким кодом не найден';
        return;
    }

    searchOutput.innerHTML = `
<strong>${found.name}</strong><br>
${found.description}
`;
});

