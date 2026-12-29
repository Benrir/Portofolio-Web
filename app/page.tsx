"use client";

import Deck, { Slide } from "@/components/Deck";
import Profile from "@/components/Profile";
// import About from "@/components/About";
import Projects from "@/components/Projects";
import Publication from "@/components/Publication";
import Experience from "@/components/Experience";
import HobbyCarousel from "@/components/Hobby";

const slides: Slide[] = [
  { id: "profile", content: <Profile /> },
  // Hidden for now, its text is on the home slide. To bring it back, restore
  // this line, its import above, and its tab in Navbar.tsx.
  // { id: "about", content: <About /> },
  { id: "projects", content: <Projects /> },
  { id: "experiences", content: <Experience /> },
  { id: "publications", content: <Publication /> },
  { id: "hobbies", content: <HobbyCarousel /> },
];

export default function Home() {
  return <Deck slides={slides} />;
}
