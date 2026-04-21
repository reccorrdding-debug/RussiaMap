// Инициализация карты
const map = L.map('map', {
    center: [62.0, 100.0],
    zoom: 3,
    zoomControl: true
});

// Светлая тема карты
L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    attribution: '&copy; OpenStreetMap'
}).addTo(map);

// Список объектов (сюда ты можешь дописывать остальные 90 точек)
const points = [
    { name: "Эльбрус (гора)", coords: [43.3499, 42.4453], type: "peak" },
    { name: "Байкал (озеро)", coords: [53.5587, 108.1650], type: "water" },
    { name: "Каспийское море", coords: [44.6, 50.3], type: "sea" },
    { name: "Уральские горы", coords: [60.0, 59.0], type: "range" },
    { name: "Волга (река)", coords: [53.0, 49.0], type: "river" },
    { name: "Сахалин (остров)", coords: [51.0, 143.0], type: "island" },
    { name: "Ладожское озеро", coords: [61.0, 31.5], type: "water" },
    { name: "Плато Путорана", coords: [69.0, 93.0], type: "plateau" },
    { name: "Шивелуч (вулкан)", coords: [56.6, 161.3], type: "volcano" },
    { name: "Черное море", coords: [43.4, 34.5], type: "sea" },
    { name: "Барабинская низменность", coords: [55.3, 78.5], type: "plain" }
];

// Цвета для типов
const colors = {
    peak: "#e74c3c",    
    water: "#3498db",   
    sea: "#2c3e50",     
    river: "#5dade2",   
    range: "#8e44ad",   
    plateau: "#f39c12",
    plain: "#27ae60"
};

// Добавление меток на карту
points.forEach(point => {
    L.circleMarker(point.coords, {
        radius: 9,
        fillColor: colors[point.type] || "#27ae60",
        color: "#fff",
        weight: 2,
        opacity: 1,
        fillOpacity: 0.9
    })
    .addTo(map)
    .bindPopup(`<b>${point.name}</b><br>Тип: ${point.type}`);
});
