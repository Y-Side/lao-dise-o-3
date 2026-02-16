import { useState } from "react";

const AppointmentSection = () => {
  const [form, setForm] = useState({
    nombre: "",
    correo: "",
    direccion: "",
    fecha: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <section id="appointment" className="bg-lao-dark text-primary-foreground">
      <div className="max-w-4xl mx-auto px-6 py-24 md:py-36">
        {/* Location */}
        <div className="text-center mb-16 md:mb-24">
          <p className="text-[10px] tracking-editorial uppercase text-primary-foreground/50 mb-6">
            Ubicación
          </p>
          <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl italic font-light text-primary-foreground/90">
            Santo Domingo
          </h2>
        </div>

        {/* Form */}
        <div className="max-w-md mx-auto space-y-8">
          <div>
            <input
              type="text"
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              placeholder="Nombre Completo"
              className="w-full bg-transparent border-b border-primary-foreground/20 pb-3 text-sm tracking-wide text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:border-primary-foreground/50 transition-colors"
            />
          </div>
          <div>
            <input
              type="email"
              name="correo"
              value={form.correo}
              onChange={handleChange}
              placeholder="Correo Electrónico"
              className="w-full bg-transparent border-b border-primary-foreground/20 pb-3 text-sm tracking-wide text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:border-primary-foreground/50 transition-colors"
            />
          </div>
          <div>
            <input
              type="date"
              name="direccion"
              value={form.direccion}
              onChange={handleChange}
              placeholder="Fecha de la Cita"
              className="w-full bg-transparent border-b border-primary-foreground/20 pb-3 text-sm tracking-wide text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:border-primary-foreground/50 transition-colors"
            />
          </div>
          <div>
            <input
              type="text"
              name="direccion"
              value={form.direccion}
              onChange={handleChange}
              placeholder="Dirección de la Cita"
              className="w-full bg-transparent border-b border-primary-foreground/20 pb-3 text-sm tracking-wide text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:border-primary-foreground/50 transition-colors"
            />
          </div>


          <div className="pt-6">
            <button
              type="button"
              className="w-full border border-primary-foreground/30 py-4 text-[11px] tracking-editorial uppercase text-primary-foreground/80 hover:bg-primary-foreground/5 transition-colors"
            >
              Solicitar Cita
            </button>
            <p className="mt-6 text-[10px] text-center tracking-wide text-primary-foreground/40">
              Citas privadas únicamente con previa coordinación
            </p>

          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-primary-foreground/10 px-6 py-8">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] tracking-wide uppercase text-primary-foreground/40">
          <span>© 2026 Lao - Sastreria Privada</span>
          <div className="flex items-center gap-6">
            <a href="https://www.instagram.com/laoblazers/" target="_blank" className="hover:text-lao-gold/60 transition-colors">Instagram</a>
            <a href="https://wa.me/8299152598" target="_blank" className="hover:text-lao-gold/60 transition-colors">Whatsapp</a>
            <a href="mailto:info@laoblazers.com" target="_blank" className="hover:text-lao-gold/60 transition-colors">E-mail</a>
          </div>
        </div>
      </footer>
    </section>
  );
};

export default AppointmentSection;
