import { forwardRef } from 'react';
import { buildPostcard } from '../lib/postcard';
import type { Trip } from '../lib/trip';

interface PostcardProps {
  trip: Trip;
  onCopy: () => void;
}

/** The postcard is derived from the trip on every render; it keeps no state of its own. */
const Postcard = forwardRef<HTMLHeadingElement, PostcardProps>(function Postcard({ trip, onCopy }, headingRef) {
  const postcard = buildPostcard(trip);
  return (
    <article className="postcard" aria-labelledby="postcard-heading">
      <h3 id="postcard-heading" ref={headingRef} tabIndex={-1} className="postcard__heading">
        {postcard.heading}
      </h3>
      <p className="postcard__line">{postcard.route}</p>
      <p className="postcard__line">{postcard.emojis}</p>
      <p className="postcard__line">{postcard.signOff}</p>
      <button type="button" className="button" onClick={onCopy}>
        Copy postcard
      </button>
    </article>
  );
});

export default Postcard;
