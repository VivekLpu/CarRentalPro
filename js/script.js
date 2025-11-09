// ✅ Define cars globally so it can be used by all pages
const cars = [
  { brand: "Toyota", model: "Camry", price: 50, image: "assets/img/car1.jpg" },
  { brand: "BMW", model: "X5", price: 90, image: "assets/img/car2.jpg" },
  { brand: "Audi", model: "A4", price: 85, image: "assets/img/car3.jpg" }
];

// ✅ Car Listing Page
$(document).ready(function () {
  const container = $('#car-listings');
  if (container.length) {
    cars.forEach(car => {
      const card = `
        <div class="col-md-4 mb-4">
          <div class="card car-card">
            <img src="${car.image}" class="card-img-top" alt="${car.model}">
            <div class="card-body">
              <h5 class="card-title">${car.brand} ${car.model}</h5>
              <p class="card-text">Price: $${car.price}/day</p>
              <a href="details.html?car=${car.model}" class="btn btn-outline-primary">View Details</a>
            </div>
          </div>
        </div>
      `;
      container.append(card);
    });
  }

  // ✅ Filter by brand
  $('#filterBrand').on('change', function () {
    const selectedBrand = $(this).val().toLowerCase();
    const filteredCars = cars.filter(car => car.brand.toLowerCase().includes(selectedBrand));
    container.html(""); // Clear previous

    (selectedBrand ? filteredCars : cars).forEach(car => {
      const card = `
        <div class="col-md-4 mb-4">
          <div class="card car-card">
            <img src="${car.image}" class="card-img-top" alt="${car.model}">
            <div class="card-body">
              <h5 class="card-title">${car.brand} ${car.model}</h5>
              <p class="card-text">Price: $${car.price}/day</p>
              <a href="details.html?car=${car.model}" class="btn btn-outline-primary">View Details</a>
            </div>
          </div>
        </div>
      `;
      container.append(card);
    });
  });
});

// ✅ Car Detail Page
const queryParams = new URLSearchParams(window.location.search);
const carModel = queryParams.get('car');

if (carModel && $('#car-details').length) {
  const selectedCar = cars.find(c => c.model === carModel);
  if (selectedCar) {
    $('#carName').text(`${selectedCar.brand} ${selectedCar.model}`);
    $('#carImage').attr('src', selectedCar.image);
    $('#carPrice').text(`$${selectedCar.price}`);
    $('#carDescription').text("This car is perfect for both city and highway travel. Reliable, comfortable, and equipped with modern features.");
  } else {
    $('#car-details').html("<p class='text-danger'>Car not found.</p>");
  }
}


// Booking Form Validation and Confirmation
$('#bookingForm').on('submit', function (e) {
  e.preventDefault();

  const pickup = $('#pickup').val().trim();
  const dropoff = $('#dropoff').val().trim();
  const location = $('#location').val().trim();
  const fullname = $('#fullname').val().trim();
  const email = $('#email').val().trim();

  if (pickup && dropoff && location && fullname && email) {
    // Save to localStorage
    const bookingInfo = {
      pickup,
      dropoff,
      location,
      fullname,
      email,
      car: $('#carName').text()
    };
    localStorage.setItem('latestBooking', JSON.stringify(bookingInfo));

    // Hide Booking Modal and Show Confirmation Modal
    $('#bookingModal').modal('hide');

    // Small delay before showing confirmation
    setTimeout(() => {
      $('#confirmationModal').modal('show');
    }, 500);

    // Reset form
    $('#bookingForm')[0].reset();
    $('#bookingAlert').html(""); // Clear alerts
  } else {
    $('#bookingAlert').html(`<div class="alert alert-danger">Please fill in all fields!</div>`);
  }
});

const featured = [cars[0], cars[1], cars[2]];

$(document).ready(function () {
  const featuredContainer = $('#featuredCars');
  if (featuredContainer.length) {
    featured.forEach(car => {
      const card = `
        <div class="col-md-4 mb-4">
          <div class="card shadow h-100">
            <img src="${car.image}" class="card-img-top" alt="${car.model}">
            <div class="card-body">
              <h5 class="card-title">${car.brand} ${car.model}</h5>
              <p class="card-text">Rent for $${car.price}/day</p>
              <a href="details.html?car=${car.model}" class="btn btn-outline-primary">View Details</a>
            </div>
          </div>
        </div>
      `;
      featuredContainer.append(card);
    });
  }
});
