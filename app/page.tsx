"use client";

import { useState } from "react";
import Loader from "@/components/Loader";
import Nav from "@/components/Nav";
import SocialSidebar from "@/components/SocialSidebar";
import EmailSidebar from "@/components/EmailSidebar";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Articles from "@/components/Articles";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <Loader onDone={() => setLoading(false)} />}
      <Nav />
      <SocialSidebar />
      <EmailSidebar />
      <main className="mx-auto max-w-6xl">
        <Hero />
        <Experience />
        <Skills />
        <Projects />
        <Articles />
        <Contact />
      </main>
      <Footer />
    </>
  );
}