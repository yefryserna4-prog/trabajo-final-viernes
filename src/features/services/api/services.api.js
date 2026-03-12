import { supabase } from "../../../lib/supabase";

// Obtener servicios
export const getServices = async () => {
  const { data, error } = await supabase
    .from("services")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
};

// Crear servicio
export const createService = async (service) => {
  const { data: sessionData } = await supabase.auth.getSession();
  const user = sessionData.session?.user;

  const { data, error } = await supabase
    .from("services")
    .insert([
      {
        ...service,
        user_id: user.id,
      },
    ])
    .select()
    .single();

  if (error) throw error;
  return data;
};

// Actualizar servicio
export const updateService = async (id, updates) => {
  const { data, error } = await supabase
    .from("services")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

// Eliminar servicio
export const deleteService = async (id) => {
  const { error } = await supabase
    .from("services")
    .delete()
    .eq("id", id);

  if (error) throw error;
};