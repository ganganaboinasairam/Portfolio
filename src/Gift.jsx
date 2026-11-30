import React from "react";

const giftUrls = ["https://amzn.in/d/07SLLJ1R"]
export default function GiftPage() {
  return (
    <main className="gift-page wrap">
      <a className="wordmark" href="/" aria-label="Sairam home">
        SG<span>.</span>
      </a>
      <section>
        <div className="eyebrow">
          <span className="eyebrow-line" /> SEASON'S GREETINGS
        </div>
        <h1>
          Merry <em>Christmas</em>
        </h1>
        <p className="gift-message">
          Wishing you warmth, joy, and a little holiday magic.
        </p>
        {giftUrls.length > 0 ? (
          <div className="gift-links">
            {giftUrls.map((url, index) => (
              <a
                className="button button-lime"
                href={url}
                key={`${index}-${url}`}
              >
                Option {index + 1} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        ) : (
          <p className="gift-empty">Your holiday surprises are on their way.</p>
        )}
      </section>
      <span className="gift-sparkle gift-sparkle-one" aria-hidden="true">✦</span>
      <span className="gift-sparkle gift-sparkle-two" aria-hidden="true">✧</span>
      <span className="gift-sparkle gift-sparkle-three" aria-hidden="true">✦</span>
    </main>
  );
}
