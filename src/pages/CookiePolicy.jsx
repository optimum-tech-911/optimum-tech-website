import { PolicyPage, PolicySection } from '../components/PolicyPage';

export const CookiePolicy = () => (
  <PolicyPage
    path="/cookie-policy"
    title="Politique de cookies"
    description="La mesure d’audience est facultative. Pour modifier votre choix, ouvrez les paramètres, activez ou désactivez les statistiques, puis enregistrez."
  >
    <PolicySection title="Préférences et connexion">
      <p>
        Votre navigateur mémorise la langue, le thème et votre choix de mesure d’audience
        dans le stockage local. Ces préférences restent sur votre appareil jusqu’à leur
        modification ou à la suppression des données du site. Le site utilise également
        ce stockage pour maintenir la session des utilisateurs autorisés après connexion.
      </p>
    </PolicySection>
    <PolicySection title="Ce que vous autorisez en acceptant les statistiques">
      <p>
        Optimum Tech mesure les pages vues, les projets consultés et les boutons utilisés.
        Un identifiant aléatoire relie ces actions pendant la session de l’onglet.
        Google Analytics 4 peut aussi utiliser des cookies, notamment <code>_ga</code>,
        pour distinguer les visites et mesurer les demandes envoyées. La durée de ces cookies
        dépend des réglages du service et de votre navigateur.
      </p>
      <p>
        Le jeu et les guides de <a href="https://gmk.optimumtech.fr/confidentialite/">GMK Monaco Rush</a>{' '}
        reçoivent uniquement la réponse oui ou non à la demande de consentement. En cas d’accord,
        le jeu peut mesurer les débuts et les fins de partie. Vous pouvez jouer sans accepter.
      </p>
    </PolicySection>
    <PolicySection title="Publicité">
      <p>
        Les paramètres de ce site concernent les statistiques. Ils n’activent pas les cookies
        publicitaires. Lorsqu’une page propose des annonces personnalisées, votre choix
        publicitaire est demandé séparément. La{' '}
        <a href="/privacy-policy/">politique de confidentialité</a> explique le rôle de Google
        AdSense et les options de désactivation.
      </p>
    </PolicySection>
    <PolicySection title="Changer d’avis">
      <p>
        Le bouton « Modifier mes choix de cookies » en haut de cette page et le lien
        « Paramètres des cookies » en pied de page permettent de retirer votre accord.
        Le retrait arrête la mesure des visites suivantes sur ce navigateur. Pour effacer
        les cookies déjà enregistrés, utilisez les réglages de votre navigateur.
        Supprimer toutes les données d’un site peut aussi effacer vos préférences et vous déconnecter.
      </p>
    </PolicySection>
  </PolicyPage>
);
