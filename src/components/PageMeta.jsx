import { useLocation } from 'react-router-dom';
import { AUTHOR, SITE_URL } from '../config/site';

// React 19 remonte ces balises dans <head> : pas besoin de dépendance.
export const PageMeta = ({ title, description, noindex = false }) => {
  const { pathname } = useLocation();
  const url = SITE_URL + pathname;
  const fullTitle = title ? `${title} | ${AUTHOR}` : `${AUTHOR} | Portfolio`;
  const image = `${SITE_URL}/og.jpg`;

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {noindex ? <meta name="robots" content="noindex" /> : <link rel="canonical" href={url} />}
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="fr_FR" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </>
  );
};
