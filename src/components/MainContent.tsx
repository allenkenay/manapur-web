"use client";
import React from "react";
import Image from "next/image";

import HeroCarousel from "../components/HeroCarousel";
import Presentation from "../sections/Presentation";
import Catalog from "../sections/Catalog";
import Advantages from "../sections/Advantages";
import ContactForm from "../components/ContactForm";
import CotizacionCarrito from "../components/CotizacionCarrito";
import CotizarFinalForm from "../components/CotizarFinalForm";

export default function MainContent() {
  const [showForm, setShowForm] = React.useState(false);
  return (
    <main>
      <HeroCarousel />
      <Presentation />
      <Catalog />
      <CotizacionCarrito onSolicitar={() => setShowForm(true)} />
      {showForm && <CotizarFinalForm />}
      <Advantages />
      <ContactForm />
    </main>
  );
}