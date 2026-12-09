import { postcardLines } from '../lib/trip';

interface PostcardProps {
  stops: readonly { name: string; emoji: string }[];
  onCopy: (text: string) => void;
}

export default function Postcard({ stops, onCopy }: PostcardProps) {
  const [heading, route, emojis, signOff] = postcardLines(stops);
  return (
    <section className="postcard" aria-labelledby="postcard-heading">
      <h3 id="postcard-heading">{heading}</h3>
      <p>{route}</p>
      {/* Decorative: the route line already names every stop. */}
      <p aria-hidden="true">{emojis}</p>
      <p>{signOff}</p>
      <button type="button" className="button" onClick={() => onCopy(postcardLines(stops).join('\n'))}>
        Copy postcard
      </button>
    </section>
  );
}
