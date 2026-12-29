import React from 'react';
import { CalendarDays, Clock } from 'lucide-react';
import { Language } from '../types';
import { PARTY_PHONE_E164 } from '../data/siteStats';
import { WhatsAppIcon } from './WhatsAppIcon';

/** Prochaine réunion du parti. Le lien de connexion n'est jamais publié ici : il est envoyé aux membres. */
export const MeetingBanner: React.FC<{ lang: Language }> = ({ lang }) => {
  const isAr = lang === 'ar';
  const message = isAr
    ? 'السلام عليكم، أرغب في التوصل برابط اجتماع 3 يناير.'
    : 'Bonjour, je souhaite recevoir le lien de la réunion du 3 janvier.';

  return (
    <section className="max-w-4xl mx-auto rounded-3xl border-2 border-amber-400 bg-slate-900 text-white p-6 sm:p-10 text-center space-y-4">
      <h2 className="text-2xl sm:text-3xl font-black text-amber-300">
        {isAr ? 'تعالوا نلتقي ونتحاور' : 'Venez, on se retrouve !'}
      </h2>
      <p className="text-sm sm:text-base text-slate-200">
        {isAr ? 'أمسية ودية عن بعد حول إدماج الشباب.' : 'Une soirée conviviale en ligne autour de l’inclusion des jeunes.'}
      </p>
      <div className="flex flex-wrap justify-center gap-4 font-bold">
        <span className="inline-flex items-center gap-2"><CalendarDays className="w-5 h-5" />{isAr ? 'الأحد 3 يناير 2027' : 'Dimanche 3 janvier 2027'}</span>
        <span className="inline-flex items-center gap-2"><Clock className="w-5 h-5" />{isAr ? '20:00 بتوقيت المغرب' : '20h00, heure du Maroc'}</span>
      </div>
      <a
        href={`https://wa.me/${PARTY_PHONE_E164}?text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 font-extrabold text-sm"
      >
        <WhatsAppIcon className="w-5 h-5" />
        {isAr ? 'توصلوا بالرابط عبر واتساب' : 'Recevoir le lien sur WhatsApp'}
      </a>
    </section>
  );
};
