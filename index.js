// Lash Stylist Reservation System
console.log("Lash Stylist Reservation System Loaded!");

// Set minimum date to today
const dateInput = document.getElementById('date');
const today = new Date().toISOString().split('T')[0];
dateInput.setAttribute('min', today);

// Handle form submission
document.getElementById('reservationForm').addEventListener('submit', function(e) {
    e.preventDefault();

    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const service = document.getElementById('service');
    const serviceText = service.options[service.selectedIndex].text;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const notes = document.getElementById('notes').value;

    // Format date for display
    const formattedDate = new Date(date + 'T00:00:00').toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    // Format time for display
    const formattedTime = formatTime(time);

    // Create confirmation details
    const confirmationHTML = `
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Service:</strong> ${serviceText}</p>
        <p><strong>Date:</strong> ${formattedDate}</p>
        <p><strong>Time:</strong> ${formattedTime}</p>
        ${notes ? `<p><strong>Notes:</strong> ${notes}</p>` : ''}
        <p style="margin-top: 20px; padding-top: 20px; border-top: 2px solid #f8bbd0; font-style: italic; color: #666;">
            We'll send you a confirmation email shortly. Please arrive 5 minutes early for your appointment.
        </p>
    `;

    // Display confirmation
    document.getElementById('confirmationDetails').innerHTML = confirmationHTML;
    document.getElementById('bookingForm').style.display = 'none';
    document.getElementById('confirmation').classList.add('show');

    // Store booking in localStorage
    saveBooking({
        name,
        email,
        phone,
        service: serviceText,
        date: formattedDate,
        time: formattedTime,
        notes,
        timestamp: new Date().toISOString()
    });

    // Log booking (in a real app, this would send to a server)
    console.log('Booking submitted:', {
        name,
        email,
        phone,
        service: serviceText,
        date: formattedDate,
        time: formattedTime,
        notes
    });
});

// Format time from 24hr to 12hr format
function formatTime(time) {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
}

// Reset form for new booking
function resetForm() {
    document.getElementById('reservationForm').reset();
    document.getElementById('bookingForm').style.display = 'block';
    document.getElementById('confirmation').classList.remove('show');
}

// Save booking to localStorage
function saveBooking(booking) {
    let bookings = JSON.parse(localStorage.getItem('lashBookings') || '[]');
    bookings.push(booking);
    localStorage.setItem('lashBookings', JSON.stringify(bookings));
}

// Get all bookings from localStorage
function getAllBookings() {
    return JSON.parse(localStorage.getItem('lashBookings') || '[]');
}

// Phone number formatting (optional enhancement)
document.getElementById('phone').addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 0) {
        if (value.length <= 3) {
            e.target.value = value;
        } else if (value.length <= 6) {
            e.target.value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
        } else {
            e.target.value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
        }
    }
});
