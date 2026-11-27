import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { useI18n } from '../i18n.jsx';
import { SEO } from '../components/SEO.jsx';
import { ScrollReveal } from '../components/ScrollReveal';
import { useTheme } from '../context/ThemeContext';
import { 
  Globe, 
  Smartphone, 
  Cpu, 
  Zap, 
  Gamepad2, 
  Cloud,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { buildCanonicalUrl, buildWebPageSchema } from '../data/schema';
import { ContactActions } from '../components/ContactActions';

// Import local images
import webImg from '../assets/images/online-commerce.jpg';
import appImg from '../assets/images/planning application.webp';
import softwareImg from '../assets/images/software-development.jpg';
import aiImg from '../assets/images/optimum tech digital shop.webp';
import gamingImg from '../assets/images/optimum tech gaming.webp';
import consultationImg from '../assets/images/optimum tech online meeting.webp';
import { resourceTopics } from '../data/siteMeta';

const ServiceCard = ({ id, icon: Icon, title, desc, items, image, delay = 0 }) => {
  const { theme } = useTheme();
  return (
    <ScrollReveal delay={delay} className="h-full">
      <div className={`group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border shadow-2xl transition-all duration-500 hover:-translate-y-1 ${
        theme === 'dark' 
          ? 'border-white/10 bg-[#0D0D0F] hover:border-[#0A84FF]/30' 
          : 'border-black/10 bg-gray-500/10 backdrop-blur-2xl hover:border-[#0A84FF]/30 shadow-xl'
      }`}>
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A84FF]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
        
        {/* Service Image Section */}
        <div className="relative h-44 w-full overflow-hidden sm:h-48">
          <img 
            src={image} 
            alt={title} 
            loading="lazy"
            decoding="async"
            width="960"
            height="960"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-70 group-hover:opacity-90"
          />
          <div className={`absolute inset-0 bg-gradient-to-t via-transparent to-transparent ${
            theme === 'dark' ? 'from-[#0D0D0F]' : 'from-white'
          }`} />
          
          <div className="absolute bottom-4 left-6 sm:left-8">
            <div className="w-12 h-12 rounded-xl bg-[#0A84FF]/20 backdrop-blur-md flex items-center justify-center group-hover:scale-110 transition-transform duration-500 border border-white/10">
              <Icon className="w-6 h-6 text-[#0A84FF]" />
            </div>
          </div>
        </div>

        <div className="flex flex-grow flex-col p-6 pt-4 sm:p-8 sm:pt-4">
          <h3 className={`text-2xl md:text-3xl font-bold mb-4 tracking-tight ${
            theme === 'dark' ? 'text-white' : 'text-black'
          }`}>
            {title}
          </h3>
          
          <p className={`font-light leading-relaxed mb-6 flex-grow ${
            theme === 'dark' ? 'text-white/70' : 'text-black/70'
          }`}>
            {desc}
          </p>

          <ul className="space-y-3 mb-8">
            {items.map((item, i) => (
              <li key={i} className={`flex items-center gap-3 font-light text-sm ${
                theme === 'dark' ? 'text-white/70' : 'text-black/70'
              }`}>
                <CheckCircle2 className="w-4 h-4 text-[#0A84FF]/50" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <Link 
            to={`/contact?type=${id}`}
            className="group/link relative z-20 mt-auto inline-flex min-h-11 items-center gap-2 font-semibold text-[#0A84FF]"
          >
            <span>Demander un devis</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
          </Link>
        </div>
      </div>
    </ScrollReveal>
  );
};

export const Services = () => {
  const { t } = useI18n();
  const { theme } = useTheme();

  const servicesData = [
    {
      id: 'web',
      icon: Globe,
      title: t('services.web.title'),
      desc: t('services.web.desc'),
      items: t('services.web.items'),
      image: webImg
    },
    {
      id: 'app',
      icon: Smartphone,
      title: t('services.mobile.title'),
      desc: t('services.mobile.desc'),
      items: t('services.mobile.items'),
      image: appImg
    },
    {
      id: 'software',
      icon: Cpu,
      title: t('services.software.title'),
      desc: t('services.software.desc'),
      items: t('services.software.items'),
      image: softwareImg
    },
    {
      id: 'ai',
      icon: Zap,
      title: t('services.automation.title'),
      desc: t('services.automation.desc'),
      items: t('services.automation.items'),
      image: aiImg
    },
    {
      id: 'games',
      icon: Gamepad2,
      title: t('services.games.title'),
      desc: t('services.games.desc'),
      items: t('services.games.items'),
      image: gamingImg
    },
    {
      id: 'consultation',
      icon: Cloud,
      title: t('services.infra.title'),
      desc: t('services.infra.desc'),
      items: t('services.infra.items'),
      image: consultationImg
    }
  ];

  return (
    <div className={`ux-page relative flex min-h-screen flex-col overflow-x-hidden transition-colors duration-500 ${
      theme === 'dark' ? 'bg-[#050505] text-white' : 'bg-[#F5F5F7] text-black'
    }`}>
      <SEO
        path="/services"
        title="Sites web, applications et solutions digitales sur mesure | Optimum Tech"
        description="Découvrez les services d’Optimum Tech : création de sites web, web apps, logiciels sur mesure, outils internes, automatisations utiles et visibilité digitale pour entreprises à Montpellier et Sète, dans l’Hérault et en France."
        keywords="services Optimum Tech, création site web, web app sur mesure, logiciel sur mesure, automatisation IA, agence digitale hérault, développeur web sète"
        schema={[
          buildWebPageSchema({
            path: '/services',
            title: 'Sites web, applications et solutions digitales sur mesure | Optimum Tech',
            description:
              'Découvrez les services d’Optimum Tech : création de sites web, web apps, logiciels sur mesure, outils internes, automatisations utiles et visibilité digitale pour entreprises à Montpellier et Sète, dans l’Hérault et en France.',
          }),
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Accueil',
                item: buildCanonicalUrl('/'),
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Services',
                item: buildCanonicalUrl('/services'),
              },
            ],
          },
        ]}
      />
      <Navbar />

      <main className="service-main container relative z-10 mx-auto flex-grow px-5 pb-20 pt-28 sm:px-6 sm:pt-32">
        <ScrollReveal className="mb-14 text-center md:mb-20">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-[#0A84FF]">Expertises Optimum Tech</p>
          <h1 className="mb-6 text-4xl font-bold leading-[1.02] tracking-tight sm:text-5xl md:text-7xl">
            {t('services.title')}
          </h1>
          <p className="mx-auto max-w-3xl text-base font-light leading-8 opacity-60 sm:text-lg md:text-xl">
            {t('services.subtitle')}
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {servicesData.map((service, i) => (
            <ServiceCard 
              key={service.id}
              {...service}
              delay={i * 0.1}
            />
          ))}
        </div>

        <section className="mt-20 grid gap-6 lg:grid-cols-3">
          {[
            {
              to: '/creation-site-web',
              title: 'Création de site web',
              desc: 'Page service dédiée aux besoins de site web, site vitrine et refonte.',
            },
            {
              to: '/application-web-sur-mesure',
              title: 'Applications et outils sur mesure',
              desc: 'Web apps, logiciels et interfaces utiles pour structurer un besoin métier réel.',
            },
            {
              to: '/referencement-seo',
              title: 'Référencement SEO',
              desc: 'Page service dédiée aux recherches SEO locales et commerciales.',
            },
            {
              to: '/automatisation-ia',
              title: 'Automatisation IA',
              desc: 'Page service dédiée aux entreprises qui veulent automatiser avec méthode.',
            },
            {
              to: '/audit-cybersecurite',
              title: 'Audit de cybersécurité',
              desc: 'Revue des accès, protections et configurations, avec un plan de correction priorisé.',
            },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`rounded-[2rem] border p-6 transition ${
                theme === 'dark'
                  ? 'border-white/10 bg-white/5 hover:border-[#0A84FF]/30'
                  : 'border-black/10 bg-white/75 hover:border-[#0A84FF]/30 shadow-lg'
              }`}
            >
              <h2 className="text-2xl font-bold tracking-tight">{item.title}</h2>
              <p className={`mt-4 text-sm leading-7 ${theme === 'dark' ? 'text-white/72' : 'text-black/72'}`}>
                {item.desc}
              </p>
            </Link>
          ))}
        </section>

        <section className={`mt-20 rounded-[2.5rem] border p-8 md:p-12 ${
          theme === 'dark' ? 'border-white/10 bg-white/5' : 'border-black/10 bg-white/80 shadow-xl'
        }`}>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Pages utiles selon le type de besoin
          </h2>
          <p className={`mt-5 max-w-4xl text-base leading-8 ${theme === 'dark' ? 'text-white/74' : 'text-black/74'}`}>
            Certaines entreprises ont d’abord besoin d’un site plus crédible et mieux structuré.
            D’autres ont besoin d’un outil ou d’une application plus opérationnelle. Voici les
            pages les plus utiles pour cadrer ces situations.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {[
              ['/site-internet-dentiste', 'Site internet pour dentiste', 'Pour les cabinets dentaires qui veulent un site clair, rassurant et mobile.'],
              ['/site-internet-medecin', 'Site internet pour médecin', 'Pour présenter un cabinet avec sobriété, clarté et accès simple à l’information.'],
              ['/site-internet-entreprise-locale', 'Site internet pour entreprise locale', 'Pour les artisans, commerces, indépendants, services et PME.'],
              ['/application-web-sur-mesure', 'Application web sur mesure', 'Pour les entreprises qui ont besoin d’un portail, dashboard ou espace d’usage.'],
              ['/logiciel-sur-mesure', 'Logiciel sur mesure', 'Pour un outil métier, un flux interne ou un logiciel plus adapté au réel.'],
            ].map(([to, title, desc]) => (
              <Link
                key={to}
                to={to}
                className={`rounded-[1.6rem] border p-5 transition ${
                  theme === 'dark'
                    ? 'border-white/10 bg-black/20 hover:border-[#0A84FF]/30'
                    : 'border-black/10 bg-black/5 hover:border-[#0A84FF]/30'
                }`}
              >
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-3 text-sm leading-7">{desc}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className={`mt-20 rounded-[2.5rem] border p-8 md:p-12 ${
          theme === 'dark' ? 'border-white/10 bg-white/5' : 'border-black/10 bg-white/80 shadow-xl'
        }`}>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Comment la structure du site reflète les offres les plus utiles
          </h2>
          <div className={`mt-5 max-w-4xl space-y-4 text-base leading-8 ${theme === 'dark' ? 'text-white/74' : 'text-black/74'}`}>
            <p>Pour améliorer la lisibilité de l’offre et la visibilité locale d’Optimum Tech, nous concentrons l’architecture sur les intentions commerciales les plus fortes : création de site web, agence web, développeur web, référencement SEO, automatisation et pages de solutions digitales utiles.</p>
            <p>Le hub services relaie ces pages afin d’aider Google à comprendre les grandes thématiques du site tout en montrant aux visiteurs que l’offre couvre aussi les applications, outils sur mesure et besoins opérationnels.</p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {[
              ['/creation-site-web-montpellier', 'Création de site web Montpellier'],
              ['/creation-site-web-sete', 'Création site web Sète'],
              ['/agence-web-herault', 'Agence web Hérault'],
              ['/referencement-seo-sete', 'SEO Sète'],
              ['/automatisation-ia-occitanie', 'Automatisation IA Occitanie'],
            ].map(([to, label]) => (
              <Link
                key={to}
                to={to}
                className={`rounded-[1.5rem] border px-4 py-4 transition ${
                  theme === 'dark'
                    ? 'border-white/10 bg-black/20 hover:border-[#0A84FF]/30'
                    : 'border-black/10 bg-black/5 hover:border-[#0A84FF]/30'
                }`}
              >
                {label}
              </Link>
            ))}
          </div>
        </section>

        <section className={`mt-20 rounded-[2.5rem] border p-8 md:p-12 ${
          theme === 'dark' ? 'border-white/10 bg-white/5' : 'border-black/10 bg-white/80 shadow-xl'
        }`}>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Ce que nous faisons avant de proposer une solution
          </h2>
          <div className={`mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4 ${theme === 'dark' ? 'text-white/74' : 'text-black/74'}`}>
            {[
              ['Clarifier le besoin', 'Objectif commercial, maturité digitale, type de clients et contraintes internes.'],
              ['Choisir le bon niveau d’outil', 'Site vitrine, refonte, web app, logiciel métier, SEO local ou automatisation ciblée.'],
              ['Éviter le superflu', 'Pas de complexité ajoutée si une structure plus simple suffit déjà à mieux convertir.'],
              ['Relier contenu et conversion', 'Pages, appels à l’action, contact et maillage sont pensés ensemble.'],
            ].map(([title, desc]) => (
              <div
                key={title}
                className={`rounded-[1.6rem] border p-5 ${
                  theme === 'dark' ? 'border-white/10 bg-black/20' : 'border-black/10 bg-black/5'
                }`}
              >
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="mt-3 text-sm leading-7">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className={`mt-20 rounded-[2.5rem] border p-8 md:p-12 ${
          theme === 'dark' ? 'border-white/10 bg-white/5' : 'border-black/10 bg-white/80 shadow-xl'
        }`}>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Ressources utiles avant de choisir une prestation
          </h2>
          <p className={`mt-5 max-w-4xl text-base leading-8 ${theme === 'dark' ? 'text-white/74' : 'text-black/74'}`}>
            Si vous comparez plusieurs options ou plusieurs prestataires, ces guides vous
            aideront à mieux comprendre ce qui a de la valeur pour votre entreprise avant de
            demander un devis.
          </p>
          <div className="mt-8 grid gap-4 lg:grid-cols-3">
            {resourceTopics.map((topic) => (
              <div
                key={topic.title}
                className={`rounded-[1.6rem] border p-5 ${
                  theme === 'dark' ? 'border-white/10 bg-black/20' : 'border-black/10 bg-black/5'
                }`}
              >
                <h3 className="text-xl font-semibold">{topic.title}</h3>
                <p className={`mt-3 text-sm leading-7 ${theme === 'dark' ? 'text-white/70' : 'text-black/70'}`}>
                  {topic.description}
                </p>
                <Link to={topic.links[0]} className="mt-5 inline-flex text-sm font-semibold text-[#0A84FF]">
                  Lire le guide correspondant
                </Link>
              </div>
            ))}
          </div>
        </section>

        <ScrollReveal className="mt-20 md:mt-28">
          <div className={`group relative overflow-hidden rounded-[2rem] border p-7 text-center shadow-2xl sm:p-10 md:p-16 ${
            theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-gray-500/10 border-black/10 backdrop-blur-2xl shadow-2xl'
          }`}>
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A84FF]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            <h2 className="mb-7 text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-6xl">
              {t('contact_v2.readyTitle') || 'Prêt à transformer votre idée ?'}
            </h2>
            <Link
              to="/contact"
              className="inline-flex min-h-12 items-center gap-3 rounded-xl bg-[#0A84FF] px-7 py-3.5 text-base font-bold text-white shadow-xl shadow-[#0A84FF]/20 transition-all hover:-translate-y-0.5 hover:bg-[#0576e6] sm:text-lg"
            >
              {t('contact_v2.launchProject') || 'Lancer votre projet'}
              <ArrowRight className="w-6 h-6" />
            </Link>
            <ContactActions includeContactPage className="mt-6 justify-center" />
          </div>
        </ScrollReveal>
      </main>

      <Footer />
    </div>
  );
};
