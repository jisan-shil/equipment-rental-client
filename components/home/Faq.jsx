import SectionHeading from "../SectionHeading";

const faqs = [
  { q: "How do I rent equipment?", a: "Create a customer account, open an equipment page, choose your dates and quantity, then pay securely with Stripe." },
  { q: "Can I list my own equipment?", a: "Yes. Register as an owner, add your equipment with photos and terms, and it goes live after admin approval." },
  { q: "How is the rental price calculated?", a: "The total is the rental price multiplied by the number of days, weeks or months you select and the quantity you need." },
  { q: "Is my payment secure?", a: "Payments are processed by Stripe. We never store your card details." },
];

export default function Faq() {
  return (
    <section className="bg-base-200 py-20">
      <div className="mx-auto max-w-3xl px-4">
        <SectionHeading
          title="Frequently Asked Questions"
          subtitle="Quick answers to the things people ask the most."
        />
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={f.q} className="collapse collapse-arrow border border-base-300 bg-base-100">
              <input type="radio" name="faq" defaultChecked={i === 0} />
              <div className="collapse-title font-semibold">{f.q}</div>
              <div className="collapse-content text-sm opacity-80">{f.a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}