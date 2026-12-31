:root {
  --navy: #545947;
  --navy-2: #6B705C;
  --blue: #CB997E;
  --sky: #FFE8D6;
  --ink: #2c3024;
  --muted: #5f6353;
  --paper: #FFE8D6;
  --white: #ffffff;
  --line: #DDBEA9;
  --shadow: 0 18px 50px rgba(75, 80, 62, .10);
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  color: var(--ink);
  background: #FFE8D6;
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  line-height: 1.65;
}

a {
  color: inherit;
  text-decoration: none;
}

.wrap {
  width: min(1120px, calc(100% - 40px));
  margin: 0 auto;
}

header {
  position: sticky;
  top: 0;
  z-index: 10;
  background: #545947;
  backdrop-filter: blur(12px);
  color: #FFE8D6;
  border-bottom: 1px solid rgba(255, 232, 214, .18);
}

.nav {
  min-height: 72px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.brand {
  font-size: 1.2rem;
  font-weight: 850;
  letter-spacing: .08em;
}

.brand span {
  color: #CB997E;
}

nav {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  font-size: .88rem;
  color: #FFE8D6;
}

nav a:hover {
  color: #DDBEA9;
}

.hero {
  color: white;
  overflow: hidden;
  position: relative;
  background: #6B705C;
  padding: 92px 0 86px;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.35fr .65fr;
  align-items: center;
  gap: 52px;
}

.eyebrow {
  color: #DDBEA9;
  text-transform: uppercase;
  letter-spacing: .18em;
  font-size: .76rem;
  font-weight: 800;
}

h1 {
  font-size: clamp(2.5rem, 6vw, 4.8rem);
  line-height: 1.04;
  letter-spacing: -.045em;
  margin: 16px 0;
}

.hero h1 span {
  color: #FFE8D6;
}

.hero p {
  color: #f4ebe4;
  max-width: 650px;
  font-size: 1.08rem;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 28px;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 18px;
  border-radius: 10px;
  font-weight: 750;
  font-size: .92rem;
  border: 1px solid transparent;
  cursor: pointer;
}

.btn-primary {
  background: #CB997E;
  color: #26291e;
}

.btn-primary:hover {
  background: #DDBEA9;
}

.btn-outline {
  border-color: rgba(255, 232, 214, .45);
  color: #FFE8D6;
}

.btn-outline:hover {
  background: rgba(255, 232, 214, .12);
}

.portrait {
  width: min(290px, 100%);
  aspect-ratio: 4 / 5;
  margin: auto;
  border: 1px solid rgba(255, 232, 214, .28);
  border-radius: 26px;
  background: linear-gradient(145deg, rgba(255, 232, 214, .14), rgba(255, 232, 214, .04));
  display: grid;
  place-items: center;
  text-align: center;
  padding: 24px;
  box-shadow: 0 25px 70px rgba(38, 41, 30, .25);
}

.portrait-mark {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  display: grid;
  place-items: center;
  margin: 0 auto 18px;
  background: rgba(203, 153, 126, .24);
  border: 1px solid #DDBEA9;
  color: #FFE8D6;
  font-size: 2rem;
  font-weight: 800;
}

.portrait small {
  color: #FFE8D6;
}

section {
  padding: 78px 0;
}

section.white {
  background: white;
}

.section-kicker {
  color: #9e6b50;
  font-size: .75rem;
  text-transform: uppercase;
  letter-spacing: .17em;
  font-weight: 850;
}

h2 {
  margin: 8px 0 14px;
  font-size: clamp(1.8rem, 4vw, 2.65rem);
  color: #545947;
  line-height: 1.15;
  letter-spacing: -.03em;
}

.lead {
  color: var(--muted);
  max-width: 760px;
  margin: 0 0 30px;
}

.about-grid {
  display: grid;
  grid-template-columns: 1.2fr .8fr;
  gap: 26px;
  align-items: start;
}

.panel, .card {
  background: white;
  border: 1px solid #DDBEA9;
  border-radius: 18px;
  padding: 24px;
  box-shadow: var(--shadow);
}

.panel p {
  margin-top: 0;
}

.quote {
  border-left: 4px solid #CB997E;
  padding: 16px 18px;
  margin-top: 22px;
  background: #fdf3ea;
  color: #4b503e;
  border-radius: 0 12px 12px 0;
  font-weight: 700;
}

.stats {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

.stat {
  background: #6B705C;
  color: #FFE8D6;
  padding: 20px;
  border-radius: 16px;
}

.stat strong {
  display: block;
  font-size: 2rem;
  color: #FFE8D6;
  line-height: 1.1;
}

.stat span {
  color: #e6e7df;
  font-size: .84rem;
}

.grid-2, .grid-3 {
  display: grid;
  gap: 18px;
}

.grid-2 {
  grid-template-columns: repeat(2, 1fr);
}

.grid-3 {
  grid-template-columns: repeat(3, 1fr);
}

.card {
  box-shadow: none;
}

.card h3 {
  margin: 0 0 7px;
  color: #545947;
  font-size: 1.08rem;
}

.card p {
  color: var(--muted);
  margin: 0;
  font-size: .94rem;
}

.tag {
  display: inline-block;
  margin-top: 14px;
  padding: 5px 10px;
  border-radius: 999px;
  color: #4b503e;
  background: #FFE8D6;
  border: 1px solid #DDBEA9;
  font-size: .75rem;
  font-weight: 800;
}

.timeline {
  border-left: 2px solid #B7B7A4;
  margin-left: 8px;
  padding-left: 22px;
  display: grid;
  gap: 22px;
}

.timeline-item {
  position: relative;
}

.timeline-item:before {
  content: "";
  position: absolute;
  left: -29px;
  top: 7px;
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: #CB997E;
  border: 3px solid white;
  box-shadow: 0 0 0 1px #A5A58D;
}

.timeline-item h3 {
  margin: 0;
  color: #545947;
  font-size: 1.02rem;
}

.timeline-item .meta {
  color: #9e6b50;
  font-size: .82rem;
  font-weight: 750;
}

.timeline-item p {
  margin: 5px 0 0;
  color: var(--muted);
}

.skill-list {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.skill {
  padding: 9px 13px;
  background: #faf4ef;
  border: 1px solid #DDBEA9;
  border-radius: 9px;
  color: #4b503e;
  font-size: .88rem;
  font-weight: 700;
}

.muted-note {
  font-size: .82rem;
  color: var(--muted);
  margin-top: 14px;
}

.project-placeholder {
  min-height: 160px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, #FFE8D6, #f3dfd0);
  color: #6B705C;
  font-weight: 800;
  text-align: center;
  padding: 18px;
  margin-bottom: 16px;
  border: 1px dashed #A5A58D;
}

.contact {
  background: #6B705C;
  color: white;
  text-align: center;
}

.contact h2 {
  color: white;
}

.contact p {
  color: #FFE8D6;
  max-width: 650px;
  margin: 0 auto 24px;
}

footer {
  background: #4b503e;
  color: #DDBEA9;
  padding: 22px 0;
  font-size: .82rem;
  text-align: center;
}

@media (max-width: 780px) {
  .nav {
    align-items: flex-start;
    flex-direction: column;
    padding: 15px 0;
    gap: 10px;
  }

  nav {
    gap: 12px;
  }

  .hero {
    padding: 65px 0;
  }

  .hero-grid, .about-grid {
    grid-template-columns: 1fr;
  }

  .portrait {
    max-width: 230px;
  }

  .grid-3 {
    grid-template-columns: 1fr;
  }

  .grid-2 {
    grid-template-columns: 1fr;
  }

  section {
    padding: 58px 0;
  }
}
.card-cert-img {
  width: 100%;
  height: 170px;
  object-fit: cover;
  border-radius: 8px;
  background: #f1f5f9;
  border: 1px solid #e2e8f0;
  display: block;
  margin-bottom: 12px;
}
.liquid-portrait {
  width: 100%;
  aspect-ratio: 1 / 1;
  overflow: hidden;
  border-radius: 26% 32% 28% 34% / 30% 26% 34% 28%;
  animation: stickySquarePulse 0.75s ease-in-out infinite;
}

.liquid-portrait img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

@keyframes stickySquarePulse {
  0% {
    border-radius: 26% 32% 28% 34% / 30% 26% 34% 28%;
    transform: scale(1);
  }
  25% {
    border-radius: 36% 24% 34% 26% / 24% 36% 28% 32%;
    transform: scale(1.025);
  }
  50% {
    border-radius: 24% 36% 26% 34% / 36% 24% 32% 28%;
    transform: scale(0.99);
  }
  75% {
    border-radius: 34% 26% 36% 24% / 26% 34% 24% 36%;
    transform: scale(1.025);
  }
  100% {
    border-radius: 26% 32% 28% 34% / 30% 26% 34% 28%;
    transform: scale(1);
  }
}
.portrait-container{display:flex;justify-content:center;align-items:center}
.portrait-circle{width:290px;height:290px;overflow:hidden;border:none ;box-shadow:0 25px 70px rgba(38,41,30,.25);border-radius:42% 58% 61% 39% / 45% 42% 58% 55%;animation:liquidWave 6s ease-in-out infinite}
.portrait-circle img{width:100%;height:100%;object-fit:cover;display:block}
@keyframes liquidWave{0%{border-radius:42% 58% 61% 39% / 45% 42% 58% 55%}50%{border-radius:58% 42% 39% 61% / 58% 55% 45% 42%}100%{border-radius:42% 58% 61% 39% / 45% 42% 58% 55%}}
.certificate-card {
  height: auto;
  align-self: start;
  padding: 0;
  overflow: hidden;
}

.certificate-card img {
  width: 100%;
  height: auto;
  display: block;
}

.certificate-card > *:not(img) {
  margin-inline: 16px;
}

.certificate-card > *:last-child {
  margin-bottom: 16px;
}
.project-card {
  max-width: 380px;
  margin-inline: auto;
}

.project-card img {
  width: 100%;
  height: auto;
  display: block;
}
