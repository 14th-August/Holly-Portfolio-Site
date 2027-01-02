import Contact from "@/components/ui/Contact";

/* NEEDS REFACTOR: unchanged in design since the Iris site. Book Now leads here,
   but there is no booking form yet. */
export default function ContactPage() {
  return (
    <main className="w-full flex-1 min-h-screen bg-background pt-12 md:pt-16">
      <Contact />
    </main>
  );
}
