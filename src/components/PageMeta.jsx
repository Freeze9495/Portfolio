import { useLocation } from 'react-router-dom';
import { AUTHOR, SITE_URL } from '../config/site';

// React 19 remonte ces balises dans <head> : pas besoin de dépendance.
export const PageMeta = ({ title, description, image = '/og.jpg', noindex = false }) => {
  const { pathname } = useLocation();
  const url = SITE_URL + pathname;
  const fullTitle = title ? `${title} | ${AUTHOR}` : `${AUTHOR} | Portfolio`;
  const imageUrl = SITE_URL + image;

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {/* La 404 est servie sous n'importe quelle adresse : elle ne doit pas en annoncer une */}
      {noindex ? <meta name="robots" content="noindex" /> : <link rel="canonical" href={url} />}
      {!noindex && <meta property="og:url" content={url} />}
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="fr_FR" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={imageUrl} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
    </>
  );
};
