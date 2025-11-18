import { FaLocationDot } from "react-icons/fa6";

export function Location() {
  return (
    <section className="flex items-center gap-1 hover:cursor-default">
      <FaLocationDot />
      <p>Nassau, Bahamas</p>
    </section>
  );
}
