import { useState } from 'react'
import './App.css'

const emptyForm = {
  title: '',
  description: '',
  category: '',
  date: '',
  venue: '',
  image: '',
  ticketTypes: [{ name: '', price: '', quantity: '' }],
}

function formatShortDate(value) {
  const date = new Date(value)

  if (Number.isNaN(date.getTime())) return ''

  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

// Image card: shows only the date and the title on top of the image.
function EventTile({ event, onOpen }) {
  return (
    <button
      type="button"
      className={`event-tile ${event.image ? '' : 'event-tile-empty'}`}
      onClick={() => onOpen(event.id)}
    >
      {event.image && (
        <img src={event.image} alt={event.title} className="tile-image" />
      )}

      <span className="tile-overlay" />
      <span className="tile-date">{formatShortDate(event.date)}</span>

      {event.status === 'Cancelled' && (
        <span className="tile-cancelled">Cancelled</span>
      )}

      <span className="tile-title">{event.title}</span>
    </button>
  )
}

function App() {
  const [activePage, setActivePage] = useState('Dashboard')

  const [events, setEvents] = useState([
    {
      id: 1,
      title: 'Music Festival 2026',
      description: 'A music festival event.',
      category: 'Music',
      date: '2026-12-15T18:00',
      venue: 'Cairo Festival City',
      image: '',
      status: 'Upcoming',
      ticketTypes: [
        { name: 'VIP', price: 500, quantity: 100 },
        { name: 'Regular', price: 250, quantity: 300 },
      ],
    },
    {
      id: 2,
      title: 'Tech Conference',
      description: 'A technology conference.',
      category: 'Technology',
      date: '2026-12-20T10:00',
      venue: 'The GrEEK Campus',
      image: '',
      status: 'Upcoming',
      ticketTypes: [
        { name: 'Standard', price: 200, quantity: 150 },
      ],
    },
    {
      id: 3,
      title: 'Business Meetup',
      description: 'A business networking event.',
      category: 'Business',
      date: '2026-12-25T17:00',
      venue: 'New Cairo',
      image: '',
      status: 'Upcoming',
      ticketTypes: [
        { name: 'Regular', price: 100, quantity: 80 },
      ],
    },
  ])

  const [bookings, setBookings] = useState([
    {
      id: 101,
      attendeeName: 'Ahmed Mohamed',
      email: 'ahmed@example.com',
      eventId: 1,
      ticketType: 'VIP',
      quantity: 2,
      bookingDate: '2026-11-20',
      status: 'Confirmed',
      checkedIn: false,
      flagged: false,
      flagReason: '',
    },
    {
      id: 102,
      attendeeName: 'Sara Ali',
      email: 'sara@example.com',
      eventId: 1,
      ticketType: 'Regular',
      quantity: 1,
      bookingDate: '2026-11-21',
      status: 'Confirmed',
      checkedIn: true,
      flagged: false,
      flagReason: '',
    },
    {
      id: 103,
      attendeeName: 'Omar Hassan',
      email: 'omar@example.com',
      eventId: 2,
      ticketType: 'Standard',
      quantity: 2,
      bookingDate: '2026-11-22',
      status: 'Confirmed',
      checkedIn: false,
      flagged: false,
      flagReason: '',
    },
    {
      id: 104,
      attendeeName: 'Mariam Mostafa',
      email: 'mariam@example.com',
      eventId: 3,
      ticketType: 'Regular',
      quantity: 1,
      bookingDate: '2026-11-23',
      status: 'Confirmed',
      checkedIn: false,
      flagged: false,
      flagReason: '',
    },
  ])

  const [formData, setFormData] = useState(emptyForm)
  const [editingEventId, setEditingEventId] = useState(null)
  const [openedEventId, setOpenedEventId] = useState(null)
  const [selectedEventId, setSelectedEventId] = useState('All')
  const [attendeeFilter, setAttendeeFilter] = useState('All')

  const menuItems = [
    'Dashboard',
    'My Events',
    'Create Event',
    'Bookings',
    'Attendees',
  ]

  // Navigation Functions

  function goToPage(page) {
    setOpenedEventId(null)
    setActivePage(page)
  }

  function openEvent(id) {
    setOpenedEventId(id)
    setActivePage('My Events')
  }

  function startCreateEvent() {
    resetEventForm()
    setOpenedEventId(null)
    setActivePage('Create Event')
  }

  // Seats and Registrations

  function getEventNumbers(event) {
    const capacity = event.ticketTypes.reduce(
      (total, ticket) => total + Number(ticket.quantity),
      0
    )

    const registrations = bookings
      .filter(
        (booking) =>
          booking.eventId === event.id && booking.status === 'Confirmed'
      )
      .reduce((total, booking) => total + booking.quantity, 0)

    return {
      capacity,
      registrations,
      seatsAvailable: Math.max(capacity - registrations, 0),
    }
  }

  function getSoldForTicket(eventId, ticketName) {
    return bookings
      .filter(
        (booking) =>
          booking.eventId === eventId &&
          booking.status === 'Confirmed' &&
          booking.ticketType === ticketName
      )
      .reduce((total, booking) => total + booking.quantity, 0)
  }

  // Event Form Functions

  function handleInputChange(event) {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  function handleTicketChange(index, field, value) {
    const updatedTickets = [...formData.ticketTypes]

    updatedTickets[index] = {
      ...updatedTickets[index],
      [field]: value,
    }

    setFormData((previous) => ({
      ...previous,
      ticketTypes: updatedTickets,
    }))
  }

  function addTicketType() {
    setFormData((previous) => ({
      ...previous,
      ticketTypes: [
        ...previous.ticketTypes,
        { name: '', price: '', quantity: '' },
      ],
    }))
  }

  function removeTicketType(index) {
    if (formData.ticketTypes.length === 1) {
      alert('At least one ticket type is required.')
      return
    }

    setFormData((previous) => ({
      ...previous,
      ticketTypes: previous.ticketTypes.filter(
        (_, ticketIndex) => ticketIndex !== index
      ),
    }))
  }

  function resetEventForm() {
    setFormData(emptyForm)
    setEditingEventId(null)
  }

  function handleCreateEvent(event) {
    event.preventDefault()

    const preparedTickets = formData.ticketTypes.map((ticket) => ({
      name: ticket.name.trim(),
      price: Number(ticket.price),
      quantity: Number(ticket.quantity),
    }))

    if (
      preparedTickets.some(
        (ticket) =>
          !ticket.name ||
          ticket.price < 0 ||
          !Number.isInteger(ticket.quantity) ||
          ticket.quantity <= 0
      )
    ) {
      alert('Please enter valid ticket names, prices and quantities.')
      return
    }

    const eventData = {
      ...formData,
      ticketTypes: preparedTickets,
    }

    if (editingEventId !== null) {
      setEvents((previous) =>
        previous.map((oldEvent) =>
          oldEvent.id === editingEventId
            ? { ...oldEvent, ...eventData }
            : oldEvent
        )
      )

      // Go back to the event that was being edited
      setOpenedEventId(editingEventId)
    } else {
      const newEvent = {
        id: Date.now(),
        ...eventData,
        status: 'Upcoming',
      }

      setEvents((previous) => [...previous, newEvent])
      setOpenedEventId(null)
    }

    setFormData(emptyForm)
    setEditingEventId(null)
    setActivePage('My Events')
  }

  function handleEditEvent(event) {
    setFormData({
      title: event.title,
      description: event.description,
      category: event.category,
      date: event.date,
      venue: event.venue,
      image: event.image || '',
      ticketTypes: event.ticketTypes.map((ticket) => ({
        name: ticket.name,
        price: String(ticket.price),
        quantity: String(ticket.quantity),
      })),
    })

    setEditingEventId(event.id)
    setActivePage('Create Event')
  }

  function handleCancelEvent(id) {
    const confirmed = window.confirm(
      'Are you sure you want to cancel this event?'
    )

    if (!confirmed) return

    setEvents((previous) =>
      previous.map((event) =>
        event.id === id
          ? { ...event, status: 'Cancelled' }
          : event
      )
    )
  }

  // Booking and Attendee Functions

  function handleCheckIn(bookingId) {
    const confirmed = window.confirm(
      'Confirm check-in for this attendee?'
    )

    if (!confirmed) return

    setBookings((previous) =>
      previous.map((booking) =>
        booking.id === bookingId
          ? { ...booking, checkedIn: true }
          : booking
      )
    )
  }

  function handleFlagAttendee(bookingId) {
    const booking = bookings.find((item) => item.id === bookingId)

    if (!booking) return

    if (booking.flagged) {
      const confirmed = window.confirm(
        'Remove the flag from this attendee?'
      )

      if (!confirmed) return

      setBookings((previous) =>
        previous.map((item) =>
          item.id === bookingId
            ? { ...item, flagged: false, flagReason: '' }
            : item
        )
      )

      return
    }

    const reason = window.prompt(
      'Enter the reason for flagging this attendee:'
    )

    if (reason === null) return

    if (!reason.trim()) {
      alert('Please enter a reason.')
      return
    }

    setBookings((previous) =>
      previous.map((item) =>
        item.id === bookingId
          ? {
              ...item,
              flagged: true,
              flagReason: reason.trim(),
            }
          : item
      )
    )
  }

  // Dashboard Statistics

  const activeEvents = events.filter(
    (event) => event.status !== 'Cancelled'
  )

  const confirmedBookings = bookings.filter(
    (booking) => booking.status === 'Confirmed'
  )

  const totalTickets = confirmedBookings.reduce(
    (total, booking) => total + booking.quantity,
    0
  )

  const checkedInCount = bookings.filter(
    (booking) => booking.checkedIn
  ).length

  const stats = [
    { title: 'Total Events', value: activeEvents.length },
    { title: 'Total Bookings', value: bookings.length },
    { title: 'Tickets Reserved', value: totalTickets },
    { title: 'Checked-in Attendees', value: checkedInCount },
  ]

  // Dashboard Page

  function renderDashboard() {
    return (
      <section className="dashboard-content">
        <div className="hero-banner">
          <div>
            <h2>Plan, Create, Celebrate!</h2>
            <p>
              It's time to bring your ideas to life. Set up your next event
              and start selling tickets today.
            </p>
          </div>

          <button className="create-button" onClick={startCreateEvent}>
            Create New Event
          </button>
        </div>

        <section className="events-section">
          <div className="section-header">
            <h2>Upcoming Events</h2>
            <button onClick={() => goToPage('My Events')}>
              View All
            </button>
          </div>

          {activeEvents.length === 0 ? (
            <p>No upcoming events yet. Create your first event.</p>
          ) : (
            <div className="events-grid">
              {activeEvents.slice(0, 6).map((event) => (
                <EventTile
                  key={event.id}
                  event={event}
                  onOpen={openEvent}
                />
              ))}
            </div>
          )}
        </section>
      </section>
    )
  }

  // Create / Edit Event Page

  function renderCreateEvent() {
    return (
      <section className="page-content">
        <div className="page-heading">
          <h2>
            {editingEventId !== null ? 'Edit Event' : 'Create New Event'}
          </h2>
          <p>Enter event details and define its ticket types.</p>
        </div>

        <form className="event-form" onSubmit={handleCreateEvent}>
          <div className="form-group">
            <label htmlFor="title">Event Title</label>
            <input
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Enter event title"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Describe your event"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              required
            >
              <option value="">Select a category</option>
              <option value="Music">Music</option>
              <option value="Technology">Technology</option>
              <option value="Business">Business</option>
              <option value="Sports">Sports</option>
              <option value="Education">Education</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="date">Date & Time</label>
            <input
              id="date"
              type="datetime-local"
              name="date"
              value={formData.date}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="venue">Venue</label>
            <input
              id="venue"
              name="venue"
              value={formData.venue}
              onChange={handleInputChange}
              placeholder="Enter event location"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="image">Event Image URL</label>
            <input
              id="image"
              type="url"
              name="image"
              value={formData.image}
              onChange={handleInputChange}
              placeholder="Paste an image URL (optional)"
            />
          </div>

          <div className="ticket-editor">
            <div className="section-header">
              <h3>Ticket Types</h3>
              <button
                type="button"
                className="edit-button"
                onClick={addTicketType}
              >
                + Add Ticket Type
              </button>
            </div>

            {formData.ticketTypes.map((ticket, index) => (
              <div className="ticket-form-row" key={index}>
                <div className="form-group">
                  <label>Ticket Name</label>
                  <input
                    value={ticket.name}
                    onChange={(event) =>
                      handleTicketChange(index, 'name', event.target.value)
                    }
                    placeholder="e.g. VIP"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Price</label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={ticket.price}
                    onChange={(event) =>
                      handleTicketChange(index, 'price', event.target.value)
                    }
                    placeholder="Price"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Quantity</label>
                  <input
                    type="number"
                    min="1"
                    step="1"
                    value={ticket.quantity}
                    onChange={(event) =>
                      handleTicketChange(index, 'quantity', event.target.value)
                    }
                    placeholder="Available tickets"
                    required
                  />
                </div>

                <button
                  type="button"
                  className="delete-button remove-ticket"
                  onClick={() => removeTicketType(index)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={() => {
                setFormData(emptyForm)
                setEditingEventId(null)
                setActivePage('My Events')
              }}
            >
              Cancel
            </button>

            <button type="submit" className="create-button">
              {editingEventId !== null ? 'Save Changes' : 'Create Event'}
            </button>
          </div>
        </form>
      </section>
    )
  }

  // Single Event Page (opened from a card)

  function renderEventDetail(event) {
    const { capacity, registrations, seatsAvailable } = getEventNumbers(event)

    return (
      <section className="page-content">
        <button
          className="back-button"
          onClick={() => setOpenedEventId(null)}
        >
          ← Back to My Events
        </button>

        <div className="event-detail">
          {event.image ? (
            <img
              src={event.image}
              alt={event.title}
              className="detail-image"
            />
          ) : (
            <div className="detail-image detail-image-empty" />
          )}

          <div className="detail-body">
            <div className="event-name-row">
              <h2>{event.title}</h2>

              <span
                className={
                  event.status === 'Cancelled'
                    ? 'event-status cancelled-status'
                    : 'event-status'
                }
              >
                {event.status}
              </span>
            </div>

            <div className="seat-badges">
              <span className="seat-badge">
                <span className="seat-dot seat-dot-green" />
                Seats Available: {seatsAvailable} / {capacity}
              </span>

              <span className="seat-badge">
                <span className="seat-dot seat-dot-purple" />
                Registrations: {registrations} / {capacity}
              </span>
            </div>

            <div className="detail-info-grid">
              <div className="detail-info">
                <span>Category</span>
                <strong>{event.category}</strong>
              </div>

              <div className="detail-info">
                <span>Date & Time</span>
                <strong>{event.date.replace('T', ' ')}</strong>
              </div>

              <div className="detail-info">
                <span>Venue</span>
                <strong>{event.venue}</strong>
              </div>

              <div className="detail-info">
                <span>Total Ticket Capacity</span>
                <strong>{capacity}</strong>
              </div>
            </div>

            <div className="detail-section">
              <h3>About this event</h3>
              <p>{event.description}</p>
            </div>

            <div className="detail-section">
              <h3>Ticket Types</h3>

              {event.ticketTypes.map((ticket) => (
                <div className="detail-ticket-row" key={ticket.name}>
                  <strong>{ticket.name}</strong>
                  <span>Price: {ticket.price}</span>
                  <span>
                    Booked: {getSoldForTicket(event.id, ticket.name)} /{' '}
                    {ticket.quantity}
                  </span>
                </div>
              ))}
            </div>

            {event.status !== 'Cancelled' && (
              <div className="detail-actions">
                <button
                  className="edit-button"
                  onClick={() => handleEditEvent(event)}
                >
                  Edit
                </button>

                <button
                  className="delete-button"
                  onClick={() => handleCancelEvent(event.id)}
                >
                  Cancel Event
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    )
  }

  // My Events Page

  function renderMyEvents() {
    const openedEvent = events.find((event) => event.id === openedEventId)

    if (openedEvent) {
      return renderEventDetail(openedEvent)
    }

    return (
      <section className="page-content">
        <div className="stats-container">
          {stats.map((stat) => (
            <div className="stat-card" key={stat.title}>
              <p>{stat.title}</p>
              <h2>{stat.value}</h2>
            </div>
          ))}
        </div>

        <div className="page-heading">
          <h2>My Events</h2>
          <p>Select an event to view its details, edit it or cancel it.</p>

          <button className="create-button" onClick={startCreateEvent}>
            Create New Event
          </button>
        </div>

        {events.length === 0 ? (
          <p>No events found.</p>
        ) : (
          <div className="events-grid">
            {events.map((event) => (
              <EventTile key={event.id} event={event} onOpen={openEvent} />
            ))}
          </div>
        )}
      </section>
    )
  }

  // Bookings Page

  function renderBookings() {
    const filteredBookings =
      selectedEventId === 'All'
        ? bookings
        : bookings.filter(
            (booking) => booking.eventId === Number(selectedEventId)
          )

    return (
      <section className="page-content">
        <div className="page-heading">
          <h2>Bookings</h2>
          <p>View all reservations made for your events.</p>
        </div>

        <div className="stats-container">
          <div className="stat-card">
            <p>Total Bookings</p>
            <h2>{filteredBookings.length}</h2>
          </div>

          <div className="stat-card">
            <p>Tickets Reserved</p>
            <h2>
              {filteredBookings.reduce(
                (total, booking) => total + booking.quantity,
                0
              )}
            </h2>
          </div>

          <div className="stat-card">
            <p>Confirmed</p>
            <h2>
              {
                filteredBookings.filter(
                  (booking) => booking.status === 'Confirmed'
                ).length
              }
            </h2>
          </div>

        </div>

        <div className="form-group filter-control">
          <label htmlFor="bookingFilter">Filter by Event</label>
          <select
            id="bookingFilter"
            value={selectedEventId}
            onChange={(event) => setSelectedEventId(event.target.value)}
          >
            <option value="All">All Events</option>
            {events.map((event) => (
              <option key={event.id} value={event.id}>
                {event.title}
              </option>
            ))}
          </select>
        </div>

        <section className="events-section">
          <div className="section-header">
            <h2>Booking List</h2>
          </div>

          {filteredBookings.length === 0 ? (
            <p>No bookings found.</p>
          ) : (
            <div className="events-list">
              {filteredBookings.map((booking) => {
                const relatedEvent = events.find(
                  (event) => event.id === booking.eventId
                )

                return (
                  <div className="event-card" key={booking.id}>
                    <div>
                      <h3>{booking.attendeeName}</h3>
                      <p>{booking.email}</p>
                      <p>
                        Event: {relatedEvent?.title || 'Event unavailable'}
                      </p>
                      <p>Ticket: {booking.ticketType}</p>
                      <p>Quantity: {booking.quantity}</p>
                      <p>Booking Date: {booking.bookingDate}</p>
                    </div>

                    <span
                      className={
                        booking.status === 'Confirmed'
                          ? 'event-status'
                          : 'event-status pending-status'
                      }
                    >
                      {booking.status}
                    </span>
                  </div>
                )
              })}
            </div>
          )}
        </section>
      </section>
    )
  }

  // Attendees Page

  function renderAttendees() {
    const attendeeBookings = bookings.filter((booking) => {
      const matchesEvent =
        selectedEventId === 'All' ||
        booking.eventId === Number(selectedEventId)

      const matchesStatus =
        attendeeFilter === 'All' ||
        (attendeeFilter === 'Checked In' && booking.checkedIn) ||
        (attendeeFilter === 'Not Checked In' && !booking.checkedIn) ||
        (attendeeFilter === 'Flagged' && booking.flagged)

      return matchesEvent && matchesStatus
    })

    return (
      <section className="page-content">
        <div className="page-heading">
          <h2>Attendees</h2>
          <p>Manage attendees and check them in at your events.</p>
        </div>

        <div className="stats-container">
          <div className="stat-card">
            <p>Total Attendee Bookings</p>
            <h2>{bookings.length}</h2>
          </div>

          <div className="stat-card">
            <p>Checked In</p>
            <h2>{checkedInCount}</h2>
          </div>

          <div className="stat-card">
            <p>Not Checked In</p>
            <h2>
              {bookings.filter((booking) => !booking.checkedIn).length}
            </h2>
          </div>

          <div className="stat-card">
            <p>Flagged</p>
            <h2>{bookings.filter((booking) => booking.flagged).length}</h2>
          </div>
        </div>

        <div className="attendee-filters">
          <div className="form-group">
            <label htmlFor="attendeeEventFilter">Filter by Event</label>
            <select
              id="attendeeEventFilter"
              value={selectedEventId}
              onChange={(event) => setSelectedEventId(event.target.value)}
            >
              <option value="All">All Events</option>
              {events.map((event) => (
                <option key={event.id} value={event.id}>
                  {event.title}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="attendeeStatusFilter">Filter by Status</label>
            <select
              id="attendeeStatusFilter"
              value={attendeeFilter}
              onChange={(event) => setAttendeeFilter(event.target.value)}
            >
              <option value="All">All Attendees</option>
              <option value="Checked In">Checked In</option>
              <option value="Not Checked In">Not Checked In</option>
              <option value="Flagged">Flagged</option>
            </select>
          </div>
        </div>

        <section className="events-section">
          <div className="section-header">
            <h2>Attendee List</h2>
          </div>

          {attendeeBookings.length === 0 ? (
            <p>No attendees found.</p>
          ) : (
            <div className="events-list">
              {attendeeBookings.map((booking) => {
                const relatedEvent = events.find(
                  (event) => event.id === booking.eventId
                )

                return (
                  <div className="event-card attendee-card" key={booking.id}>
                    <div className="attendee-info">
                      <div className="attendee-name-row">
                        <h3>{booking.attendeeName}</h3>

                        <span
                          className={
                            booking.checkedIn
                              ? 'attendance-badge checked-status'
                              : 'attendance-badge pending-status'
                          }
                        >
                          {booking.checkedIn
                            ? 'Checked In'
                            : 'Not Checked In'}
                        </span>
                      </div>

                      <p>{booking.email}</p>
                      <p>
                        Event: {relatedEvent?.title || 'Event unavailable'}
                      </p>
                      <p>Ticket: {booking.ticketType}</p>
                      <p>Quantity: {booking.quantity}</p>

                      {booking.flagged && (
                        <p className="flag-reason">
                          Flag reason: {booking.flagReason}
                        </p>
                      )}
                    </div>

                    <div className="attendee-actions">
                      {booking.flagged && (
                        <span className="event-status flagged-status">
                          Flagged
                        </span>
                      )}

                      <button
                        className="edit-button"
                        disabled={
                          booking.checkedIn ||
                          booking.status !== 'Confirmed'
                        }
                        onClick={() => handleCheckIn(booking.id)}
                      >
                        Check In
                      </button>

                      <button
                        className="delete-button"
                        onClick={() => handleFlagAttendee(booking.id)}
                      >
                        {booking.flagged ? 'Remove Flag' : 'Flag Attendee'}
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </section>
      </section>
    )
  }

  // Main Layout

  return (
    <div className="app-container">
      <aside className="sidebar">
        <h2 className="logo">Eventify</h2>

        <p className="menu-title">MENU</p>

        <nav>
          {menuItems.map((item) => (
            <button
              key={item}
              className={`nav-item ${
                activePage === item ? 'active' : ''
              }`}
              onClick={() => goToPage(item)}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button className="nav-item">Settings</button>
          <button className="nav-item">Logout</button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h1>{activePage}</h1>
            <p>Welcome back, Organizer!</p>
          </div>

          <div className="profile">
            <span>Organizer</span>
            <div className="profile-avatar">O</div>
          </div>
        </header>

        {activePage === 'Dashboard' && renderDashboard()}
        {activePage === 'Create Event' && renderCreateEvent()}
        {activePage === 'My Events' && renderMyEvents()}
        {activePage === 'Bookings' && renderBookings()}
        {activePage === 'Attendees' && renderAttendees()}
      </main>
    </div>
  )
}

export default App