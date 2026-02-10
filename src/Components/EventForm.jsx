import { useEffect, useState } from "react";

function EventForm({ onAdd, onUpdate, editingEvent, onCancel }) {
  const [title, setTitle] = useState("");

  useEffect(() => {
    if (editingEvent) setTitle(editingEvent.title);
  }, [editingEvent]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (editingEvent) {
      onUpdate({ ...editingEvent, title });
    } else {
      onAdd({ id: Date.now(), title });
    }

    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <label className="mb-2" style={{ opacity: 0.7 }}>
        {editingEvent ? "Etkinliği düzenle" : "Yeni etkinlik ekle"}
      </label>

      <input
        className="form-control form-control-lg mb-3"
        placeholder=" Webinar / Bootcamp / Meet Up / Datathon..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.2)",
          color: "#fff",
        }}
      />

      <div className="d-flex gap-3">

        <button
            className="btn"
            style={{
                background: "linear-gradient(90deg,#38bdf8,#a855f7)",
                border: "none",
                color: "#fff",
                padding: "10px 24px",
                borderRadius: "12px",
                transition: "all 0.3s ease",
                boxShadow: "0 0 15px rgba(168,85,247,0.4)",
             }}
            onMouseEnter={(e) =>
                (e.target.style.boxShadow = "0 0 35px rgba(168,85,247,0.9)")
            }
            onMouseLeave={(e) =>
                (e.target.style.boxShadow = "0 0 15px rgba(168,85,247,0.4)")
            }
        >

          {editingEvent ? "Güncelle" : "Ekle"}
        </button>

        {editingEvent && (
          <button
            type="button"
            className="btn btn-outline-light"
            onClick={onCancel}
          >
            İptal
          </button>
        )}
      </div>
    </form>
  );
}

export default EventForm;
