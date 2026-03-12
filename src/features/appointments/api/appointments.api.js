import { supabase } from "../../../lib/supabase";

// Obtener citas
export const getAppointments = async () => {
  const { data, error } = await supabase
    .from("appointments")
    .select(`
      *,
      clients(name),
      services(name, duration_minutes)
    `)
    .order("date_time", { ascending: true });

  if (error) throw error;
  return data;
};



// Crear cita
export const createAppointment = async (appointment) => {
  // 🔥 Obtener usuario autenticado
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError) throw userError;
  if (!user) throw new Error("Usuario no autenticado");

  const { data, error } = await supabase
    .from("appointments")
    .insert([
      {
        ...appointment,
        user_id: user.id, // ✅ Aquí agregamos el user_id automáticamente
      },
    ])
    .select(`
      *,
      clients(name),
      services(name, duration_minutes)
    `)
    .single();

  if (error) throw error;
  return data;
};

// Eliminar cita
export const deleteAppointment = async (id) => {
  const { error } = await supabase
    .from("appointments")
    .delete()
    .eq("id", id);

  if (error) throw error;
};

export const updateAppointment = async (id, updates) => {
  const { data, error } = await supabase
    .from("appointments")
    .update(updates)
    .eq("id", id)
    .select(`
      *,
      clients(name),
      services(name, duration_minutes)
    `)
    .single();

  if (error) throw error;
  return data;
};