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
function renderCatalog(items) {
    catalogEl.innerHTML = '';

    if (items.length === 0) {
        catalogEl.innerHTML = 'Оборудование не найдено';
        return;
    }

    for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const row = document.createElement('div');
        row.className = 'catalog-row';

        const nameDiv = document.createElement('div');
        nameDiv.textContent = item.name;

        const codeDiv = document.createElement('div');
        codeDiv.textContent = item.code;

        const categoryDiv = document.createElement('div');
        categoryDiv.textContent = item.category;

        const statusDiv = document.createElement('div');
        if (item.inStock) {
            statusDiv.textContent = 'В наличии';
            statusDiv.className = 'status-in';
        } else {
            statusDiv.textContent = 'Выдано';
            statusDiv.className = 'status-out';
        }

        row.appendChild(nameDiv);
        row.appendChild(codeDiv);
        row.appendChild(categoryDiv);
        row.appendChild(statusDiv);
        catalogEl.appendChild(row);
    }
}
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
showNamesBtn.addEventListener('click', () => {
    const filtered = getFilteredItems();

    if (filtered.length === 0) {
        namesOutput.textContent = 'Оборудование не найдено';
        return;
    }

    const names = filtered.map(item => item.name);
    namesOutput.textContent = names.join(', ');
});
searchBtn.addEventListener('click', () => {
    const code = codeInput.value.trim().toLowerCase();
    const found = equipment.find(item => item.code.toLowerCase() === code);

    if (!found) {
        searchOutput.textContent = 'Предмет с таким кодом не найден';
        return;
    }

    searchOutput.innerHTML = `<b>${found.name}</b><br>${found.description}`;
});