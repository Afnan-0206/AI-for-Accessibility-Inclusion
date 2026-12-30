import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FileText, Calendar, Volume2, ShieldCheck, Languages, ArrowRight, Upload } from 'lucide-react';

const features = [
  { title: 'Simple explanations', description: 'Get a summary of complicated notices in plain language.', icon: FileText },
  { title: 'Actions and deadlines', description: 'Review suggested steps, dates and amounts against your original notice.', icon: Calendar },
  { title: 'Read aloud and voice input', description: 'Listen to explanations and optionally ask questions using your voice, depending on browser support.', icon: Volume2 },
];

const steps = [
  ['Upload a sample or document', 'Choose a readable image or PDF. Start with a synthetic or redacted document.'],
  ['Choose a language', 'Select English, Kannada or Hindi for your explanation.'],
  ['Review before you act', 'Compare the explanation with the original notice and check important details with official sources.'],
];

export default function LandingPage() {
  const { isAuthenticated } = useAuth();
  const ctaDestination = isAuthenticated ? '/dashboard' : '/login';
  return (
    <div className="samajh-start bg-[#faf8f2] text-[#252820] min-h-screen">
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-12 sm:py-20 grid lg:grid-cols-[1.25fr_0.75fr] items-center gap-10">
        <div>
          <p className="text-sm font-bold text-emerald-900 mb-4 flex items-center gap-2"><ShieldCheck className="w-5 h-5" aria-hidden="true" /> Document understanding assistant</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">Understand important documents in your language.</h1>
          <p className="mt-5 text-lg leading-relaxed max-w-xl">Take a readable photo or upload a PDF. Samajh helps you understand the notice, identify next steps, and ask questions about unfamiliar terms.</p>
          <div className="mt-5 flex flex-wrap gap-2 items-center text-sm">
            <Languages className="w-5 h-5" aria-hidden="true" /><span className="font-semibold">Available in:</span>
            {['English', 'ಕನ್ನಡ (Kannada)', 'हिन्दी (Hindi)'].map(language => <span key={language} className="bg-white border border-stone-300 px-3 py-2 rounded">{language}</span>)}
          </div>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Link to={ctaDestination} className="min-h-12 px-5 py-3 inline-flex gap-2 justify-center items-center text-base font-bold rounded-md bg-emerald-900 text-white hover:bg-emerald-800"><Upload className="h-5 w-5" aria-hidden="true" /> Explain a document <ArrowRight className="w-5 h-5" aria-hidden="true" /></Link>
            <a href="#how-it-works" className="min-h-12 px-5 py-3 inline-flex justify-center items-center font-semibold border-2 border-stone-400 rounded-md hover:bg-stone-100">How it works</a>
          </div>
        </div>
        <aside className="bg-white rounded-lg border border-stone-300 p-6 sm:p-7">
          <h2 className="text-lg font-bold tracking-tight">Before uploading</h2>
          <p className="mt-2 leading-relaxed">This is an assistive prototype, not an official government service or legal or financial advice.</p>
          <p className="mt-3 leading-relaxed">Configured AI analysis processes the document through Gemini and saves the explanation in your account history. Use synthetic or redacted documents when testing.</p>
          <p className="mt-3 font-semibold">Always confirm amounts and deadlines against the original notice.</p>
        </aside>
      </section>
      <section aria-labelledby="samajh-features" className="border-t border-stone-300 max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-12">
        <h2 id="samajh-features" className="text-2xl sm:text-3xl font-bold mb-6">What Samajh helps you do</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {features.map(({ title, description, icon: Icon }) => (
            <article key={title} className="bg-white border border-stone-300 rounded-md p-5">
              <Icon className="h-7 w-7 text-emerald-900" aria-hidden="true" />
              <h3 className="text-lg font-bold mt-3">{title}</h3><p className="mt-2 leading-relaxed">{description}</p>
            </article>
          ))}
        </div>
      </section>
      <section id="how-it-works" aria-labelledby="samajh-how" className="max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-12 scroll-mt-24">
        <h2 id="samajh-how" className="text-2xl sm:text-3xl font-bold mb-6">How it works</h2>
        <ol className="grid md:grid-cols-3 gap-5 list-none">
          {steps.map(([title, description], index) => (
            <li key={title} className="border-t-2 border-emerald-900 pt-4">
              <span className="inline-flex w-9 h-9 rounded-full bg-emerald-900 text-white font-bold items-center justify-center">{index + 1}</span>
              <h3 className="text-lg font-bold mt-3">{title}</h3><p className="mt-2 leading-relaxed">{description}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
