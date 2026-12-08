import type { Metadata } from 'next';
import Link from 'next/link';
import { resources } from './resources';
import Vault from './Vault';

export const metadata: Metadata = {
  title: 'Free AI prompts and guides | Blair Chappell',
  description: 'Every prompt, setup guide and source from my AI reels. Free.',
};

export default function FreeIndex() {
  return (
    <main className="freeWrap">
      <Link href="/" className="freeBack">← Blair Chappell</Link>
      <p className="freeEyebrow">From the reels</p>
      <h1 className="freeTitle anton">Free AI prompts &amp; guides</h1>
      <p className="freeLead">Commented a word on one of my reels? Your page is below. Everything here is free.</p>

      <ul className="freeList">
        {resources.map((r) => (
          <li key={r.slug}>
            <Link href={`/free/${r.slug}`} className="freeItem">
              <span className="freeWord anton">{r.slug}</span>
              <span>
                <strong>{r.title}</strong>
                <span className="freeItemSub">{r.summary}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <Vault source="index" />

      <footer className="freeFoot">
        <p>
          Instagram <a href="https://www.instagram.com/blair.fwd/">@blair.fwd</a> · Brands:{' '}
          <a href="mailto:blairugc7@gmail.com">blairugc7@gmail.com</a>
        </p>
      </footer>
    </main>
  );
}
