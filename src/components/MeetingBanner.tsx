import React from 'react';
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
    <section className="max-w-md mx-auto text-center space-y-4">
      <img
        src="/meeting-poster.jpg"
        width={1080}
        height={1920}
        alt={
          isAr
            ? 'تعالوا نلتقي ونتحاور: لقاء عن بعد يوم الأحد 3 يناير 2027 على الساعة 20:00 بتوقيت المغرب'
            : 'Venez, on se retrouve : réunion en ligne le dimanche 3 janvier 2027 à 20h00, heure du Maroc'
        }
        className="block w-full h-auto rounded-3xl shadow-2xl"
      />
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
