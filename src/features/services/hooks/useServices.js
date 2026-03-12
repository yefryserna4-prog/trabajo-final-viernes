import { useEffect, useState } from "react";
import {
  getServices,
  createService,
  updateService,
  deleteService,
} from "../api/services.api";

export const useServices = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Obtener servicios
  const fetchServices = async () => {
    try {
      setLoading(true);

      const data = await getServices(); // ✅ corregido

      setServices(data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Crear servicio
  const addService = async (service) => {
    try {
      const newService = await createService(service);

      if (!newService) return;

      setServices((prev) => [newService, ...prev]);
    } catch (err) {
      setError(err.message);
    }
  };

  // Actualizar servicio
  const editService = async (id, updates) => {
    try {
      const updated = await updateService(id, updates);

      if (!updated) return;

      setServices((prev) =>
        prev.map((s) => (s.id === id ? updated : s))
      );
    } catch (err) {
      setError(err.message);
    }
  };

  // Eliminar servicio
  const removeService = async (id) => {
    try {
      await deleteService(id);

      setServices((prev) => prev.filter((s) => s.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  return {
    services,
    loading,
    error,
    addService,
    editService,
    removeService,
    refetch: fetchServices,
  };
}; 