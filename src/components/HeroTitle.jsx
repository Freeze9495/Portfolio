// aria-label : sans lui, un lecteur d'écran épellerait le titre lettre par lettre.
export const HeroTitle = ({ text }) => {
  let index = 0;

  return (
    <h1 className="hero-title" aria-label={text}>
      {text.split(' ').map((word) => (
        <span key={word} className="hero-title-word" aria-hidden="true">
          {[...word].map((char, i) => (
            <span key={i} className="letter" style={{ animationDelay: `${index++ * 40 + 200}ms` }}>{char}</span>
          ))}
        </span>
      ))}
    </h1>
  );
};
