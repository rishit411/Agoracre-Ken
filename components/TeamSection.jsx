export default function TeamSection() {
  const team = [
    {
      initials: "RB",
      name: "Rishit Bansal",
      role: "Founder, product and AI",
      blurb:
        "Background in trading systems, data heavy products, and commercial problem solving."
    },
    {
      initials: "SC",
      name: "Senior CRE Partner Network",
      role: "Valuations and structuring",
      blurb:
        "Advisors with experience across institutional portfolios, REIT structures, and SPVs."
    },
    {
      initials: "DT",
      name: "Data and engineering pod",
      role: "Digital twins and models",
      blurb:
        "Engineers focused on twin pipelines, AI models, and infrastructure designed for scale."
    }
  ];

  return (
    <section
      id="team"
      className="section bg-[#050A09] border-t border-white/5"
    >
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="section-heading">The team behind AgoraCRE</h2>
        <p className="section-subheading mb-10">
          We combine product, data, and commercial real estate experience. Every
          feature is designed with asset managers, lenders, and tenants in mind,
          not only through an engineering lens.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {team.map((member) => (
            <div key={member.name} className="card-muted">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-full bg-green-600 flex items-center justify-center text-sm font-semibold">
                  {member.initials}
                </div>
                <div>
                  <div className="font-semibold text-sm md:text-base">
                    {member.name}
                  </div>
                  <div className="text-xs text-white/60">{member.role}</div>
                </div>
              </div>
              <p className="text-xs md:text-sm text-white/75">{member.blurb}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
