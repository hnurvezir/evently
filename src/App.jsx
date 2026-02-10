import { useEffect, useState } from "react";
import EventForm from "./Components/EventForm";
import EventList from "./Components/EventList";

function App() {
  const [events, setEvents] = useState([]);
  const [editingEvent, setEditingEvent] = useState(null);

  useEffect(() => {
    const storedEvents = JSON.parse(localStorage.getItem("events"));
    if (storedEvents) setEvents(storedEvents);
  }, []);

  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(events));
  }, [events]);

  const addEvent = (event) => setEvents([...events, event]);

  const deleteEvent = (id) => {
    setEvents(events.filter((e) => e.id !== id));
    if (editingEvent?.id === id) setEditingEvent(null);
  };

  const startEdit = (event) => setEditingEvent(event);

  const updateEvent = (updated) => {
    setEvents(events.map((e) => (e.id === updated.id ? updated : e)));
    setEditingEvent(null);
  };

  const cancelEdit = () => setEditingEvent(null);

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at 20% 20%, #1e1b4b, #0f172a 40%, #020617 100%)",
        padding: "40px 0",
        color: "#fff",
      }}
    >
      <div className="container">
        <div className="mx-auto" style={{ maxWidth: "750px" }}>
          
          {/* HEADER */}
          <div className="text-center mb-4">
            <h1
              className="fw-bold"
              style={{
                fontSize: "42px",
                background: "linear-gradient(90deg, #38bdf8, #a855f7, #f472b6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              ✨Evently
            </h1>
            <p style={{ opacity: 0.7 }}>
              Dijital defterin, etkinliklerini ekle, düzenle, yönet...
              
            </p>
          </div>

          {/* GLASS CARD */}
          <div
            style={{
              background: "rgba(255,255,255,0.05)",
              borderRadius: "24px",
              padding: "40px",
              backdropFilter: "blur(18px)",
              border: "1px solid rgba(255,255,255,0.1)",
              boxShadow: "0 0 60px rgba(168,85,247,0.2)",
            }}
          >
            <EventForm
              onAdd={addEvent}
              onUpdate={updateEvent}
              editingEvent={editingEvent}
              onCancel={cancelEdit}
            />

            <div className="mt-4">
              <EventList
                events={events}
                onDelete={deleteEvent}
                onEdit={startEdit}
              />
            </div>
          </div>

          <div
            className="text-center mt-4"
            style={{ opacity: 0.5, fontSize: "13px" }}
          >
            © {new Date().getFullYear()} Evently ❤︎ Created by Habibe Nur Vezir
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;
