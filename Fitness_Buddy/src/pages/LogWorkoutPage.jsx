import { useEffect, useState } from "react";
import '../styles/LogWorkout.css';

export default function WorkoutLogger() {
  const [workouts, setWorkouts] = useState(() => {
    // Load saved workouts from localStorage
    const saved = localStorage.getItem("workouts");
    return saved ? JSON.parse(saved) : [];
  });

  const [form, setForm] = useState({ exercise: "", sets: "", reps: "" });

  useEffect(() => {
    // Add page-specific body class
    document.body.classList.add("workout-logger-page");

    return () => {
      document.body.classList.remove("workout-logger-page");
    };
  }, []);

  useEffect(() => {
    // Save workouts to localStorage
    localStorage.setItem("workouts", JSON.stringify(workouts));
  }, [workouts]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddWorkout = (e) => {
    e.preventDefault();
    if (!form.exercise.trim()) return;
    setWorkouts([...workouts, { ...form, id: Date.now() }]);
    setForm({ exercise: "", sets: "", reps: "" });
  };

  const handleDeleteWorkout = (id) => {
    setWorkouts(workouts.filter((w) => w.id !== id));
  };

  return (
    <div className="workout-logger">
      <h1 className="page-title">Workout Logger</h1>
      <p className="page-subtitle">Track your workouts and monitor progress</p>

      <form className="workout-form" onSubmit={handleAddWorkout}>
        <input
          type="text"
          name="exercise"
          value={form.exercise}
          placeholder="Exercise Name"
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="sets"
          value={form.sets}
          placeholder="Sets"
          onChange={handleChange}
        />
        <input
          type="number"
          name="reps"
          value={form.reps}
          placeholder="Reps"
          onChange={handleChange}
        />
        <button type="submit">Add Workout</button>
      </form>

      <div className="workout-list">
        {workouts.length === 0 ? (
          <p className="empty-state">No workouts logged yet.</p>
        ) : (
          workouts.map((w) => (
            <div key={w.id} className="workout-card">
              <h3>{w.exercise}</h3>
              <p>
                {w.sets} sets × {w.reps} reps
              </p>
              <button onClick={() => handleDeleteWorkout(w.id)}>Delete</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
