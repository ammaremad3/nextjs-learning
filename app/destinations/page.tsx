import Image from "next/image";
import Link from "next/link";
import { destinations } from "@/services/destinations";

export const metadata = {
  title: "Travel destinations",
  description: "Explore Paris, London and Rome.",
};

export default function DestinationsPage() {
  return (
    <>
      <h1>Travel destinations</h1>
      {destinations.map((city) => (
        <article key={city.slug}>
          <Link href={"/destinations/" + city.slug}>
            <h2>{city.name}</h2>
            <Image
              src={"/" + city.slug + ".jpg"}
              alt={city.name}
              width={720}
              height={480}
            />
          </Link>
        </article>
      ))}
    </>
  );
}
