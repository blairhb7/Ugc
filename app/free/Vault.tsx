import VaultForm from './VaultForm';

export default function Vault({ source }: { source: string }) {
  return (
    <section className="vault">
      <p className="freeEyebrow">The Vault</p>
      <h2 className="vaultTitle anton">Every prompt and guide from my reels, in one place</h2>
      <p className="vaultText">
        New pages land every week. Join free and I'll send them to you, plus the behind-the-scenes of how I film and
        edit a week of Reels with AI. No spam, unsubscribe anytime.
      </p>
      <VaultForm source={source} />
    </section>
  );
}
