import { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabase";
import {
  getAppointments,
  createAppointment,
  deleteAppointment,
  updateAppointment,
} from "../api/appointments.api";

export const useAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 🔹 FETCH INICIAL
  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const data = await getAppointments();
      setAppointments(data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 CREAR
  const addAppointment = async (appointment) => {
    try {
      const newAppointment = await createAppointment(appointment);
      setAppointments((prev) => [newAppointment, ...prev]);
    } catch (err) {
      setError(err.message);
    }
  };

  // 🔹 ELIMINAR
  const removeAppointment = async (id) => {
    try {
      await deleteAppointment(id);
      setAppointments((prev) =>
        prev.filter((a) => a.id !== id)
      );
    } catch (err) {
      setError(err.message);
    }
  };

  // 🔹 EDITAR
  const editAppointment = async (id, updates) => {
    try {
      const updated = await updateAppointment(id, updates);

      setAppointments((prev) =>
        prev.map((a) => (a.id === id ? updated : a))
      );
    } catch (err) {
      setError(err.message);
    }
  };

  // 🔥 REALTIME
  useEffect(() => {
    fetchAppointments();

    const channel = supabase
      .channel("appointments-realtime")
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "appointments",
        },
        async (payload) => {
          if (payload.eventType === "INSERT") {
            const newData = await getAppointments();
            setAppointments(newData || []);
          }

          if (payload.eventType === "UPDATE") {
            const newData = await getAppointments();
            setAppointments(newData || []);
          }

          if (payload.eventType === "DELETE") {
            setAppointments((prev) =>
              prev.filter((a) => a.id !== payload.old.id)
            );
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  return {
    appointments,
    loading,
    error,
    addAppointment,
    removeAppointment,
    editAppointment,
    refetch: fetchAppointments,
  };
};