export default function Skills() {
const skills = [
{ name: "HTML", desc: "Web structure" },
{ name: "CSS", desc: "Styling & Layouts" },
{ name: "JavaScript", desc: "Web logic" },
{ name: "TypeScript", desc: "Typed JavaScript" },
{ name: "React", desc: "UI components" },
{ name: "Next.js", desc: "React Framework" },
{ name: "Tailwind CSS", desc: "Utility CSS" },
{ name: "Node.js", desc: "Backend runtime" },
{ name: "Git", desc: "Version control" },
{ name: "GitHub", desc: "Code hosting" },
];
return (
<section id="skills" className="py-16 bg-slate-50 px-4">
<div className="max-w-5xl mx-auto">
<h2 className="text-3xl font-bold text-center text-black">My <span className="text-indigo-600">Skills</span></h2>
<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mt-10">
{skills.map((skill) => (
<div key={skill.name} className="bg-white p-6 rounded-xl border text-center hover:shadow-md text-black">
<h3 className="font-bold text-lg text-black">{skill.name}</h3>
<p className="text-xs text-black">{skill.desc}</p>
</div>
))}
</div>
</div>
</section>
);
}