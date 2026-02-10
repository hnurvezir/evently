function EventList({ events, onDelete, onEdit }) {
  if (events.length === 0) {
    return (
      <div className="alert alert-light border mb-0">
        Henüz etkinlik yok. İlk etkinliğini ekleyebilirsin...
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex align-items-center justify-content-between mb-2">
        <h5 className="mb-0 fw-bold">Etkinlikler</h5>
        <span className="badge text-bg-primary">{events.length} adet</span>
      </div>

      <ul className="list-group">
        {events.map((event) => (
          <li
            key={event.id}
            className="list-group-item d-flex justify-content-between align-items-center py-3"
            style={{ borderRadius: 14, marginBottom: 10 }}
          >
            <div className="d-flex align-items-center gap-2">
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 999,
                  background: "linear-gradient(135deg, #6d5efc, #2dd4bf)",
                  display: "inline-block",
                }}
              />
              <span className="fw-semibold">{event.title}</span>
            </div>

            <div className="d-flex gap-2">
              <button
                className="btn btn-outline-warning btn-sm"
                onClick={() => onEdit(event)}
              >
                Düzenle
              </button>
              <button
                className="btn btn-outline-danger btn-sm"
                onClick={() => onDelete(event.id)}
              >
                Sil
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default EventList;
