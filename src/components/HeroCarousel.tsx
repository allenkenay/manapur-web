"use client";
import React, { useState, useEffect } from "react";

const slides = [
  {
    image: "/assets/banner1.jpg",
    title: "Más que puertas,\ndiseñamos el inicio de cada historia.",
    subtitle: "Calidad, estilo y seguridad para el hogar",
    button: { text: "Ver Catálogo", href: "#catalogo" },
  },
  {
    image: "/assets/banner2.jpg",
    title: "Instalaciones industriales en manos de expertos",
    subtitle: "La tecnología en manos de artesanos amantes de la madera",
    button: { text: "Cotizar Ahora", href: "#contacto" },
  },
];

const AUTO_INTERVAL = 5000;

const HeroCarousel = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => {
      setActive((prev) => (prev + 1) % slides.length);
    }, AUTO_INTERVAL);
    return () => clearTimeout(timer);
  }, [active, paused]);

  const goTo = (idx: number) => setActive(idx);

  return (
    <section
      className="w-full flex flex-col items-center justify-center mt-16 relative px-2 sm:px-4"
      style={{height:'400px', background:'#222'}} 
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div style={{position:'absolute', inset:0, width:'100%', height:'400px', zIndex:0}}>
        {slides.map((slide, idx) => (
          <img
            key={idx}
            src={slide.image}
            alt={slide.title}
            style={{
              width:'100%', height:'100%', objectFit:'cover', objectPosition:'center', display:'block',
              position:'absolute', top:0, left:0, zIndex:0,
              opacity: active === idx ? 1 : 0,
              transition: 'opacity 1s cubic-bezier(0.4,0,0.2,1)'
            }}
          />
        ))}
      </div>
      <div style={{position:'absolute', top:0, left:0, width:'100%', height:'400px', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', background:'rgba(0,0,0,0.4)', zIndex:1, paddingLeft: '1rem', paddingRight: '1rem'}}>
        <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg text-center whitespace-pre-line">{slides[active].title}</h1>
        <p className="text-base xs:text-lg md:text-xl text-white mb-6 drop-shadow text-center">{slides[active].subtitle}</p>
        <a
          href={slides[active].button.href}
          className="text-white font-semibold py-3 px-6 rounded shadow"
          style={{
            background: '#c07136',
            border: 'none',
            transition: 'background 0.2s',
          }}
          onMouseOver={e => (e.currentTarget.style.background = '#a55a23')}
          onMouseOut={e => (e.currentTarget.style.background = '#c07136')}
        >
          {slides[active].button.text}
        </a>
      </div>
      {/* Controles de puntos */}
      <div style={{position:'absolute', bottom:24, left:'50%', transform:'translateX(-50%)', display:'flex', gap:12, zIndex:10}}>
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActive(idx)}
            aria-label={`Ir al slide ${idx + 1}`}
            style={{
              width:16, height:16, borderRadius:'50%', border:'2px solid #888', background: active === idx ? '#888' : '#e5e7eb', opacity: active === idx ? 1 : 0.6, cursor:'pointer', outline:'none', boxShadow:'0 0 0 2px rgba(0,0,0,0.10)'
            }}
          />
        ))}
      </div>
      {/* Flechas */}
      <button
        onClick={() => setActive((active - 1 + slides.length) % slides.length)}
        aria-label="Anterior"
        style={{position:'absolute', left:24, top:'50%', transform:'translateY(-50%)', background:'#f3f4f6', opacity:0.9, borderRadius:'50%', padding:8, border:'1px solid #888', zIndex:10, cursor:'pointer'}}
      >
        <svg width="28" height="28" fill="none" stroke="#888" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/></svg>
      </button>
      <button
        onClick={() => setActive((active + 1) % slides.length)}
        aria-label="Siguiente"
        style={{position:'absolute', right:24, top:'50%', transform:'translateY(-50%)', background:'#f3f4f6', opacity:0.9, borderRadius:'50%', padding:8, border:'1px solid #888', zIndex:10, cursor:'pointer'}}
      >
        <svg width="28" height="28" fill="none" stroke="#888" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/></svg>
      </button>
    </section>
  );
};

export default HeroCarousel;
