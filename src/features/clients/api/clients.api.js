import { supabase } from "../../../lib/supabase";

// Obtener todos los clientes del usuario
export const getClients = async () => {
  const { data, error } = await supabase
    .from("clients")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;
  return data;
};

// Crear cliente
export const createClient = async (client) => {
  const { data: sessionData } = await supabase.auth.getSession();
  const user = sessionData.session?.user;

  const { data, error } = await supabase
    .from("clients")
    .insert([
      {
        ...client,
        user_id: user.id,
      },
    ])
    .select()
    .single();

  if (error) throw error;
  return data;
};

// Actualizar cliente
export const updateClient = async (id, updates) => {
  const { data, error } = await supabase
    .from("clients")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data;
};

// Eliminar cliente
export const deleteClient = async (id) => {
  const { error } = await supabase
    .from("clients")
    .delete()
    .eq("id", id);

  if (error) throw error;
};