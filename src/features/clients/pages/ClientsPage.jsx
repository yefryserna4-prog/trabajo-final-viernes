import { useState } from "react";
import { useClients } from "../hooks/useClients";

export default function ClientsPage() {
  const { clients, loading, error, addClient, removeClient } =
    useClients();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !phone) {
      alert("Nombre y teléfono son obligatorios");
      return;
    }

    await addClient({
      name,
      telefono: phone, // 👈 IMPORTANTE (debe llamarse igual que en Supabase)
    });

    setName("");
    setPhone("");
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "¿Seguro que deseas eliminar este cliente?"
    );
    if (!confirmDelete) return;

    await removeClient(id);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        Clientes
      </h1>

      {/* FORMULARIO */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-md mb-8 flex gap-4 flex-wrap"
      >
        <input
          type="text"
          placeholder="Nombre del cliente"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="flex-1 min-w-[200px] border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <input
          type="text"
          placeholder="Telefono"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="flex-1 min-w-[200px] border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition"
        >
          Agregar
        </button>
      </form>

      {/* ESTADOS */}
      {loading && <p>Cargando clientes...</p>}
      {error && (
        <p className="text-red-500">{error}</p>
      )}

      {/* LISTADO EN TARJETAS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {clients.map((client) => (
          <div
            key={client.id}
            className="bg-white p-6 rounded-xl shadow-md flex justify-between items-center"
          >
            <div>
              <h3 className="text-lg font-semibold text-gray-800">
                {client.name}
              </h3>
              <p className="text-sm text-gray-500">
                📞 {client.telefono}
              </p>
              <p className="text-xs text-gray-400">
                ID: {client.id.slice(0, 8)}...
              </p>
            </div>

            <button
              onClick={() => handleDelete(client.id)}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
            >
              Eliminar
            </button>
          </div>
        ))}
      </div>

      {!loading && clients.length === 0 && (
        <p className="text-gray-500 mt-6">
          No hay clientes registrados.
        </p>
      )}
    </div>
  );
}