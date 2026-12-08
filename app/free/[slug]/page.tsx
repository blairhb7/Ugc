import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getResource, resources } from '../resources';
import CopyButton from '../CopyButton';
import Vault from '../Vault';

export function generateStaticParams() {
  return resources.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const r = getResource(slug);
  return r ? { title: `${r.title} | Blair Chappell`, description: r.summary } : {};
}

export default async function FreePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const r = getResource(slug);
  if (!r) notFound();

  return (
    <main className="freeWrap">
      <Link href="/free" className="freeBack">← All free guides</Link>
      <p className="freeEyebrow">
        {r.tool} · Updated {r.updated}
      </p>
      <h1 className="freeTitle anton">{r.title}</h1>
      <p className="freeLead">{r.summary}</p>

      {r.blocks.map((b, i) => (
        <section key={i} className="freeCard">
          <h2 className="freeCardTitle">{b.title}</h2>
          {b.type === 'steps' && (
            <ol className="freeSteps">
              {b.items.map((s, j) => (
                <li key={j}>{s}</li>
              ))}
            </ol>
          )}
          {b.type === 'note' && <p className="freeText">{b.text}</p>}
          {b.type === 'prompt' && (
            <>
              <div className="freePromptRow">
                <pre className="freePrompt">{b.text}</pre>
                <CopyButton text={b.text} />
              </div>
              {b.note && <p className="freeNote">{b.note}</p>}
            </>
          )}
          {b.type === 'links' && (
            <ul className="freeLinks">
              {b.items.map((l, j) => (
                <li key={j}>
                  <a href={l.url} target="_blank" rel="noopener noreferrer">
                    {l.label} ↗
                  </a>
                  {l.note && <span className="freeNote">{l.note}</span>}
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <section className="freeSources">
        <h2 className="freeCardTitle">Sources</h2>
        <ul>
          {r.sources.map((s) => (
            <li key={s.url}>
              <a href={s.url} target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <Vault source={r.slug} />

      <footer className="freeFoot">
        <p>
          Made by <a href="https://www.instagram.com/blair.fwd/">@blair.fwd</a>. Features and plans change, so check
          the sources above if something looks different.
        </p>
      </footer>
    </main>
  );
}
