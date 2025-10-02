import PropTypes from "prop-types";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  LineChart, Line, CartesianGrid, Legend
} from "recharts";
import { fechaStr } from "../utils/dates";

export default function HabitsDashboard({ habits }) {
  const days = Array.from({ length: 7 }).map((_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i)); 
    const dateStr = fechaStr(date);
    console.log("dateStr: ", dateStr);
    console.log("i: ", i);
    const doneCount = habits.reduce((acc, habit) => {
      return (habit.history || []).includes(dateStr) ? acc + 1 : acc;
    }, 0);

    return {
      day: date.toLocaleDateString("es-MX", { weekday: "short" }),
      completados: doneCount,
      totalHabitos: habits.length,
      porcentaje: habits.length > 0 ? Math.round((doneCount / habits.length) * 100) : 0
    };
  });
  console.log("days: ",days);
  return (
    <div className="card p-3 my-4 shadow-sm">
      <div className="card-body">
        <h4 className="card-title mb-3">Resumen semanal de Hábitos</h4>

        <div className="row">
          <div className="col-md-6 mb-4">
            <h6>Hábitos completados por día</h6>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={days}>
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="completados" fill="#0d6efd" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Gráfica de Línea */}
          <div className="col-md-6 mb-4">
            <h6>Porcentaje de hábitos cumplidos</h6>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={days}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="porcentaje" stroke="#198754" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

HabitsDashboard.propTypes = {
  habits: PropTypes.array.isRequired
};
