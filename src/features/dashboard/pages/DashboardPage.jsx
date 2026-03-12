import { supabase } from "../../../lib/supabase";
import { useNavigate } from "react-router-dom";
import { useAppointments } from "../../appointments/hooks/useAppointments";
import { useClients } from "../../clients/hooks/useClients";
import { useServices } from "../../services/hooks/useServices";

export default function DashboardPage() {
  const navigate = useNavigate();

  const { appointments } = useAppointments();
  const { clients } = useClients();
  const { services } = useServices();

  // 📊 Métricas
  const completedAppointments = appointments.filter(
    (a) => a.status === "completed"
  );

  const scheduled = appointments.filter(
    (a) => a.status === "scheduled"
  ).length;

  const cancelled = appointments.filter(
    (a) => a.status === "cancelled"
  ).length;

  const completed = completedAppointments.length;

  // 💰 Ingresos totales
  const totalRevenue = completedAppointments.reduce(
    (total, appointment) => {
      const service = services.find(
        (s) => s.id === appointment.service_id
      );

      return total + (service?.price_cents || 0);
    },
    0
  );

  // 📅 Próximas 5 citas
  const upcomingAppointments = appointments
    .filter(
      (a) =>
        a.status === "scheduled" &&
        new Date(a.date_time) > new Date()
    )
    .sort(
      (a, b) =>
        new Date(a.date_time) - new Date(b.date_time)
    )
    .slice(0, 5);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      
      {/* HEADER */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Dashboard
        </h1>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
        >
          Cerrar sesión
        </button>
      </div>

      {/* TARJETAS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        <Card title="Total Clientes" value={clients.length} color="text-blue-600" />
        <Card title="Citas Programadas" value={scheduled} color="text-yellow-500" />
        <Card title="Citas Completadas" value={completed} color="text-green-600" />
        <Card title="Citas Canceladas" value={cancelled} color="text-red-500" />
        <Card title="Servicios Activos" value={services.length} color="text-purple-600" />

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-gray-500 text-sm">
            Ingresos Totales
          </h3>
          <p className="text-3xl font-bold text-emerald-600">
            ${totalRevenue.toLocaleString()}
          </p>
        </div>

      </div>

      {/* PRÓXIMAS CITAS */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Próximas Citas
        </h2>

        {upcomingAppointments.length === 0 && (
          <p className="text-gray-500">
            No hay citas próximas.
          </p>
        )}

        <div className="space-y-4">
          {upcomingAppointments.map((appointment) => {
            const client = clients.find(
              (c) => c.id === appointment.client_id
            );

            const service = services.find(
              (s) => s.id === appointment.service_id
            );

            return (
              <div
                key={appointment.id}
                className="bg-white p-4 rounded-xl shadow-md flex justify-between items-center"
              >
                <div>
                  <p className="font-semibold text-gray-800">
                    {client?.name || "Cliente"}
                  </p>
                  <p className="text-sm text-gray-500">
                    {service?.name || "Servicio"}
                  </p>
                </div>

                <div className="text-sm text-gray-600">
                  {new Date(
                    appointment.date_time
                  ).toLocaleString()}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// 🔥 Componente reutilizable de tarjeta
function Card({ title, value, color }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h3 className="text-gray-500 text-sm">
        {title}
      </h3>
      <p className={`text-3xl font-bold ${color}`}>
        {value}
      </p>
    </div>
  );
}