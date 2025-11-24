import { Routes, Route, Link } from "react-router-dom";
import Animais from "./pages/Animais";
import Cuidados from "./pages/Cuidados";

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">

      {/* NAVBAR */}
      <nav className="bg-card shadow-elegant px-6 py-4 flex items-center justify-between">
        
        <h1 className="text-2xl font-bold tracking-tight"
            style={{ background: "var(--gradient-primary)", WebkitBackgroundClip: "text", color: "transparent" }}>
          Zoológico
        </h1>

        <div className="flex gap-4">
          <Link 
            to="/animais" 
            className="px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition"
          >
            Animais
          </Link>

          <Link 
            to="/cuidados" 
            className="px-4 py-2 rounded-lg bg-secondary text-secondary-foreground hover:opacity-90 transition"
          >
            Cuidados
          </Link>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-6 flex justify-center">
        <div className="w-full max-w-3xl">
          <Routes>
            <Route path="/animais/*" element={<Animais />} />
            <Route path="/cuidados/*" element={<Cuidados />} />
            <Route 
              path="/" 
              element={
                <div className="text-center mt-20 bg-card p-10 rounded-xl shadow-elegant">
                  <h2 className="text-3xl font-semibold mb-4">Bem-vinda ao Sistema do Zoológico</h2>
                  <p className="text-muted-foreground">Gerencie animais e cuidados utilizando um visual moderno e elegante.</p>
                </div>
              } 
            />
          </Routes>
        </div>
      </main>
    </div>
  );
}
