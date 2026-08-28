import React from "react";

const templates = [
  {
    id: 1,
    name: "Modern Coral (Google Docs)",
    description: "A clean and modern resume template with a splash of coral color. Best for creative and tech roles.",
    category: "Creative",
    image: "/assets/templates/coral.png",
    link: "https://docs.google.com/document/d/1gCuvY04U0m1D24uSj3N10Fp82O47YjLzXmB8sI71eJ0/template/preview",
  },
  {
    id: 2,
    name: "Professional Serif (Google Docs)",
    description: "A classic, elegant serif template. Perfect for traditional industries like finance, law, or academia.",
    category: "Professional",
    image: "/assets/templates/serif.png",
    link: "https://docs.google.com/document/d/1_w5kR0lA-F6oXG_m06W7_Iu_pB9u_F53w_E3V8j8xN4/template/preview",
  },
  {
    id: 3,
    name: "Spearmint Minimal (Google Docs)",
    description: "A fresh and minimal design with spearmint accents. Great for standing out while keeping it professional.",
    category: "Minimal",
    image: "/assets/templates/spearmint.png",
    link: "https://docs.google.com/document/d/1Xq1_55w5_5m5e6Z7rV5uJ62w06sU6317L-kO8U3k8uI/template/preview",
  },
  {
    id: 4,
    name: "Executive (Microsoft Word)",
    description: "Standard executive resume template. Ideal for managerial and senior-level positions.",
    category: "Executive",
    image: "/assets/templates/executive.png",
    link: "https://view.officeapps.live.com/op/view.aspx?src=https%3A%2F%2Fcdn.create.microsoft.com%2Fcatalog-assets%2Fen-us%2Fce343500-4aff-4dfa-b337-57c78459c6ee%2FTFce343500-4aff-4dfa-b337-57c78459c6eee67d8704_wac-b3f5ca4c5fb0.docx",
  },
  {
    id: 5,
    name: "Modern Chronological (Word)",
    description: "A chronological format that focuses on your experience and achievements.",
    category: "Professional",
    image: "/assets/templates/chrono.png",
    link: "https://word.cloud.microsoft/open/onedrive/?docId=62C15CE3905DD61B%21sa662552e95a5483c9e133bdf715ea6b6&driveId=62C15CE3905DD61B&wdlcid=1033",
  },
  {
    id: 6,
    name: "Canva Resume Collection",
    description: "Explore thousands of highly customizable and visually stunning resume templates on Canva.",
    category: "Collection",
    image: "/assets/templates/canva.png",
    link: "https://www.canva.com/resumes/templates/",
  }
];

function Templates() {
  return (
    <section className="min-h-screen bg-[#020617] text-white px-5 py-16">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl md:text-5xl font-bold mb-4 text-center bg-linear-to-b from-purple-200 to-purple-500 bg-clip-text text-transparent">
          Resume Templates
        </h1>
        <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
          Choose from a selection of professionally designed templates. Click "Use Template" to open the template in its respective editor.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {templates.map((template) => (
            <div 
              key={template.id} 
              className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:border-purple-500/50 hover:bg-white/10 transition-all duration-300 flex flex-col h-full group overflow-hidden"
            >
              <div className="relative h-64 w-full overflow-hidden bg-gray-900 border-b border-white/10">
                <img 
                  src={template.image} 
                  alt={template.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020617] to-transparent opacity-60"></div>
                <span className="absolute bottom-4 left-4 inline-block px-3 py-1 bg-purple-500/80 text-white text-xs font-semibold rounded-full backdrop-blur-md shadow-lg shadow-black/30 border border-white/20">
                  {template.category}
                </span>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h2 className="text-xl font-semibold text-white group-hover:text-purple-300 transition-colors mb-3">
                  {template.name}
                </h2>
                <p className="text-gray-400 text-sm mb-6 flex-grow leading-relaxed">
                  {template.description}
                </p>
                <button
                  onClick={() => window.open(template.link, "_blank")}
                  className="w-full bg-purple-600 hover:bg-purple-500 text-white font-medium py-3 px-4 rounded-xl transition-colors shadow-lg shadow-purple-500/20 flex items-center justify-center gap-2"
                >
                  Use Template
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Templates;
