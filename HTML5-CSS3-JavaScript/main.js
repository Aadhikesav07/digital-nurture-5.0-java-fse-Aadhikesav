console.log('Welcome to the Community Portal');

window.addEventListener('load', () => {
    alert('Community Portal Loaded');
});

let formHasUnsavedChanges = false;
let successfulRegistrations = 0;

const sampleEventName = 'Community Cleanup Drive';
const sampleEventDate = '2026-07-15';
let sampleSeats = 10;
console.log(`${sampleEventName} on ${sampleEventDate} has ${sampleSeats} seats`);
sampleSeats -= 1;

const seedResponse = {
    events: [
        { id: 1, name: 'Community Cleanup Drive', date: '2026-07-15', category: 'community', seats: 10 },
        { id: 2, name: 'Tree Plantation', date: '2026-07-22', category: 'community', seats: 10 },
        { id: 3, name: 'Food Festival', date: '2026-08-10', category: 'food', seats: 5 },
        { id: 4, name: 'Tech Meetup', date: '2026-08-24', category: 'workshop', seats: 20 },
        { id: 5, name: 'Marathon', date: '2026-09-05', category: 'sports', seats: 8 },
        { id: 6, name: 'Cultural Event', date: '2026-09-20', category: 'art', seats: 15 }
    ],
    announcements: [
        'Community Cleanup Drive registration is open',
        'Tree Plantation volunteers are needed',
        'Food Festival stalls are being arranged'
    ]
};

const fakeApiUrl = `data:application/json,${encodeURIComponent(JSON.stringify(seedResponse))}`;

function PortalEvent(id, name, date, category, seats) {
    this.id = id;
    this.name = name;
    this.date = date;
    this.category = category;
    this.seats = seats;
}

PortalEvent.prototype.hasSeats = function hasSeats() {
    return this.seats > 0;
};

const PORTAL_NAME = 'Local Community Portal';
console.log(PORTAL_NAME);

let eventCatalogue = seedResponse.events.map(
    (item) => new PortalEvent(item.id, item.name, item.date, item.category, item.seats)
);

function buildRegistrationCounter() {
    let count = 0;
    return function nextCount() {
        count += 1;
        return count;
    };
}

const captureRegistrationCount = buildRegistrationCounter();

function addEventToCatalogue(name, date, category, seats = 10) {
    const nextId = eventCatalogue.length + 1;
    eventCatalogue.push(new PortalEvent(nextId, name, date, category, seats));
    return nextId;
}

function eventsForCategory(categoryName) {
    if (!categoryName || categoryName === 'all') {
        return [...eventCatalogue];
    }
    return eventCatalogue.filter((item) => item.category === categoryName);
}

function eventsMatching(callback) {
    return eventCatalogue.filter(callback);
}

function isUpcoming(item) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const eventDate = new Date(item.date);
    return Number.isNaN(eventDate.getTime()) ? item.hasSeats() : item.hasSeats() && eventDate >= today;
}

function cardTemplate(item) {
    const registerButton = item.seats === 0
        ? '<button disabled>Sold Out</button>'
        : `<button type="button" data-action="register" data-event-id="${item.id}">Register</button>`;

    return `
        <article class="event-tile">
            <span class="event-chip">${item.category}</span>
            <h3>${item.name}</h3>
            <p>Date: ${item.date}</p>
            <p id="seat-count-${item.id}">Seats: ${item.seats}</p>
            <div class="event-actions">
                ${registerButton}
                <button type="button" data-action="cancel" data-event-id="${item.id}">Cancel</button>
            </div>
        </article>
    `;
}

function renderEvents(list) {
    const eventGrid = document.getElementById('eventGrid');
    if (!eventGrid) {
        return;
    }

    const visibleEvents = list.filter(isUpcoming);
    eventGrid.innerHTML = visibleEvents.map(cardTemplate).join('');

    if (typeof window.$ !== 'undefined') {
        window.$('.event-tile').hide().fadeIn(250);
    }
}

function refreshEvents() {
    const categoryField = document.getElementById('eventCategory');
    const selectedCategory = categoryField ? categoryField.value : 'all';
    renderEvents(eventsForCategory(selectedCategory));
}

function searchEvents() {
    const searchField = document.getElementById('eventLookup');
    const keyword = searchField ? searchField.value.trim().toLowerCase() : '';

    if (!keyword) {
        refreshEvents();
        return;
    }

    renderEvents(eventsMatching((item) => item.name.toLowerCase().includes(keyword)));
}

function registerUser(eventId) {
    try {
        const selectedEvent = eventCatalogue.find((item) => item.id === eventId);
        if (!selectedEvent) {
            throw new Error('Event not found');
        }
        if (!selectedEvent.hasSeats()) {
            throw new Error('No seats available');
        }

        selectedEvent.seats -= 1;
        successfulRegistrations = captureRegistrationCount();
        alert(`Registered for ${selectedEvent.name} (total ${successfulRegistrations})`);
        console.log('Event data:', Object.entries(selectedEvent));
        refreshEvents();
    } catch (error) {
        alert(`Registration failed: ${error.message}`);
    }
}

function cancelRegistration(eventId) {
    const selectedEvent = eventCatalogue.find((item) => item.id === eventId);
    if (!selectedEvent) {
        return;
    }

    selectedEvent.seats += 1;
    successfulRegistrations = Math.max(0, successfulRegistrations - 1);
    alert(`Registration cancelled for ${selectedEvent.name}`);
    refreshEvents();
}

async function loadEvents() {
    const statusLabel = document.getElementById('eventStatusLabel');
    const spinner = document.getElementById('eventSpinner');

    if (spinner) {
        spinner.classList.remove('is-hidden');
    }
    if (statusLabel) {
        statusLabel.innerText = 'Loading event data from mock JSON...';
    }

    try {
        const response = await fetch(fakeApiUrl);
        const data = await response.json();
        eventCatalogue = data.events.map((item) => new PortalEvent(item.id, item.name, item.date, item.category, item.seats));
        if (statusLabel) {
            statusLabel.innerText = 'Event data loaded from mock JSON';
        }
        refreshEvents();
    } catch (error) {
        if (statusLabel) {
            statusLabel.innerText = 'Using default event data';
        }
        refreshEvents();
    } finally {
        if (spinner) {
            spinner.classList.add('is-hidden');
        }
    }
}

function loadAnnouncements() {
    const headingLabel = document.getElementById('announcementHeadingLabel');
    const spinner = document.getElementById('announcementSpinner');

    if (spinner) {
        spinner.classList.remove('is-hidden');
    }
    if (headingLabel) {
        headingLabel.innerText = 'Loading announcements...';
    }

    fetch(fakeApiUrl)
        .then((response) => response.json())
        .then((data) => {
            const list = document.getElementById('announcementFeed');
            if (list) {
                list.innerHTML = '';
                data.announcements.forEach((message) => {
                    const item = document.createElement('li');
                    item.innerText = message;
                    list.appendChild(item);
                });
            }
            if (headingLabel) {
                headingLabel.innerText = 'Latest Announcements';
            }
        })
        .catch(() => {
            if (headingLabel) {
                headingLabel.innerText = 'Could not load announcements';
            }
        })
        .finally(() => {
            if (spinner) {
                spinner.classList.add('is-hidden');
            }
        });
}

function validatePhone() {
    const phoneField = document.getElementById('phoneInput');
    if (!phoneField) {
        return true;
    }

    const cleanedValue = phoneField.value.trim();
    const validPhone = /^[0-9]{10}$/.test(cleanedValue);
    phoneField.style.borderColor = validPhone || cleanedValue === '' ? '#ddd1c4' : '#bd4c2b';
    return validPhone || cleanedValue === '';
}

function displayFee(selectField) {
    const fees = {
        cleanup: '0',
        plantation: '0',
        food: '50',
        art: '20',
        workshop: '10',
        sports: '0'
    };

    const feeBadge = document.getElementById('feeBadge');
    const selectedValue = selectField.value;
    const amount = fees[selectedValue];

    if (feeBadge) {
        feeBadge.innerText = amount === undefined ? 'TBD' : (amount === '0' ? 'Free' : `Rs. ${amount}`);
    }

    if (selectedValue) {
        localStorage.setItem('preferredEventType', selectedValue);
    }
}

function loadSavedPreference() {
    const savedPreference = localStorage.getItem('preferredEventType');
    const eventSelect = document.getElementById('selectedEvent');

    if (savedPreference && eventSelect) {
        eventSelect.value = savedPreference;
        displayFee(eventSelect);
    }
}

function clearPreferences() {
    localStorage.removeItem('preferredEventType');
    sessionStorage.clear();

    const eventSelect = document.getElementById('selectedEvent');
    const feeBadge = document.getElementById('feeBadge');
    if (eventSelect) {
        eventSelect.value = '';
    }
    if (feeBadge) {
        feeBadge.innerText = 'Free';
    }
}

function updateMessageCount() {
    const messageBox = document.getElementById('messageInput');
    const messageCount = document.getElementById('messageCount');

    if (messageBox && messageCount) {
        messageCount.innerText = messageBox.value.length;
    }
}

function findNearbyEvents() {
    const locationOutput = document.getElementById('locationOutput');
    if (!locationOutput) {
        return;
    }

    if (!navigator.geolocation) {
        locationOutput.innerText = 'Geolocation not supported';
        return;
    }

    locationOutput.innerText = 'Locating...';
    navigator.geolocation.getCurrentPosition(
        (position) => {
            const latitude = position.coords.latitude.toFixed(5);
            const longitude = position.coords.longitude.toFixed(5);
            locationOutput.innerText = `Latitude: ${latitude}, Longitude: ${longitude}`;
        },
        (error) => {
            if (error.code === 1) {
                locationOutput.innerText = 'Permission denied for location';
            } else if (error.code === 3) {
                locationOutput.innerText = 'Timeout getting location';
            } else {
                locationOutput.innerText = `Location error: ${error.message}`;
            }
        },
        { enableHighAccuracy: true, timeout: 10000 }
    );
}

function toggleGallerySize(imageElement) {
    imageElement.classList.toggle('expanded');
}

function showVideoReadyMessage() {
    const videoStatus = document.getElementById('videoStatus');
    if (videoStatus) {
        videoStatus.innerText = 'Video ready to play';
    }
}

function fakeRegistrationRequest(payload) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ id: 101, ...payload });
        }, 800);
    });
}

async function submitRegistration(formElement) {
    const feedbackBox = document.getElementById('submissionNote');
    const receiptBox = document.getElementById('registrationReceipt');
    const fullName = formElement.elements.fullName.value.trim();
    const emailAddress = formElement.elements.userEmail.value.trim();
    const selectedEvent = formElement.elements.eventSelection.value;

    if (fullName.length < 3) {
        feedbackBox.innerText = 'Name is too short';
        return;
    }
    if (!validatePhone()) {
        feedbackBox.innerText = 'Fix phone before submit';
        return;
    }

    feedbackBox.innerText = 'Sending...';

    try {
        const payload = { fullName, emailAddress, selectedEvent };
        console.log('Submitting registration payload:', payload);
        const response = await fakeRegistrationRequest(payload);
        console.log('Registration response:', response);

        feedbackBox.innerText = `Success id:${response.id}`;
        receiptBox.value = `Registered: ${fullName} for ${selectedEvent} (id ${response.id})`;
        formElement.reset();
        formHasUnsavedChanges = false;
        updateMessageCount();
        const feeBadge = document.getElementById('feeBadge');
        if (feeBadge) {
            feeBadge.innerText = 'Free';
        }
    } catch (error) {
        feedbackBox.innerText = 'Send failed';
    }
}

function handleEventGridClick(event) {
    const actionButton = event.target.closest('button[data-event-id]');
    if (!actionButton) {
        return;
    }

    const eventId = Number(actionButton.dataset.eventId);
    if (actionButton.dataset.action === 'register') {
        registerUser(eventId);
    } else if (actionButton.dataset.action === 'cancel') {
        cancelRegistration(eventId);
    }
}

addEventToCatalogue('Volunteer Story Circle', '2026-10-01', 'community', 12);
eventCatalogue.pop();

document.addEventListener('DOMContentLoaded', () => {
    const registrationForm = document.getElementById('registrationForm');
    const searchField = document.getElementById('eventLookup');
    const categoryField = document.getElementById('eventCategory');
    const phoneField = document.getElementById('phoneInput');
    const messageBox = document.getElementById('messageInput');
    const eventSelect = document.getElementById('selectedEvent');
    const clearButton = document.getElementById('clearPreferenceBtn');
    const nearbyButton = document.getElementById('nearbyEventsBtn');
    const eventGrid = document.getElementById('eventGrid');
    const videoElement = document.getElementById('portalVideo');

    if (registrationForm) {
        registrationForm.addEventListener('submit', (submitEvent) => {
            submitEvent.preventDefault();
            submitRegistration(registrationForm);
        });
        registrationForm.addEventListener('input', () => {
            formHasUnsavedChanges = true;
        });
    }

    if (searchField) {
        searchField.addEventListener('input', searchEvents);
        searchField.addEventListener('keydown', (keyEvent) => {
            if (keyEvent.key === 'Enter') {
                keyEvent.preventDefault();
                searchEvents();
            }
        });
    }

    if (categoryField) {
        categoryField.addEventListener('change', refreshEvents);
    }

    if (phoneField) {
        phoneField.addEventListener('blur', validatePhone);
    }

    if (messageBox) {
        messageBox.addEventListener('keyup', updateMessageCount);
    }

    if (eventSelect) {
        eventSelect.addEventListener('change', () => displayFee(eventSelect));
    }

    if (clearButton) {
        clearButton.addEventListener('click', clearPreferences);
    }

    if (nearbyButton) {
        nearbyButton.addEventListener('click', findNearbyEvents);
    }

    if (eventGrid) {
        eventGrid.addEventListener('click', handleEventGridClick);
    }

    document.querySelectorAll('.gallery-shot').forEach((imageElement) => {
        imageElement.addEventListener('dblclick', () => toggleGallerySize(imageElement));
    });

    if (videoElement) {
        videoElement.addEventListener('canplay', showVideoReadyMessage);
    }

    loadSavedPreference();
    updateMessageCount();
    loadEvents();
    loadAnnouncements();

    window.onbeforeunload = (leaveEvent) => {
        if (!formHasUnsavedChanges) {
            return undefined;
        }
        leaveEvent.preventDefault();
        leaveEvent.returnValue = 'You have unsaved changes. Are you sure you want to leave?';
        return leaveEvent.returnValue;
    };

    if (typeof window.$ !== 'undefined') {
        window.$(document).on('click', '#submitRegistration', () => {
            console.log('Register button clicked (jQuery handler)');
        });
    }
});
