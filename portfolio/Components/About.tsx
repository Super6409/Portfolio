export default function About() {
return (
<section id="about" className="py-16 bg-white px-4">
<div className="max-w-5xl mx-auto">
<h2 className="text-3xl font-bold text-center text-black">About <span className="text-indigo-600">Me</span></h2>
<div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mt-10">
<img
src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
alt="Working on code" className="rounded-xl shadow-md w-full object-cover"
/>
<div className="space-y-4 text-black">
<h3 className="text-2xl font-semibold text-black">Passionate Web Developer</h3>
<p className="text-black">I am a Diploma Computer Science student passionate about building clean user interfaces.</p>
<div className="bg-slate-50 p-4 rounded-lg border text-black">
<h4 className="font-bold text-black">Education</h4>
<p className="text-sm text-black">Diploma in Computer Engineering (2nd Year)</p>
</div>
<div className="bg-slate-50 p-4 rounded-lg border text-black">
<h4 className="font-bold text-black">Career Goals</h4>
<p className="text-sm text-black">To become a Full Stack Developer and build useful web apps.</p>
</div>
</div>
</div>
</div>
</section>
);
}