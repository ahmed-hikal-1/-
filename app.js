const properties = [
  {
    id: 1, type: 'sale', city: 'cairo',
    name: 'شقة فاخرة في التجمع الخامس',
    location: 'القاهرة - التجمع الخامس',
    rooms: '3 غرف', bath: '2 حمام', area: '180 م²',
    price: '4,200,000 ج',
    img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070'
  },
  {
    id: 2, type: 'rent', city: 'alex',
    name: 'شقة على البحر مباشرة',
    location: 'الاسكندرية - سيدي بشر',
    rooms: '2 غرفة', bath: '1 حمام', area: '100 م²',
    price: '12,000 ج / شهر',
    img: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2070'
  },
  {
    id: 3, type: 'sale', city: 'giza',
    name: 'فيلا مستقلة بحديقة',
    location: 'الجيزة - الشيخ زايد',
    rooms: '5 غرف', bath: '4 حمام', area: '400 م²',
    price: '12,500,000 ج',
    img: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=2084'
  },
  {
    id: 4, type: 'rent', city: 'cairo',
    name: 'استوديو مفروش',
    location: 'القاهرة - مدينة نصر',
    rooms: '1 غرفة', bath: '1 حمام', area: '60 م²',
    price: '8,000 ج / شهر',
    img: 'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d2?q=80&w=1974'
  }
];

const propertiesContainer = document.getElementById('properties-container');

function displayProperties(items) {
  propertiesContainer.innerHTML = '';
  items.forEach(prop => {
    propertiesContainer.innerHTML += `
      <div class="property-card">
        <div style="position:relative">
          <span class="badge ${prop.type}">${prop.type === 'sale' ? 'للبيع' : 'للايجار'}</span>
          <img src="${prop.img}" alt="${prop.name}">
        </div>
        <div class="property-info">
          <h3>${prop.name}</h3>
          <p class="location">📍 ${prop.location}</p>
          <div class="specs">
            <span>🛏️ ${prop.rooms}</span>
            <span>🚿 ${prop.bath}</span>
            <span>📐 ${prop.area}</span>
          </div>
          <div class="price">${prop.price}</div>
          <button class="btn">تواصل واتساب</button>
        </div>
      </div>
    `;
  });
}

function filterProperties() {
  const type = document.getElementById('typeFilter').value;
  const city = document.getElementById('cityFilter').value;
  
  let filtered = properties;
  if (type !== 'all') filtered = filtered.filter(p => p.type === type);
  if (city !== 'all') filtered = filtered.filter(p => p.city === city);
  
  displayProperties(filtered);
}

// اول ما الصفحة تفتح
displayProperties(properties);