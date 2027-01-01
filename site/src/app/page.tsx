import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { MassSchedule } from "@/components/mass-schedule";
import { History } from "@/components/history";
import { Priests } from "@/components/priests";
import { Announcements } from "@/components/announcements";
import { Koleda } from "@/components/koleda";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { StructuredData } from "@/components/structured-data";
import { getMassTimes, getAnnouncements, getContactInfo } from "@/lib/sheets";

export default async function Home() {
  const [massTimes, announcements, contactInfo] = await Promise.all([
    getMassTimes(),
    getAnnouncements(),
    getContactInfo(),
  ]);

  const buildDate = new Date().toLocaleDateString("pl-PL", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <>
      <StructuredData sundayMasses={massTimes.sunday} weekdayMasses={massTimes.weekday} />
      <Nav />
      <main>
        <Hero />
        <About />
        <MassSchedule
          sunday={massTimes.sunday}
          weekday={massTimes.weekday}
        />
        <History />
        <Priests />
        <Announcements announcements={announcements} buildDate={buildDate} />
        <Koleda />
        <Contact contact={contactInfo} />
      </main>
      <Footer />
    </>
  );
}
