import Header from "../components/Header";
import ScrollFloat from "../components/ScrollFloat";
import hero from "../assets/hero.png";

export default function About() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <section className="bg-gradient-to-r from-indigo-900 to-blue-800 text-white py-24 px-8">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <ScrollFloat
              animationDuration={1}
              ease="back.inOut(2)"
              stagger={0.03}
              textClassName="text-5xl font-bold tracking-tight text-white"
            >
              About Thiran 360AI
            </ScrollFloat>

            <p className="mt-6 text-lg text-slate-200 max-w-3xl">
              We build intelligent digital solutions with a vision for innovation, automation,
              and industry-leading excellence.
            </p>
          </div>

          <div className="flex justify-center md:justify-end">
            <img src={hero} alt="about hero" className="w-full max-w-md rounded-lg shadow-2xl" />
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-8 py-16 space-y-10">
        <section className="bg-white rounded-3xl shadow-xl p-10 border border-slate-200">
          <h2 className="text-3xl font-semibold text-slate-900 mb-4">Our Story</h2>
          <p className="text-slate-600 leading-8">
            The name “Thiran” symbolizes talent and ability. We combine technology,
            creativity, and domain expertise to deliver digital transformation across
            AI, IoT, mobile, and enterprise software.
          </p>
        </section>

        <section className="bg-white rounded-3xl shadow-xl p-10 border border-slate-200">
          <h2 className="text-3xl font-semibold text-slate-900 mb-4">Vision & Mission</h2>
          <p className="text-slate-600 leading-8">
            Our mission is to enable smarter businesses through automation, innovation,
            and customer-centric solutions that create measurable impact.
          </p>
        </section>

        <section className="bg-white rounded-3xl shadow-xl p-10 border border-slate-200">
          <h2 className="text-3xl font-semibold text-slate-900 mb-4">Our Values</h2>
          <ul className="space-y-3 text-slate-600 leading-7 list-disc list-inside">
            <li>Innovation through intelligence</li>
            <li>Trusted partnerships</li>
            <li>Scalable and secure solutions</li>
            <li>Customer success as priority</li>
          </ul>
        </section>
      </main>
    </div>
  );
}
