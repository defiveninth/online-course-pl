import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { LabPreview } from "@/components/lab-preview";
import { Features } from "@/components/features";

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LabPreview />
        <Features />
      </main>
    </>
  );
}
