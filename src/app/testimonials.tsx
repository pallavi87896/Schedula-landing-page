import React, { useState } from 'react'
import { ArrowLeft, ArrowRight, User } from 'lucide-react'

const testimonialsData = [
  {
    id: 1,
    text:
      'Schedula helped us reduce timetable errors drastically. What took 3 days earlier now takes minutes.',
    name: 'Dr. Mukherjee',
    role: 'HOD, Computer Science · Haldia Institute of Technology',
    cardBg: 'bg-blue-100',
    iconBg: 'bg-blue-300',
    iconColor: 'text-blue-700'
  },
  {
    id: 2,
    text:
      'The automatic conflict detection is a lifesaver. Teachers love how clean and accurate the output is.',
    name: 'Anita Sharma',
    role: 'Academic Coordinator · Delhi Public School',
    cardBg: 'bg-indigo-100',
    iconBg: 'bg-indigo-300',
    iconColor: 'text-indigo-700'
  },
  {
    id: 3,
    text:
      'Creating multiple timetable versions helped us pick the most balanced one. Highly recommended!',
    name: 'Rahul Joshi',
    role: 'Math Faculty · Xavier University',
    cardBg: 'bg-pink-100',
    iconBg: 'bg-pink-300',
    iconColor: 'text-pink-700'
  },
  {
    id: 4,
    text:
      'The timetable clarity has improved so much. Teachers no longer face last-minute confusions or overlaps.',
    name: 'Kavita Deshmukh',
    role: 'Senior Faculty, Physics · Pune International School',
    cardBg: 'bg-violet-100',
    iconBg: 'bg-violet-300',
    iconColor: 'text-violet-700'
  },
  {
    id: 5,
    text:
      'Schedula has made planning the entire semester incredibly smooth. Our department relies on it every week.',
    name: 'Suresh Menon',
    role: 'Department Coordinator · Christ University',
    cardBg: 'bg-slate-100',
    iconBg: 'bg-slate-300',
    iconColor: 'text-slate-700'
  }
];

const Testimonials = () => {
  // state inside component (required)
  const [index, setIndex] = useState(0);

  const n = testimonialsData.length;

  // handlers: wrap-around arithmetic
  const next = () => setIndex((i) => (i + 1) % n);
  const prev = () => setIndex((i) => (i - 1 + n) % n);

  // compute the three visible testimonials (index, index+1, index+2)
  const visible = [
    testimonialsData[index],
    testimonialsData[(index + 1) % n],
    testimonialsData[(index + 2) % n]
  ];

  return (
    <div>
      <section className="w-full py-16">
        {/* Section Header */}
        <h2 className="text-neutral-500 text-center text-[18px]">Testimonials</h2>
        <p className="text-center text-3xl font-semibold text-neutral-800 mb-10">
          What does our customer say?
        </p>
{/* MOBILE VIEW: show ALL cards */}
<div className="block md:hidden px-4 flex flex-col gap-6 max-w-5xl mx-auto">
  {testimonialsData.map((t) => (
    <div 
      key={t.id}
      className={`${t.cardBg} rounded-xl p-6 shadow-sm min-h-[230px]`}
    >
      <p className="text-neutral-700 text-md mb-5">{t.text}</p>

      <div className="flex items-center gap-3">
        <div className={`h-10 w-10 rounded-full flex items-center justify-center ${t.iconBg}`}>
          <User className={`h-4 w-4 ${t.iconColor}`} />
        </div>

        <div>
          <h4 className="font-semibold text-neutral-900">{t.name}</h4>
          <p className="text-blue-500 text-sm font-medium">{t.role}</p>
        </div>
      </div>
    </div>
  ))}
</div>

        {/* Cards Container — same grid you had (3 columns on md) */}
        {/* DESKTOP VIEW: slider */}
<div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3
gap-6 max-w-5xl mx-auto px-4 items-stretch">
  {visible.map((t) => (
    <div 
      key={t.id} 
      className={`${t.cardBg} rounded-xl p-6 min-h-[250px] h-[250px] overflow-hidden hover:shadow-md transition-all duration-300 hover:-translate-y-1 shadow-sm`}
    >
      <p className="text-neutral-700 text-md mb-5">{t.text}</p>

      <div className="flex items-center gap-3">
        <div className={`h-10 w-10 rounded-full flex items-center justify-center shrink-0 ${t.iconBg}`}>
          <User className={`h-4 w-4  ${t.iconColor}`} />
        </div>

        <div>
          <h4 className="font-semibold text-neutral-900">{t.name}</h4>
          <p className="text-blue-500 text-sm font-medium">{t.role}</p>
        </div>
      </div>
    </div>
  ))}
</div>


        {/* Arrow Buttons — same style, now wired up */}
        <div className="hidden md:flex justify-center items-center gap-4 mt-8">
          <button
            onClick={prev}
            className="h-12 w-12 rounded-full bg-white border border-neutral-300 flex items-center justify-center shadow-sm hover:bg-neutral-100 transition"
            aria-label="Previous testimonials"
          >
            <ArrowLeft className="h-5 w-5 text-neutral-700" />
          </button>

          <button
            onClick={next}
            className="h-12 w-12 rounded-full bg-blue-500 flex items-center justify-center shadow-sm hover:bg-blue-600 transition"
            aria-label="Next testimonials"
          >
            <ArrowRight className="h-5 w-5 text-white" />
          </button>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
