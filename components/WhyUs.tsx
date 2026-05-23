import type { WhyUsContent } from "@/types/content";

export default function WhyUs({ content }: { content: WhyUsContent }) {
  const waUrl = `https://wa.me/${content.whatsappNumber}?text=${encodeURIComponent("Hi DEFA Resources, I want to know more about your services.")}`;

  return (
    <section id="why-us" className="py-20 bg-[#f0fdf4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-[#d97706] font-semibold text-sm uppercase tracking-widest mb-2">Why Choose Us</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0f3d21] mb-5">The DEFA Difference</h2>
            <p className="text-gray-600 text-base leading-relaxed mb-8">{content.intro}</p>
            <a href={waUrl} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#14532d] hover:bg-[#0f3d21] text-white font-semibold px-7 py-3 rounded-full transition-colors duration-200">
              Talk to Us
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {content.reasons.map((r) => (
              <div key={r.id} className="bg-white rounded-2xl p-6 border border-green-100 shadow-sm hover:shadow-md transition-shadow duration-200">
                <p className="text-4xl font-black text-green-100 mb-2">{r.number}</p>
                <h3 className="font-bold text-[#14532d] text-base mb-2">{r.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
