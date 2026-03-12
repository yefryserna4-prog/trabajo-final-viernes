import { useState } from "react";
import { useServices } from "../hooks/useServices";
import toast from "react-hot-toast";

export default function ServicesPage() {
  const { services, loading, error, addService, removeService } =
    useServices();

  const [form, setForm] = useState({
    name: "",
    duration_minutes: "",
    price: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.duration_minutes || !form.price) {
      toast.error("Todos los campos son obligatorios");
      return;
    }

    try {
      await addService({
        name: form.name,
        duration_minutes: Number(form.duration_minutes),
        price_cents: Number(form.price),
      });

      toast.success("Servicio creado correctamente");

      setForm({
        name: "",
        duration_minutes: "",
        price: "",
      });
    } catch (err) {
      toast.error("Error al crear servicio");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar este servicio?")) return;

    try {
      await removeService(id);
      toast.success("Servicio eliminado");
    } catch (err) {
      toast.error("No se pudo eliminar");
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Servicios
      </h1>

      {/* FORMULARIO */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-md mb-8 grid grid-cols-1 md:grid-cols-4 gap-4"
      >
        <input
          type="text"
          placeholder="Nombre del servicio"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
          className="border rounded-lg px-4 py-2"
        />

        <input
          type="number"
          placeholder="Duración (minutos)"
          value={form.duration_minutes}
          onChange={(e) =>
            setForm({
              ...form,
              duration_minutes: e.target.value,
            })
          }
          className="border rounded-lg px-4 py-2"
        />

        <input
          type="number"
          placeholder="Precio"
          value={form.price}
          onChange={(e) =>
            setForm({
              ...form,
              price: e.target.value,
            })
          }
          className="border rounded-lg px-4 py-2"
        />

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-4 py-2 transition"
        >
          Agregar
        </button>
      </form>

      {/* ESTADOS */}
      {loading && <p>Cargando servicios...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {/* TARJETAS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <div
            key={service.id}
            className="bg-white p-6 rounded-xl shadow-md flex justify-between items-center"
          >
            <div>
              <h3 className="text-lg font-semibold text-gray-800">
                {service.name}
              </h3>
              <p className="text-sm text-gray-500">
                ⏱ {service.duration_minutes} minutos
              </p>
              <p className="text-sm text-gray-600 font-medium">
                💲 {service.price_cents?.toLocaleString()}
              </p>
            </div>

            <button
              onClick={() => handleDelete(service.id)}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
            >
              Eliminar
            </button>
          </div>
        ))}
      </div>

      {!loading && services.length === 0 && (
        <p className="text-gray-500 mt-6">
          No hay servicios registrados.
        </p>
      )}
    </div>
  );
}