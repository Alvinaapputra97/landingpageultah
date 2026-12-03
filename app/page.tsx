import Image from "next/image";

const birthdaySenders = ["Andhika", "Azwar", "Adi", "Alvin", "Firda"];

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
      <div className="ribbon-rain" aria-hidden="true">
        {Array.from({ length: 40 }, (_, index) => (
          <span
            className={`ribbon ribbon-color-${index % 3}`}
            key={index}
            style={{
              left: `${((index * 37) % 97) + 1}%`,
              width: `${7 + (index % 4) * 2}px`,
              height: `${22 + (index % 4) * 8}px`,
              animationDelay: `-${(index * 3) % 17}s`,
              animationDuration: `${12 + (index % 8)}s`,
            }}
          />
        ))}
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

            <div className="birthday-from">
              <p className="sender-label">Ucapan hangat dari:</p>
              <div className="sender-list">
                {birthdaySenders.map((name) => (
                  <span className="sender-pill" key={name}>
                    {name}
                  </span>
                ))}
              </div>
            </div>

          </div>

          <div className="photo-column">
            <div className="photo-frame">
              <div className="photo-topline">
                <span>HAPPY DAY</span>
                <span aria-hidden="true">✦ ✦ ✦</span>
              </div>
              <div className="photo-wrap">
                <Image
                  src="/foto-bu-gemah.png"
                  alt="Foto Bu Gemah"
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

            <div className="minion-card">
              <div className="minion-image">
                <Image
                  src="/minion.jpg"
                  alt="Sekelompok Minion"
                  fill
                  sizes="(max-width: 760px) 32vw, 160px"
                  className="minion-photo"
                />
              </div>
              <span>teman pesta ceria</span>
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

          <div className="music-area">
            <div className="music-player">
              <div className="music-track">
                <span className="music-icon" aria-hidden="true">
                  ♫
                </span>
                <div>
                  <strong>Selamat Ulang Tahun</strong>
                  <span>Jamrud</span>
                </div>
              </div>
              <audio
                autoPlay
                controls
                loop
                preload="auto"
                aria-label="Jamrud - Selamat Ulang Tahun"
              >
                <source
                  src="/jamrud-selamat-ulang-tahun.mp3"
                  type="audio/mpeg"
                />
              </audio>
            </div>
            <p className="music-caption">
              Jika belum terdengar, tekan play—browser dapat membatasi autoplay.
            </p>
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
