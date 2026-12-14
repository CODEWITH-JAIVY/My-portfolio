import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, person } from "../../../data/portfolio";
import { Booking, MapDemo, Follow, Roles } from "../../demos";
import { Flow } from "../../flow";
type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props) {
  const slug = (await params).slug;
  const p = projects.find((p) => p.slug === slug);
  return { title: p?.name + " | " + person.name, description: p?.problem };
}
export default async function Case({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0) notFound();
  const p = projects[i],
    Demo = [Booking, MapDemo, Follow, Roles][i];
  return (
    <article>
      <Link href="/#work">← All projects</Link>
      <h1>{p.name}</h1>
      <span className="tag">
        {p.date} · {p.stack}
      </span>
      <h3>Problem</h3>
      <p>{p.problem}</p>
      {slug !== "bookmyshow" && <Demo />}
      <h3>My contribution</h3>
      <p>{p.work}</p>
      <h3>Technical decision</h3>
      <p>{p.decision}</p>
      <h3>Workflow</h3>
      <Flow items={p.flow} />
      {slug === "bookmyshow" && <Demo />}
      <h3>Outcome</h3>
      <p>{p.outcome}</p>
      <h3>Limitations</h3>
      <p>{p.limit}</p>
      <div className="actions mt-8">
        {p.repos.map((repo) => (
          <a key={repo} href={person.github + "/" + repo}>
            {repo} ↗
          </a>
        ))}
        <a href={"/work/" + projects[(i + 1) % 4].slug}>Next case study →</a>
      </div>
    </article>
  );
}
