import { Link } from "react-router-dom";
import { useTitle } from "@/lib/useTitle";

const news = [
  {
    when: "Nov, 2026",
    body: (
      <>
        Release 0.2.0 of the <i>dxforge</i> library! 😎
      </>
    ),
  },
  {
    when: "2026",
    body: <>Vice President and Head of Research of the TUM Quant Club.</>,
  },
  {
    when: "Sep, 2025",
    body: <>Started the M.Sc. in Computer Science at TUM, as a relAI scholar 🎓</>,
  },
  {
    when: "Aug, 2025",
    body: (
      <>
        Graduated from the B.Sc. in Computer Science at USP, with the thesis{" "}
        <a href="https://osf.io/bqvxe/files/2krc9">
          A Distributed Framework for Multi-Agent Reinforcement Learning in High-Frequency Trading
        </a>{" "}
        graded 10/10.
      </>
    ),
  },
  {
    when: "Sep, 2024",
    body: <>Joined <a href="https://www.daycoval.com.br/">Daycoval Bank</a> as a Fullstack Developer Intern.</>,
  },
  {
    when: "Jul, 2024",
    body: (
      <>
        Preprint <i>RL-based Market Making as a Stochastic Control on Non-Stationary Dynamics</i>.
      </>
    ),
  },
  {
    when: "Aug, 2023",
    body: (
      <>
        Published the paper <i>Hybrid Models for Facial Emotion Recognition in Children</i> in the CLIHC 2023 Congress 🎉
      </>
    ),
  },
  {
    when: "Jul, 2023",
    body: (
      <>
        Initial 1.0 release of the <i>dxlib</i> library! 😎
      </>
    ),
  },
  {
    when: "Jan, 2023",
    body: (
      <>
        Joined my first internship in finance, as a Quantitative Analyst @{" "}
        <a href="https://www.clavecapital.com.br/">Clave</a>.
      </>
    ),
  },
];

const publications = [
  {
    title: "RL-based Market Making as a Stochastic Control on Non-Stationary Dynamics",
    image: "/img/returns.png",
    alt: "Returns of the market-making agents",
    published: "arXiv preprint, 2024",
    links: [{ label: "arXiv", href: "https://doi.org/10.48550/arXiv.2509.12456" }],
  },
  {
    title: "Machine Learning Techniques for Improving Multiclass Anomaly Detection",
    image: "https://github.com/rzimmerdev/ml-anomaly/blob/main/paper/images/results.png?raw=true",
    alt: "Anomaly detection results",
    published: "IEEE I2MTC 2024",
    links: [
      { label: "DOI", href: "https://doi.org/10.1109/I2MTC60896.2024.10561167" },
      { label: "Code", href: "https://github.com/rzimmerdev/ml-anomaly" },
    ],
  },
  {
    title: "Hybrid Models for Facial Emotion Recognition in Children",
    image: "https://github.com/rzimmerdev/emotion-recognition/blob/main/images/architecture.png?raw=true",
    alt: "HybridCNNFusion architecture",
    published: "CLIHC 2023",
    links: [
      { label: "DOI", href: "https://doi.org/10.1145/3630970.3631080" },
      { label: "Abstract", href: "https://arxiv.org/abs/2308.12547" },
      { label: "PDF", href: "https://arxiv.org/pdf/2308.12547.pdf" },
    ],
  },
];

const badges = [
    { label: "openSUSE", color: "73BA25", logo: "opensuse", logoColor: "white" },
  { label: "Python", color: "3776AB", logo: "python", logoColor: "white" },
  { label: "PyTorch", color: "EE4C2C", logo: "pytorch", logoColor: "white" },
  { label: "lang", color: "00599C", logo: "c", logoColor: "white" },
  { label: "LaTeX", color: "008080", logo: "latex", logoColor: "white" },
  // { label: "C++", color: "00599C", logo: "cplusplus", logoColor: "white" },
  { label: "CUDA", color: "76B900", logo: "nvidia", logoColor: "white" },
  // { label: "TypeScript", color: "3178C6", logo: "typescript", logoColor: "white" },
 { label: "React", color: "20232A", logo: "react", logoColor: "61DAFB" },
  { label: "Rust", color: "B7410E", logo: "rust", logoColor: "white" },
  // { label: "Node.js", color: "339933", logo: "nodedotjs", logoColor: "white" },
  // { label: "Hugging Face", color: "FFD21E", logo: "huggingface", logoColor: "white" },
  // { label: "Lichess", color: "000000", logo: "lichess", logoColor: "white" },
];

const repositories = [
  { href: "https://github.com/delphos-quant/forge", owner: "delphos-quant", repo: "forge", alt: "forge stats" },
  {
    href: "https://github.com/rzimmerdev/emotion-recognition",
    owner: "rzimmerdev",
    repo: "emotion-recognition",
    alt: "emotion-recognition stats",
  },
  { href: "https://github.com/divergex/dxcore", owner: "divergex", repo: "dxcore", alt: "dxcore stats" },
  { href: "https://github.com/rzimmerdev/pdi", owner: "rzimmerdev", repo: "pdi", alt: "pdi stats" },
];

export default function AboutPage() {
  useTitle("About");
  return (
    <section className="page about">
      <section className="intro">
        <div>
          <p>
            Hi! I am Rafael Zimmer, a master student in CS at <a href="https://tum.de/">TUM</a>.
          </p>
          <p>
            As of now, I am mostly focused on my studies, and doing research on constrained reinforcement learning, stochastic control, and large world models.
          </p>
          <p>
            Lately, I&apos;ve developed quite the interest for dynamical systems theory, and how it can be used to
            make learned policies safe and robust.
          </p>
          <p>
            <strong>
              <Link to="/cv/">My CV</Link>
            </strong>
          </p>
        </div>
      </section>

      <section>
        <h2>News</h2>
        <ul>
          {news.map((item) => (
            <li key={item.when}>
              <strong>{item.when}:</strong> {item.body}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Research</h2>
        <p>
          My research focuses on learning and decision-making in stochastic dynamical systems: safety and robustness
          of reinforcement learning policies, stochastic control, and the theory of generative models. At TUM, as a
          Graduate Researcher in the Konrad Zuse School of Excellence in Reliable AI (relAI), I work on robustness of
          RL policies and optimal control, with interest in generative models for planning, constraint satisfaction,
          and exploration.
        </p>
        <p>
          Before that, at USP, I did some work on financial markets and modelling high-frequency trading environments.
          Mainly mixtures of stochastic dynamics, and benchmarking model-free policy optimization agents (A3C, PPO, TRPO,
          SAC) under non-stationary regimes.
          At the start of my bachelors, I was very interested in Computer Vision tasks, but eventually moved to a different topic.
          During my bachelors I was also part of the Hugging Face Ambassador&apos;s team, where I made some tutorials 
          and content on how to use the library.
          If you&apos;d like to know more, access the{" "}
          <a href="https://github.com/rzimmerdev/education-toolkit/tree/main">Education Toolkit</a> for HF.
        </p>
      </section>

      <section>
        <h3>Publications</h3>
        <ul className="publications">
          {publications.map((pub) => (
            <li key={pub.title}>
              {pub.image && <img src={pub.image} alt={pub.alt} />}
              <div>
                <strong>{pub.title}</strong>
                <br />
                <strong>Published:</strong> {pub.published}
                <br />
                {pub.links.map((link, i) => (
                  <span key={link.href}>
                    {i > 0 && " | "}
                    <a href={link.href}>{link.label}</a>
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* <section> */}
      {/*   <h3>Code</h3> */}
      {/*   <div className="repositories"> */}
      {/*     {repositories.map((r) => ( */}
      {/*       <a key={r.href} href={r.href}> */}
      {/*         <img */}
      {/*           src={`https://github-readme-stats.vercel.app/api/pin/?username=${r.owner}&repo=${r.repo}&theme=dark&show_owner=true`} */}
      {/*           alt={r.alt} */}
      {/*         /> */}
      {/*       </a> */}
      {/*     ))} */}
      {/*   </div> */}
      {/* </section> */}
      <section className="badges">
        {badges.map((badge) => (
          <img
            key={badge.label}
            src={`https://img.shields.io/badge/${encodeURIComponent(badge.label)}-${badge.color}?style=for-the-badge&logo=${badge.logo}&logoColor=${badge.logoColor}`}
            alt={badge.label}
          />
        ))}
      </section>
    </section>
  );
}
