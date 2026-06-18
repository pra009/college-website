function Events() {
  const events = [
    {
      title: "Tech Fest 2026",
      date: "15 July 2026",
      description: "Coding Competition, Hackathon and Project Exhibition."
    },
    {
      title: "Annual Gathering",
      date: "25 August 2026",
      description: "Dance, Music, Drama and Cultural Activities."
    },
    {
      title: "Sports Week",
      date: "10 September 2026",
      description: "Cricket, Football, Volleyball and Indoor Games."
    }
  ];

  return (
    <div style={{ padding: "40px", background: "#f4f7fc", minHeight: "100vh" }}>
      <h1
        style={{
          textAlign: "center",
          color: "#1e3a8a",
          marginBottom: "10px"
        }}
      >
        College Events
      </h1>

      <p
        style={{
          textAlign: "center",
          color: "#555",
          marginBottom: "40px"
        }}
      >
        Explore upcoming events, competitions and activities happening in our college.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "20px"
        }}
      >
        {events.map((event, index) => (
          <div
            key={index}
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "15px",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              transition: "0.3s"
            }}
          >
            <h2 style={{ color: "#2563eb" }}>{event.title}</h2>
            <p>
              <strong>Date:</strong> {event.date}
            </p>
            <p>{event.description}</p>

            <button
              style={{
                background: "#2563eb",
                color: "white",
                border: "none",
                padding: "10px 15px",
                borderRadius: "8px",
                cursor: "pointer"
              }}
            >
              Register Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Events;