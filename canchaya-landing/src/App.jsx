import { motion } from "framer-motion";
import { Football, Smartphone, Users, CheckCircle2 } from "lucide-react";

function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-gray-50 text-gray-800">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 bg-white shadow-md fixed w-full z-10">
        <h1 className="text-2xl font-bold text-green-600">CanchaYa</h1>
        <div className="space-x-6 hidden md:flex">
          <a href="#features" className="hover:text-green-600">Beneficios</a>
          <a href="#clientes" className="hover:text-green-600">Clientes</a>
          <a href="#contacto" className="hover:text-green-600">Contacto</a>
        </div>
        <button className="bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700 transition">
          Descargar App
        </button>
      </nav>

      {/* Hero */}
      <header className="flex flex-col items-center justify-center text-center h-screen bg-gradient-to-r from-green-500 to-green-700 text-white px-6">
        <motion.h2 
          initial={{ opacity: 0, y: -50 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.8 }}
          className="text-5xl font-extrabold mb-4"
        >
          Reserva tu cancha sintética en minutos ⚽
        </motion.h2>
        <p className="text-lg mb-6 max-w-xl">
          Con <span className="font-bold">CanchaYa</span>, conecta jugadores y dueños de canchas 
          en una sola app. Rápido, fácil y seguro.
        </p>
        <div className="space-x-4">
          <button className="bg-white text-green-700 px-6 py-3 rounded-xl font-semibold hover:bg-gray-100 transition">
            Soy Jugador
          </button>
          <button className="bg-green-900 px-6 py-3 rounded-xl font-semibold hover:bg-green-800 transition">
            Soy Dueño
          </button>
        </div>
      </header>

      {/* Beneficios */}
      <section id="features" className="py-20 px-6 max-w-6xl mx-auto">
        <h3 className="text-3xl font-bold text-center mb-12">Beneficios para todos</h3>
        <div className="grid md:grid-cols-3 gap-8">
          <motion.div 
            whileHover={{ scale: 1.05 }} 
            className="bg-white p-6 rounded-2xl shadow-md flex flex-col items-center text-center"
          >
            <Football className="h-12 w-12 text-green-600 mb-4" />
            <h4 className="font-semibold text-lg mb-2">Encuentra canchas disponibles</h4>
            <p>Consulta horarios en tiempo real y reserva al instante.</p>
          </motion.div>
          <motion.div 
            whileHover={{ scale: 1.05 }} 
            className="bg-white p-6 rounded-2xl shadow-md flex flex-col items-center text-center"
          >
            <Smartphone className="h-12 w-12 text-green-600 mb-4" />
            <h4 className="font-semibold text-lg mb-2">Gestión desde la app</h4>
            <p>Los dueños administran horarios, pagos y clientes fácilmente.</p>
          </motion.div>
          <motion.div 
            whileHover={{ scale: 1.05 }} 
            className="bg-white p-6 rounded-2xl shadow-md flex flex-col items-center text-center"
          >
            <Users className="h-12 w-12 text-green-600 mb-4" />
            <h4 className="font-semibold text-lg mb-2">Conecta con más jugadores</h4>
            <p>Únete a partidos abiertos y conoce nuevos equipos.</p>
          </motion.div>
        </div>
      </section>

      {/* Clientes */}
      <section id="clientes" className="py-20 px-6 bg-green-50">
        <h3 className="text-3xl font-bold text-center mb-12">¿Por qué usar CanchaYa?</h3>
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <CheckCircle2 className="h-10 w-10 text-green-600 mb-4" />
            <h4 className="font-semibold text-lg mb-2">Para jugadores</h4>
            <p>Ahorra tiempo buscando canchas y organiza partidos en segundos.</p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <CheckCircle2 className="h-10 w-10 text-green-600 mb-4" />
            <h4 className="font-semibold text-lg mb-2">Para dueños</h4>
            <p>Incrementa reservas y gestiona tu negocio sin complicaciones.</p>
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="py-20 px-6 max-w-3xl mx-auto text-center">
        <h3 className="text-3xl font-bold mb-6">Déjanos tu correo 📩</h3>
        <p className="mb-6">Recibe novedades y sé de los primeros en probar la app.</p>
        <form className="flex flex-col md:flex-row items-center justify-center gap-4">
          <input 
            type="email" 
            placeholder="Tu correo electrónico" 
            className="px-4 py-3 rounded-xl w-full md:w-2/3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-600"
          />
          <button className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition">
            Enviar
          </button>
        </form>
      </section>

      {/* Footer */}
      <footer className="bg-green-700 text-white text-center py-6 mt-auto">
        <p>© {new Date().getFullYear()} CanchaYa. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}

export default LandingPage;
