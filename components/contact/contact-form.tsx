"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      `Solicitud de auditoría 3h · ${company || name || "InteligenciaSevilla"}`,
    );
    const body = encodeURIComponent(
      [
        `Nombre: ${name}`,
        `Empresa: ${company}`,
        `Email: ${email}`,
        "",
        "Contexto:",
        message,
      ].join("\n"),
    );

    window.location.href = `mailto:hola@inteligenciasevilla.com?subject=${subject}&body=${body}`;
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="space-y-3">
          <span className="text-xs uppercase tracking-[0.3em] text-white/65">
            Nombre
          </span>
          <input
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-black/35 px-5 py-4 text-mist outline-none transition focus:border-white/30"
            placeholder="Tu nombre"
          />
        </label>

        <label className="space-y-3">
          <span className="text-xs uppercase tracking-[0.3em] text-white/65">
            Empresa
          </span>
          <input
            required
            value={company}
            onChange={(event) => setCompany(event.target.value)}
            className="w-full rounded-2xl border border-white/10 bg-black/35 px-5 py-4 text-mist outline-none transition focus:border-white/30"
            placeholder="Tu empresa"
          />
        </label>
      </div>

      <label className="space-y-3">
        <span className="text-xs uppercase tracking-[0.3em] text-white/65">
          Email
        </span>
        <input
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="w-full rounded-2xl border border-white/10 bg-black/35 px-5 py-4 text-mist outline-none transition focus:border-white/30"
          placeholder="tu@empresa.com"
        />
      </label>

      <label className="space-y-3">
        <span className="text-xs uppercase tracking-[0.3em] text-white/65">
          Qué quieres mejorar
        </span>
        <textarea
          required
          rows={6}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          className="w-full rounded-[1.6rem] border border-white/10 bg-black/35 px-5 py-4 text-mist outline-none transition focus:border-white/30"
          placeholder="Cuéntanos tu contexto, retos actuales y qué te gustaría explorar."
        />
      </label>

      <button
        type="submit"
        className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-ember to-flame px-6 py-3 text-sm font-medium uppercase tracking-[0.08em] text-white shadow-glow transition hover:scale-[1.01]"
      >
        Enviar solicitud
      </button>
    </form>
  );
}
