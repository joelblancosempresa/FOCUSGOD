"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { BLOG_IMAGES } from "@/lib/blog-images";
import { WHATSAPP_URL } from "@/lib/cta";
import Shell, { Go } from "../v2/Shell";

const categories = ["Todo", "Redes Sociales", "Pornografía", "Salud Digital", "Fe & Tecnología", "Oración"];

const posts = [
  {
    slug: "instagram-disenado-para-robarte-la-atencion",
    category: "Redes Sociales",
    date: "Oct 2, 2026",
    title: "Instagram fue diseñado para robarte la atención — y funciona",
    excerpt: "Los ingenieros de Meta no diseñaron una red social. Diseñaron una máquina de dopamina. Aquí está la ciencia detrás de cada función que te tiene pegado a la pantalla.",
  },
  {
    slug: "como-orar-cuando-no-sabes-que-decir",
    category: "Oración",
    date: "Oct 29, 2026",
    title: "Cómo orar cuando no sabes qué decir",
    excerpt: "Te sientas a orar y no sale nada. Una guía sencilla, basada en la Biblia, para hablar con Dios aunque no encuentres las palabras.",
  },
  {
    slug: "pornografia-cerebro-lo-que-la-ciencia-dice",
    category: "Pornografía",
    date: "Sep 28, 2026",
    title: "Lo que la pornografía le hace a tu cerebro: la neurociencia lo explica",
    excerpt: "La pornografía activa los mismos circuitos de recompensa que la cocaína. No es una metáfora — es neurología.",
  },
  {
    slug: "tiktok-scroll-infinito-dopamina",
    category: "Redes Sociales",
    date: "Sep 20, 2026",
    title: "TikTok y el scroll infinito: cómo destruyen tu concentración",
    excerpt: "El scroll infinito fue inventado por un ingeniero que lo llama 'el mayor error de su vida'.",
  },
  {
    slug: "movil-al-despertar-destruye-tu-dia",
    category: "Salud Digital",
    date: "Sep 15, 2026",
    title: "Por qué revisar el móvil al despertar destruye literalmente tu día",
    excerpt: "Los primeros 30 minutos del día determinan tu estado mental las siguientes horas.",
  },
  {
    slug: "facebook-experimento-emocional",
    category: "Redes Sociales",
    date: "Sep 8, 2026",
    title: "Facebook manipuló las emociones de 700.000 usuarios sin decirles nada",
    excerpt: "En 2014, Facebook publicó un estudio confesando que había manipulado los feeds de casi un millón de personas.",
  },
  {
    slug: "notificaciones-trampa-dopamina",
    category: "Salud Digital",
    date: "Sep 1, 2026",
    title: "La trampa de las notificaciones: por qué no puedes ignorarlas",
    excerpt: "Cada notificación activa una pequeña descarga de dopamina — suficiente para interrumpir cualquier tarea.",
  },
  {
    slug: "pantalla-antes-de-dormir-fe",
    category: "Fe & Tecnología",
    date: "Ago 25, 2026",
    title: "Pantalla antes de dormir: el enemigo silencioso de tu fe",
    excerpt: "La luz azul suprime la melatonina. El daño espiritual es igual de real.",
  },
  {
    slug: "adiccion-redes-sociales-fe-cristiana",
    category: "Fe & Tecnología",
    date: "Ago 18, 2026",
    title: "Adicción a las redes: lo que la fe cristiana sabe que la ciencia acaba de descubrir",
    excerpt: "La Biblia lleva siglos hablando de idolatría. Hoy los psicólogos lo llaman 'uso compulsivo de tecnología'.",
  },
];

function Entry({ p, big = false }: { p: (typeof posts)[number]; big?: boolean }) {
  return (
    <a href={`/blog/${p.slug}`} className={`fg2-box fg2-entry${big ? " fg2-entry--big" : ""}`}>
      <img src={BLOG_IMAGES[p.slug]} alt="" loading={big ? "eager" : "lazy"} />
      <div>
        <small>{p.category}</small>
        <h3>{p.title}</h3>
        <p>{p.excerpt}</p>
        <p>{p.date}</p>
      </div>
    </a>
  );
}

export default function Blog() {
  const [cat, setCat] = useState("Todo");
  const todo = cat === "Todo";
  const list = todo ? posts.slice(1) : posts.filter((p) => p.category === cat);
  return (
    <Shell>
      <div className="fg2-pg__hero--c">
        <span className="fg2-tag">El blog de FocusGod</span>
        <h1>Fe, mente<br />y pantalla</h1>
        <p className="fg2-pg__lead">Artículos sobre la oración, la Biblia y lo que el móvil hace con tu atención.</p>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="fg2-btn fg2-btn--lg">Únete a la comunidad<i aria-hidden="true" /><i aria-hidden="true" /></a>
      </div>
      <div className="fg2-tabs" role="group" aria-label="Categorías">
        {categories.map((c) => <button key={c} aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      {todo && <Entry p={posts[0]} big />}
      <div className="fg2-block" style={todo ? undefined : { paddingTop: 36 }}>
        <h2 className="fg2-t">{todo ? "Lo último" : cat}</h2>
        <div className="fg2-entries">{list.map((p) => <Entry key={p.slug} p={p} />)}</div>
      </div>
      <Go />
    </Shell>
  );
}
