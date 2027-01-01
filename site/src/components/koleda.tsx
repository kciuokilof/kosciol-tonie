"use client";

import { useScrollReveal, revealStyle } from "@/hooks/use-scroll-reveal";
import { Home, Clock } from "lucide-react";

type Visit = {
  date: string;
  day: string;
  time: string;
  route: string;
};

// Plan kolędy (odwiedzin duszpasterskich) w Toniach 2026/2027.
// Dane zaktualizuj tutaj w kolejnych latach.
const visits: Visit[] = [
  { date: "27 grudnia 2026", day: "Niedziela", time: "od 15:00", route: "ul. Na Budzyniu" },
  { date: "28 grudnia 2026", day: "Poniedziałek", time: "od 15:00", route: "ul. Gaik do ul. Potoczek" },
  { date: "29 grudnia 2026", day: "Wtorek", time: "od 15:00", route: "ul. Gaik strona prawa, ul. Waniliowa" },
  { date: "30 grudnia 2026", day: "Środa", time: "od 15:00", route: "ul. Gaik strona lewa" },
  { date: "1 stycznia 2027", day: "Piątek", time: "od 16:00", route: "ul. Skotnica" },
  { date: "2 stycznia 2027", day: "Sobota", time: "od 15:00 / 18:30", route: "ul. Konopna (od 15:00), ul. Lniana (od 18:30)" },
  { date: "3 stycznia 2027", day: "Niedziela", time: "od 16:00", route: "ul. Azaliowa" },
  { date: "4 stycznia 2027", day: "Poniedziałek", time: "od 15:00", route: "ul. Łokietka od 185 do 253 (strona prawa)" },
  { date: "5 stycznia 2027", day: "Wtorek", time: "od 15:00", route: "ul. Łokietka od 257 do 279 (strona prawa)" },
  { date: "6 stycznia 2027", day: "Środa", time: "od 16:00", route: "ul. Jęczmienna" },
  { date: "7 stycznia 2027", day: "Czwartek", time: "od 15:00", route: "ul. Łokietka od 216 do 284 A i B (strona lewa)" },
  { date: "8 stycznia 2027", day: "Piątek", time: "od 15:00", route: "ul. Łokietka od 286 do 298" },
  { date: "9 stycznia 2027", day: "Sobota", time: "do 15:00", route: "ul. Łokietka od 300 do 326" },
  { date: "10 stycznia 2027", day: "Niedziela", time: "od 16:00", route: "ul. Gospodarska" },
  { date: "11 stycznia 2027", day: "Poniedziałek", time: "od 15:00", route: "ul. Łokietka od końca do 330" },
  { date: "12 stycznia 2027", day: "Wtorek", time: "od 15:00", route: "ul. Kaczorówka strona lewa" },
  { date: "13 stycznia 2027", day: "Środa", time: "od 15:00", route: "ul. Kaczorówka str. prawa" },
  { date: "14 stycznia 2027", day: "Czwartek", time: "od 15:00", route: "ul. Na Mostkach str. lewa do nr 19" },
  { date: "15 stycznia 2027", day: "Piątek", time: "od 15:00", route: "ul. Na Mostkach str. lewa od nr 23 do końca" },
  { date: "16 stycznia 2027", day: "Sobota", time: "od 15:00", route: "ul. Na Mostkach str. prawa" },
  { date: "18 stycznia 2027", day: "Poniedziałek", time: "od 15:00", route: "ul. Gryczana strona prawa" },
  { date: "19 stycznia 2027", day: "Wtorek", time: "od 15:00", route: "ul. Gryczana strona lewa" },
  { date: "20 stycznia 2027", day: "Środa", time: "od 17:00", route: "ul. Paszkowskiego 15, 17" },
  { date: "21 stycznia 2027", day: "Czwartek", time: "od 15:00", route: "ul. Na Zielonki od końca" },
  { date: "22 stycznia 2027", day: "Piątek", time: "od 17:00", route: "ul. Łokietka 230 A, B, C" },
  { date: "23 stycznia 2027", day: "Sobota", time: "od 15:00", route: "ul. Na Zielonki 3, 5, 7, 9, 11, 13, 15, 15A" },
  { date: "24 stycznia 2027", day: "Niedziela", time: "od 17:00", route: "ul. Zefirowa" },
  { date: "25 stycznia 2027", day: "Poniedziałek", time: "od 17:00", route: "ul. Łokietka 240 B, C, D, E, F, G" },
  { date: "26 stycznia 2027", day: "Wtorek", time: "od 17:00", route: "ul. Łokietka 242 B, D, E, F, G" },
  { date: "27 stycznia 2027", day: "Środa", time: "od 18:00", route: "ul. Łokietka 264" },
  { date: "28 stycznia 2027", day: "Czwartek", time: "od 17:00", route: "ul. Łokietka 213" },
  { date: "29 stycznia 2027", day: "Piątek", time: "od 18:00", route: "ul. Kaczorówka Apartamex" },
  { date: "30 stycznia 2027", day: "Sobota", time: "od 18:00", route: "ul. Kaczorówka 1" },
  { date: "31 stycznia 2027", day: "Niedziela", time: "od 16:00", route: "ul. Maciejkowa do nr 29" },
  { date: "1 lutego 2027", day: "Poniedziałek", time: "od 17:00", route: "ul. Maciejkowa Nowa" },
  { date: "2 lutego 2027", day: "Wtorek", time: "od 18:30", route: "ul. Łokietka 236 A, B, C" },
];

export function Koleda() {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="koleda" className="bg-white py-20 md:py-28" ref={ref}>
      <div className="mx-auto max-w-4xl px-6">
        <div className="text-center" style={revealStyle(visible, 0)}>
          <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-navy-100">
            <Home className="size-6 text-navy-600" />
          </div>
          <h2 className="font-serif text-3xl font-bold text-navy-800 md:text-4xl">
            Kolęda 2026/2027
          </h2>
          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-gold-400" />
          <p className="mx-auto mt-4 max-w-2xl text-navy-600">
            Plan odwiedzin duszpasterskich w parafii Tonie.
          </p>
        </div>

        <ul className="mt-12 divide-y divide-navy-100 overflow-hidden rounded-xl border border-navy-100 bg-white shadow-sm">
          {visits.map((v, i) => (
            <li
              key={v.date}
              className="flex flex-col gap-2 p-5 transition-colors hover:bg-navy-50 sm:flex-row sm:items-center sm:gap-6"
              style={revealStyle(visible, 150 + i * 30)}
            >
              <div className="sm:w-48 sm:shrink-0">
                <div className="font-serif text-base font-semibold text-navy-800">
                  {v.date}
                </div>
                <div className="text-sm text-navy-500">{v.day}</div>
              </div>
              <div className="flex flex-1 flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-4">
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-gold-50 px-3 py-1 text-sm font-medium text-gold-700">
                  <Clock className="size-3.5" />
                  {v.time}
                </span>
                <span className="text-navy-700">{v.route}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
