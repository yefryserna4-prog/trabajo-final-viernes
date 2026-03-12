import { useEffect, useState } from "react";
import {
  getClients,
  createClient,
  updateClient,
  deleteClient,
} from "../api/clients.api";

export const useClients = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Obtener clientes
  const fetchClients = async () => {
    try {
      setLoading(true);
      const data = await getClients();
      setClients(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Crear cliente
  const addClient = async (client) => {
    try {
      const newClient = await createClient(client);
      setClients((prev) => [newClient, ...prev]);
    } catch (err) {
      setError(err.message);
    }
  };

  // Actualizar cliente
  const editClient = async (id, updates) => {
    try {
      const updated = await updateClient(id, updates);
      setClients((prev) =>
        prev.map((c) => (c.id === id ? updated : c))
      );
    } catch (err) {
      setError(err.message);
    }
  };

  // Eliminar cliente
  const removeClient = async (id) => {
    try {
      await deleteClient(id);
      setClients((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  return {
    clients,
    loading,
    error,
    addClient,
    editClient,
    removeClient,
    refetch: fetchClients,
  };
};