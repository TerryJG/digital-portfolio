import { FaLocationDot } from "react-icons/fa6";

export function Location() {
  return(
    <section className="flex gap-1 items-center hover:cursor-default">
      <FaLocationDot />
      <p>Nassau, Bahamas</p>
    </section>
  )
}