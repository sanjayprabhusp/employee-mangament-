import Header from "../components/Header";
import ScrollFloat from "../components/ScrollFloat";
import hero from "../assets/hero.png";

export default function Product() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <section className="bg-gradient-to-r from-slate-900 to-slate-700 text-white py-24 px-8">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <ScrollFloat
              animationDuration={1}
              ease="back.inOut(2)"
              stagger={0.03}
              textClassName="text-5xl font-bold tracking-tight text-white"
            >
              Product Innovation
            </ScrollFloat>

            <p className="mt-6 text-lg text-slate-200 max-w-3xl">
              Discover our portfolio of smart enterprise products that transform operations,
              automate workflows, and deliver measurable business outcomes.
            </p>
          </div>

          <div className="flex justify-center md:justify-end">
            <img src={hero} alt="product hero" className="w-full max-w-md rounded-lg shadow-2xl" />
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-8 py-16 grid gap-10 md:grid-cols-3">
        <article className="bg-white rounded-3xl shadow-xl p-8 border border-slate-200">
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Capture360</h2>
          <p className="text-slate-600 leading-7">
            A complete CRM experience for sales teams with lead capture, follow-up automation,
            and performance analytics.
          </p>
        </article>

        <article className="bg-white rounded-3xl shadow-xl p-8 border border-slate-200">
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Libro360AI</h2>
          <p className="text-slate-600 leading-7">
            Intelligent document workflows that use AI to extract insights, automate approvals,
            and reduce manual processing time.
          </p>
        </article>

        <article className="bg-white rounded-3xl shadow-xl p-8 border border-slate-200">
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Ecom360</h2>
          <p className="text-slate-600 leading-7">
            End-to-end e-commerce platform with product catalog management, order automation,
            and real-time business reporting.
          </p>
        </article>
      </main>
    </div>
  );
}
