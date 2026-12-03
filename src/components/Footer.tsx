import { clinic } from "../data/clinic";

export default function Footer() {
  return (
    <footer className="flex items-center bg-navy-deep text-paper/70 lg:h-[4.5rem]">
      <div className="wrap flex flex-col gap-3 py-6 lg:py-0 text-[0.875rem] sm:flex-row sm:items-center sm:justify-between">
        <p>
          <span className="font-serif text-[1.15rem] text-paper">{clinic.name}</span>
          <span className="mx-2 opacity-50">·</span>
          {clinic.role} · {clinic.crp}
        </p>
        <p>
          {clinic.address.district}, {clinic.address.city} – {clinic.address.state}
        </p>
      </div>
    </footer>
  );
}
