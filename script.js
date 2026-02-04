// =======================
// DATA MODELS (Xogta adeegyada)
// =======================

// Array ka kooban adeegyada car wash-ka
const services = [
    {
        id: 1, // Aqoonsi gaar ah oo adeegga ah
        name: 'Basic Shine', // Magaca adeegga
        price: 25, // Qiimaha adeegga
        description: 'Exterior hand wash, wheel cleaning, and hand dry.', // Sharaxaad
        icon: 'fa-soap' // Icon FontAwesome ah
    },
    {
        id: 2,
        name: 'Premium Wax',
        price: 50,
        description: 'Includes Basic Shine plus clay bar treatment and carnival wax.',
        icon: 'fa-spray-can'
    },
    {
        id: 3,
        name: 'Ultimate Detail',
        price: 120,
        description: 'Full interior and exterior detail, carpet shampoo, and leather conditioning.',
        icon: 'fa-gem'
    }
];

// =======================
// STATE MANAGEMENT (Xog kaydsan)
// =======================

// Ka akhri bookings-ka localStorage, haddii uusan jirinna samee array madhan
let bookings = JSON.parse(localStorage.getItem('carwashCompanyBookings')) || [];

// =======================
// DOM ELEMENTS (Qabashada HTML elements)
// =======================

// Meesha adeegyada lagu soo bandhigo
const servicesContainer = document.getElementById('services-container');

// Select-ka adeegyada
const serviceSelect = document.getElementById('service-select');

// Meesha qiimaha la tusayo
const totalPriceDisplay = document.getElementById('total-price');

// Form-ka booking-ga
const bookingForm = document.getElementById('booking-form');

// Meesha taariikhda bookings-ka lagu soo bandhigo
const bookingsList = document.getElementById('bookings-list');

// Input-ka taariikhda
const dateInput = document.getElementById('date');

// Input-ka telefoonka
const phoneInput = document.getElementById('phone');

// =======================
// INITIALIZATION (Bilow)
// =======================

// Marka page-ku dhammeeyo loading
document.addEventListener('DOMContentLoaded', () => {
    init(); // Wac function-ka init
});

// Function bilow ah
function init() {
    renderServices();        // Soo bandhig adeegyada
    renderBookingHistory(); // Soo bandhig bookings-kii hore
    populateServiceSelect();// Ku buuxi select-ka adeegyada
    setMinDate(); // Xaddidaad taariikh ah (2026 kaliya)
}

// =======================
// 1. RENDER SERVICES (Soo bandhigidda adeegyada)
// =======================

function renderServices() {
    // Ku beddel HTML-ka adeegyada adigoo isticmaalaya map
    servicesContainer.innerHTML = services.map(service => `
        <div class="service-card" onclick="selectService(${service.id})">
            <i class="fa-solid ${service.icon} service-icon"></i>
            <h3>${service.name}</h3>
            <p>${service.description}</p>
            <div class="service-price">$${service.price.toFixed(2)}</div>
        </div>
    `).join('');
}

// =======================
// 2. POPULATE SELECT DROPDOWN
// =======================

function populateServiceSelect() {
    // Kaydi option-ka default (Choose service)
    const defaultOption = serviceSelect.firstElementChild;

    // Tirtir options-kii hore
    serviceSelect.innerHTML = '';

    // Dib ugu celi option-ka default
    serviceSelect.appendChild(defaultOption);

    // Ku dar adeeg kasta option cusub
    services.forEach(service => {
        const option = document.createElement('option');
        option.value = service.id; // value = id-ga adeegga
        option.textContent = `${service.name} - $${service.price}`;
        serviceSelect.appendChild(option);
    });
}

// =======================
// 3. HANDLE SERVICE SELECTION
// =======================

// Function global ah si onclick uga shaqeeyo
window.selectService = (id) => {
    serviceSelect.value = id; // Dooro adeegga la gujiyay
    updatePrice(); // Cusboonaysii qiimaha

    // Si tartiib ah ugu bood form-ka booking-ga
    document.getElementById('book').scrollIntoView({ behavior: 'smooth' });
};

// Marka adeeg select-ka la beddelo
serviceSelect.addEventListener('change', updatePrice);

// Function cusboonaysiisa qiimaha
function updatePrice() {
    const selectedId = parseInt(serviceSelect.value); // Hel id-ga la doortay
    const service = services.find(s => s.id === selectedId); // Raadi adeegga

    if (service) {
        // Haddii adeeg la helay, muuji qiimaha
        totalPriceDisplay.textContent = `$${service.price.toFixed(2)}`;

        // Animation yar
        totalPriceDisplay.style.transform = 'scale(1.1)';
        setTimeout(() => totalPriceDisplay.style.transform = 'scale(1)', 200);
    } else {
        // Haddii waxba la dooran
        totalPriceDisplay.textContent = '$0.00';
    }
}

// =======================
// 4. INPUT VALIDATION
// =======================

// Dejinta taariikhda (Ilaa 2026 iyo wixii ka hooseeya)
function setMinDate() {
    // Waxaan u ogolaanaynaa taariikh kasta oo ka hoosaysa dhamaadka 2026
    dateInput.setAttribute('max', '2026-12-31');

    // Min date ma jiro si uu qofku u doorto taariikh kasta oo hore ("until down")
    dateInput.removeAttribute('min');
}

// Regex telefoon Somali (61xxxxxxx)
const phoneRegex = /^61\s?\d{3}\s?\d{4}$/;

// Hubinta saxnaanta telefoonka
function validatePhone(phone) {
    return phoneRegex.test(phone);
}

// Hubinta magaca (xarfo iyo spaces kaliya)
function validateName(name) {
    return /^[A-Za-z\s]+$/.test(name);
}

// =======================
// 5. FORM SUBMISSION
// =======================

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault(); // Jooji reload-ka page-ka

    // Tirtir fariimaha qaladka hore
    document.getElementById('phone-msg').textContent = '';
    document.getElementById('date-msg').textContent = '';

    // Qaado xogta form-ka
    const name = document.getElementById('name').value.trim();
    const phone = phoneInput.value.trim();
    const vehicle = document.getElementById('vehicle').value.trim();
    const serviceId = parseInt(serviceSelect.value);
    const date = dateInput.value;

    let isValid = true;

    // Hubinta magaca
    if (!validateName(name)) {
        alert("Please enter a valid name (letters only).");
        isValid = false;
    }

    // Hubinta telefoonka
    if (!validatePhone(phone)) {
        document.getElementById('phone-msg').textContent = 'Please enter a valid phone number.';
        isValid = false;
    }

    // Hubinta taariikhda
    if (!date) {
        document.getElementById('date-msg').textContent = 'Date is required.';
        isValid = false;
    }

    if (!isValid) return; // Haddii qalad jiro jooji

    // Hel adeegga la doortay
    const selectedService = services.find(s => s.id === serviceId);

    // Samee booking cusub
    const newBooking = {
        id: Date.now(), // ID gaar ah
        name,
        phone,
        vehicle,
        serviceName: selectedService.name,
        price: selectedService.price,
        date: date,
        createdAt: new Date().toISOString()
    };

    // Ku dar booking-ga cusub bilowga array-ga
    bookings.unshift(newBooking);

    saveBookings();         // Kaydi localStorage
    renderBookingHistory(); // Dib u muuji history-ga

    bookingForm.reset(); // Nadiifi form-ka
    updatePrice();       // Reset qiimaha

    // Fariin guul
    alert(`Booking Confirmed for ${name}!\nService: ${selectedService.name}\nDate: ${date}`);
});

// =======================
// 6. LOCAL STORAGE & HISTORY
// =======================

// Kaydinta bookings-ka
function saveBookings() {
    localStorage.setItem('carwashCompanyBookings', JSON.stringify(bookings));
}

// Soo bandhigidda booking history
function renderBookingHistory() {
    if (bookings.length === 0) {
        bookingsList.innerHTML = '<div class="empty-state">No bookings yet.</div>';
        return;
    }

    bookingsList.innerHTML = bookings.map(booking => `
        <div class="booking-item">
            <div class="booking-header">
                <span class="booking-name">${booking.name}</span>
                <span class="booking-service">${booking.serviceName}</span>
            </div>
            <div class="booking-details">
                <span>📞 ${booking.phone}</span>
                <span>${booking.vehicle}</span>
                <span>${booking.date}</span>
                <span>$${booking.price}</span>
            </div>
        </div>
    `).join('');
}
