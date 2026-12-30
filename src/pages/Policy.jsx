import { PolicyPage, PolicySection } from '../components/PolicyPage';
import { siteMeta } from '../data/siteMeta';

export const Policy = () => (
  <PolicyPage
    path="/policy"
    title="Mentions légales"
    description="Le site optimumtech.fr présente les services d’Optimum Tech, ses réalisations et ses guides pour les entreprises."
  >
    <PolicySection title="Éditeur et contact">
      <p>
        Optimum Tech accompagne les entreprises à Montpellier, à Sète et dans l’Hérault.
        Pour poser une question sur le site ou signaler une erreur, écrivez à{' '}
        <a href={siteMeta.emailHref}>{siteMeta.email}</a> ou appelez le{' '}
        <a href={siteMeta.phoneHref}>{siteMeta.phone}</a>.
      </p>
    </PolicySection>
    <PolicySection title="Hébergement">
      <p>
        Le site est hébergé sur Cloudflare Pages par Cloudflare, Inc., 101 Townsend Street,
        San Francisco, CA 94107, États-Unis.{' '}
        Vous pouvez joindre son service commercial au{' '}
        <a href="tel:+18889935273">+1 888 993 5273</a>.
      </p>
    </PolicySection>
    <PolicySection title="Guides, projets et droits d’utilisation">
      <p>
        Les <a href="/blog/">guides</a> proposent des méthodes pour préparer un projet.
        Les exemples de budget sont indicatifs. Seul un devis précise les prestations
        proposées pour votre demande.
      </p>
      <p>
        Les textes, visuels, vidéos, marques et logos présentés dans les{' '}
        <a href="/realisations/">réalisations</a> appartiennent à leurs titulaires respectifs.
        Pour réutiliser un contenu au-delà des usages autorisés par la loi, demandez
        l’autorisation du titulaire des droits.
      </p>
    </PolicySection>
  </PolicyPage>
);
