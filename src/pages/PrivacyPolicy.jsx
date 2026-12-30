import { PolicyPage, PolicySection } from '../components/PolicyPage';
import { siteMeta } from '../data/siteMeta';

export const PrivacyPolicy = () => (
  <PolicyPage
    path="/privacy-policy"
    title="Politique de confidentialité"
    description="Vous pouvez consulter le site et demander un devis sans accepter la mesure d’audience. Voici comment Optimum Tech utilise vos données et comment exercer vos droits."
  >
    <PolicySection title="Vos messages et demandes de devis">
      <p>
        Optimum Tech est responsable du traitement de vos demandes. Nous utilisons votre nom,
        votre adresse e-mail et les précisions sur votre projet pour vous répondre et, si vous le
        demandez, préparer un devis. Le téléphone et le nom de votre entreprise sont facultatifs.
        Évitez de nous transmettre des données sensibles ou des mots de passe.
      </p>
      <p>
        La préparation d’un devis repose sur les démarches précontractuelles que vous demandez.
        Pour les autres messages, nous avons un intérêt légitime à répondre à vos questions.
        Nous conservons les échanges le temps de traiter votre demande et d’en assurer le suivi.
      </p>
    </PolicySection>
    <PolicySection title="Qui reçoit les données ?">
      <p>
        Optimum Tech utilise Supabase pour enregistrer les messages du formulaire et gérer
        leur accès par les personnes autorisées à traiter votre demande.
      </p>
      <p>
        Cloudflare héberge le site. Votre navigateur contacte aussi Google Fonts pour
        afficher les polices. Ces services reçoivent des informations techniques comme
        l’adresse IP et le type de navigateur pour fournir les ressources demandées.
      </p>
      <p>
        Ces prestataires peuvent traiter des données en dehors de l’Union européenne.
        Consultez les informations sur les transferts et les garanties de{' '}
        <a href="https://www.cloudflare.com/fr-fr/privacypolicy/">Cloudflare</a>, de{' '}
        <a href="https://supabase.com/privacy">Supabase</a> et de{' '}
        <a href="https://policies.google.com/privacy/frameworks?hl=fr">Google</a>.
      </p>
    </PolicySection>
    <PolicySection title="Mesure d’audience facultative">
      <p>
        Avec votre accord, Optimum Tech enregistre dans Supabase les pages consultées,
        les projets ouverts et les clics, avec un identifiant aléatoire propre à la session.
        Google Analytics 4 mesure les visites et les envois réussis du formulaire. Il peut
        recevoir la page visitée, la provenance de la visite et certains paramètres de campagne,
        et utiliser des cookies pour reconnaître un navigateur d’une visite à l’autre.
        Nous ne transmettons pas le contenu du formulaire à Google Analytics.
      </p>
      <p>
        Votre choix s’applique aussi au jeu et aux guides de{' '}
        <a href="https://gmk.optimumtech.fr/confidentialite/">GMK Monaco Rush</a>.
        Vous pouvez retirer votre accord à tout moment dans les paramètres des cookies.
      </p>
    </PolicySection>
    <PolicySection title="Publicité et Google AdSense">
      <p>
        Les pages de présentation d’Optimum Tech ne diffusent pas d’annonces.
        Le choix relatif à la mesure d’audience ne vaut pas accord pour la publicité personnalisée.
      </p>
      <p>
        Lorsqu’une page diffuse des annonces Google AdSense, Google et ses partenaires
        publicitaires peuvent déposer ou lire des cookies et utiliser des pixels, votre
        adresse IP ou des identifiants de navigateur pour diffuser et mesurer les annonces.
        Avec votre accord, ils peuvent les personnaliser en fonction de vos visites précédentes
        sur ce site ou sur d’autres sites.
      </p>
      <p>
        Consultez <a href="https://policies.google.com/technologies/partner-sites?hl=fr">l’utilisation des données par Google sur les sites partenaires</a>.
        Vous pouvez désactiver la personnalisation dans{' '}
        <a href="https://myadcenter.google.com/?hl=fr">Mes préférences publicitaires Google</a>{' '}
        et gérer les choix proposés par d’autres régies sur{' '}
        <a href="https://www.youronlinechoices.com/fr/controler-ses-cookies/">Your Online Choices</a>.
      </p>
    </PolicySection>
    <PolicySection title="Exercer vos droits">
      <p>
        Écrivez à <a href={siteMeta.emailHref}>{siteMeta.email}</a> pour demander l’accès à vos données,
        leur rectification ou leur effacement. Selon votre situation, vous pouvez également
        demander la limitation du traitement ou la portabilité de vos données, ou vous opposer
        à un traitement fondé sur l’intérêt légitime.
      </p>
      <p>
        Vous pouvez aussi <a href="https://www.cnil.fr/fr/plaintes">adresser une réclamation à la CNIL</a>.
      </p>
    </PolicySection>
  </PolicyPage>
);
