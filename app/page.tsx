import Image from "next/image";

const spotifySearchUrl =
  "https://open.spotify.com/search/Jamrud%20Selamat%20Ulang%20Tahun";

export default function Home() {
  return (
    <main className="birthday-page">
      <div className="background-confetti" aria-hidden="true">
        <span className="confetti confetti-one" />
        <span className="confetti confetti-two" />
        <span className="confetti confetti-three" />
        <span className="confetti confetti-four" />
        <span className="confetti confetti-five" />
        <span className="confetti confetti-six" />
      </div>

      <div className="page-shell">
        <header className="topbar">
          <a className="brand" href="#" aria-label="Hari spesial">
            <span className="brand-icon" aria-hidden="true">
              ✳
            </span>
            <span>hari spesial</span>
          </a>
          <span className="topbar-note">dibuat dengan banyak cinta</span>
        </header>

        <section className="birthday-card" aria-labelledby="birthday-title">
          <div className="birthday-copy">
            <div className="eyebrow">
              <span className="eyebrow-sparkle" aria-hidden="true">
                ✦
              </span>
              HARI INI PUNYA KAMU
            </div>

            <h1 id="birthday-title">
              Selamat
              <br />
              ulang tahun<span className="title-period">.</span>
            </h1>

            <p className="intro">
              Semoga hari ini dipenuhi tawa, kejutan manis, dan orang-orang
              tersayang. Semoga semua hal baik yang kamu doakan segera menjadi
              nyata!
            </p>

            <div className="wish-note">
              <span className="wish-note-icon" aria-hidden="true">
                🎂
              </span>
              <p>
                Satu tahun lebih hebat,
                <br />
                satu alasan lagi untuk bahagia.
              </p>
            </div>

            <a
              className="music-button"
              href={spotifySearchUrl}
              target="_blank"
              rel="noreferrer"
            >
              <span className="play-icon" aria-hidden="true">
                ▶
              </span>
              Putar lagu ulang tahun
              <span className="button-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
            <p className="music-caption">
              Lagu “Selamat Ulang Tahun” dari Jamrud · Spotify
            </p>
          </div>

          <div className="photo-column">
            <div className="photo-frame">
              <div className="photo-topline">
                <span>HAPPY DAY</span>
                <span aria-hidden="true">✦ ✦ ✦</span>
              </div>
              <div className="photo-wrap">
                <Image
                  src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1200&q=85"
                  alt="Dekorasi pesta ulang tahun penuh warna"
                  fill
                  priority
                  sizes="(max-width: 760px) 90vw, 42vw"
                  className="birthday-photo"
                />
                <div className="photo-label">
                  <span className="photo-label-heart" aria-hidden="true">
                    ♥
                  </span>
                  hari yang istimewa
                </div>
              </div>
              <div className="photo-bottomline">
                <span>MAKE A WISH</span>
                <span>★ ★ ★</span>
              </div>
            </div>

            <div className="floating-sticker sticker-cake" aria-hidden="true">
              🎂
            </div>
            <div className="floating-sticker sticker-star" aria-hidden="true">
              ✨
            </div>
            <div className="date-stamp">
              <span>HARI</span>
              <strong>TERBAIK</strong>
              <span>DIMULAI DI SINI</span>
            </div>
          </div>
        </section>

        <footer className="page-footer">
          <span>Semoga bahagiamu terus bertambah ♡</span>
          <span className="footer-dots" aria-hidden="true">
            ● ● ●
          </span>
        </footer>
      </div>
    </main>
  );
}
