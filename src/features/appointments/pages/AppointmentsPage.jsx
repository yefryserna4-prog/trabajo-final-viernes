import { useState } from "react";
import { useAppointments } from "../hooks/useAppointments";
import { useClients } from "../../clients/hooks/useClients";
import { useServices } from "../../services/hooks/useServices";
import toast from "react-hot-toast";

export default function AppointmentsPage() {
  const {
    appointments,
    loading,
    error,
    addAppointment,
    removeAppointment,
    editAppointment,
  } = useAppointments();

  const { clients } = useClients();
  const { services } = useServices();

  const [form, setForm] = useState({
    client_id: "",
    service_id: "",
    date_time: "",
    notes: "",
  });

  // 🔥 CREAR CITA
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.client_id || !form.service_id || !form.date_time) {
      toast.error("Todos los campos son obligatorios");
      return;
    }

    try {
      await addAppointment({
        client_id: form.client_id,
        service_id: form.service_id,
        date_time: form.date_time,
        notes: form.notes || null,
        status: "scheduled",
      });

      toast.success("Cita creada correctamente");

      setForm({
        client_id: "",
        service_id: "",
        date_time: "",
        notes: "",
      });
    } catch (err) {
      toast.error("Error al crear cita");
    }
  };

  // 🔥 ELIMINAR
  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar esta cita?")) return;

    try {
      await removeAppointment(id);
      toast.success("Cita eliminada");
    } catch (err) {
      toast.error("No se pudo eliminar");
    }
  };

  // 🔥 CAMBIAR ESTADO (Optimistic feel)
  const handleStatusChange = async (id, newStatus) => {
    try {
      await editAppointment(id, { status: newStatus });
      toast.success("Estado actualizado");
    } catch (err) {
      toast.error("No se pudo actualizar estado");
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Citas
      </h1>

      {/* FORMULARIO */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-md mb-8 grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        <select
          value={form.client_id}
          onChange={(e) =>
            setForm({ ...form, client_id: e.target.value })
          }
          className="border rounded-lg px-4 py-2"
        >
          <option value="">Seleccionar cliente</option>
          {clients.map((client) => (
            <option key={client.id} value={client.id}>
              {client.name}
            </option>
          ))}
        </select>

        <select
          value={form.service_id}
          onChange={(e) =>
            setForm({ ...form, service_id: e.target.value })
          }
          className="border rounded-lg px-4 py-2"
        >
          <option value="">Seleccionar servicio</option>
          {services.map((service) => (
            <option key={service.id} value={service.id}>
              {service.name}
            </option>
          ))}
        </select>

        <input
          type="datetime-local"
          value={form.date_time}
          onChange={(e) =>
            setForm({ ...form, date_time: e.target.value })
          }
          className="border rounded-lg px-4 py-2"
        />

        <input
          type="text"
          placeholder="Notas (opcional)"
          value={form.notes}
          onChange={(e) =>
            setForm({ ...form, notes: e.target.value })
          }
          className="border rounded-lg px-4 py-2"
        />

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2 transition col-span-1 md:col-span-4"
        >
          Crear cita
        </button>
      </form>

      {/* ESTADOS */}
      {loading && <p>Cargando citas...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {!loading && appointments.length === 0 && (
        <p className="text-gray-500">No hay citas registradas.</p>
      )}

      {/* LISTADO */}
      <div className="space-y-4">
        {appointments.map((appointment) => (
          <div
            key={appointment.id}
            className="bg-white p-6 rounded-xl shadow-md flex flex-col md:flex-row justify-between items-center gap-4"
          >
            <div>
              <h3 className="text-lg font-semibold text-gray-800">
                {appointment.clients?.name}
              </h3>
              <p className="text-sm text-gray-500">
                {appointment.services?.name}
              </p>
              <p className="text-sm text-gray-400">
                {new Date(
                  appointment.date_time
                ).toLocaleString()}
              </p>
            </div>

            <div className="flex gap-3 items-center">
              <select
                value={appointment.status}
                onChange={(e) =>
                  handleStatusChange(
                    appointment.id,
                    e.target.value
                  )
                }
                className="border rounded-lg px-3 py-2"
              >
                <option value="scheduled">🟡 Scheduled</option>
                <option value="completed">🟢 Completed</option>
                <option value="cancelled">🔴 Cancelled</option>
              </select>

              <button
                onClick={() =>
                  handleDelete(appointment.id)
                }
                className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}