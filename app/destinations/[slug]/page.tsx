import { notFound } from "next/navigation";
import { destinations } from "@/services/destinations";

type Props = PageProps<"/destinations/[slug]">;

export function generateStaticParams() {
  return destinations.map(({ slug }) => ({ slug }));
}

async function getCity({ params }: Props) {
  const { slug } = await params;
  const city = destinations.find((item) => item.slug === slug);
  if (!city) notFound();
  return city;
}

export async function generateMetadata(props: Props) {
  const city = await getCity(props);
  return { title: city.name, description: city.description };
}

export default async function DestinationPage(props: Props) {
  const city = await getCity(props);

  return (
    <>
      <h1>{city.name}</h1>
      <p>{city.description}</p>
    </>
  );
}
