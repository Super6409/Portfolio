export default function Projects() {
const projects = [
{ title: "TaskFlow App", desc: "A simple task manager to track daily learning goals.", tech: "Next.js, Tailwind CSS" },
{ title: "DevMetrics Dashboard", desc: "Analytics dashboard showing GitHub commit activity.", tech: "React, TypeScript" },
{ title: "E-Commerce Website", desc: "A responsive online shopping site with product cart.", tech: "Next.js, MongoDB" },
];
return (
<section id="projects" className="py-16 bg-white px-4">
<div className="max-w-5xl mx-auto">
<h2 className="text-3xl font-bold text-center text-black">My <span className="text-indigo-600">Projects</span></h2>
<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
{projects.map((p, index) => (
<div key={index} className="bg-white rounded-xl border overflow-hidden shadow-sm hover:shadow-md text-black">
<div className="h-40 bg-slate-100" />
<div className="p-5">
<h3 className="text-xl font-bold mb-2 text-black">{p.title}</h3>
<p className="text-sm text-black mb-4">{p.desc}</p>
<span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded">{p.tech}</span>
<div className="flex gap-2 mt-6">
<a href="https://github.com" target="_blank" className="flex-1 text-center bg-slate-100 py-2 rounded text-black text-sm">GitHub</a>
<a href="https://vercel.com" target="_blank" className="flex-1 text-center bg-indigo-600 text-white py-2 rounded text-sm">Live Demo</a>
</div>
</div>
</div>
))}
</div>
</div>
</section>
);
}