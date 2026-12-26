import type { ReactNode } from "react";
import { useTitle } from "@/lib/useTitle";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="cv-section">
      <h2>{title}</h2>
      {children}
    </section>
  );
}

function Entry({
  title,
  date,
  subtitle,
  children,
}: {
  title: string;
  date: string;
  subtitle?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="cv-entry">
      <div className="cv-row">
        <strong>{title}</strong>
        <span className="cv-date">{date}</span>
      </div>
      {subtitle && <div className="cv-subtitle">{subtitle}</div>}
      {children}
    </div>
  );
}

export default function CvPage() {
  useTitle("CV");
  return (
    <article className="page cv">
      <header className="cv-header">
        <h1>Rafael Zimmer</h1>
        <p>
          <a href="https://scholar.google.com/citations?hl=en&user=Ut1n3JMAAAAJ">Google Scholar</a>
          {" • "}
          <a href="https://github.com/rzimmerdev">GitHub</a>
        </p>
      </header>

      <p>
        <strong>Research focus. </strong> 
        Learning and decision-making in stochastic dynamical systems: 
        safety and robustness of reinforcement learning policies, stochastic control, 
        and the theory of generative models.
      </p>

      <Section title="Education">
        <Entry
          title="M.Sc. Computer Science, Technical University of Munich (TUM)"
          date="2025–2027 (expected)"
          subtitle={<i>Konrad Zuse School of Excellence in Reliable AI (relAI), Master&apos;s Scholarship</i>}
        >
          <ul>
            <li>Thesis: in progress</li>
            <li>
              Relevant Courses (German scale, 1.0 best, 5.0 lowest): 
              Provably Safe Reinforcement Learning (1.3); Foundation Models (1.3); Seminar on World Models (1.0); 
              Machine Learning and Optimization (1.7); Robust Machine Learning (2.3); 
              Scientific Computing (2.7); currently taking: Nonlinear Dynamics.
            </li>
          </ul>
        </Entry>
        <Entry 
          title="B.Sc. Computer Science, University of São Paulo (USP)" 
          date="2021–2025"
        >
          <ul>
            <li>Final grade 9.2/10 (scale 0–10), top 2% of the class.</li>
            <li>
              Thesis:{" "}
              <a href="https://osf.io/bqvxe/files/2krc9">
                A Distributed Framework for Multi-Agent Reinforcement Learning in High-Frequency Trading
              </a>
              , graded 10/10, advisor: Prof. Dr. Oswaldo Luiz do Valle Costa (IEEE Fellow).
            </li>
            <li>
              Relevant Courses (scale 0–10): 
              Statistics (10.0); Neural Networks (9.8); Machine Learning (9.5); 
              Computational Finance (9.2); Stochastic Processes (9.0); Numerical Analysis (8.0).
            </li>
          </ul>
        </Entry>
      </Section>

      <Section title="Publications">
        <h3>Published and preprints</h3>
        <ul>
          <li>
            <i>RL-based Market Making as a Stochastic Control on Non-Stationary Dynamics.</i> Preprint.{" "}
            <a href="https://doi.org/10.48550/arXiv.2509.12456">arXiv:2509.12456</a>.
          </li>
          <li>
            <i>Machine Learning Techniques for Improving Multiclass Anomaly Detection.</i> IEEE I2MTC 2024.{" "}
            <a href="https://doi.org/10.1109/I2MTC60896.2024.10561167">DOI</a>.
          </li>
          <li>
            <i>Hybrid Models for Facial Emotion Recognition.</i> CLIHC 2023.{" "}
            <a href="https://doi.org/10.1145/3630970.3631080">DOI</a>.
          </li>
          <li>
            B.Sc. thesis (USP):{" "}
            <i>A Distributed Framework for Multi-Agent Reinforcement Learning in High-Frequency Trading.</i>{" "}
            <a href="https://doi.org/10.17605/OSF.IO/BQVXE">DOI</a>.
          </li>
        </ul>
        <h3>In preparation</h3>
        <ul>
          <li>GFlowNets for non-stationary discovery tasks.</li>
          <li>
            Improving conservativeness of Safety Filters using Occupancy Measures
          </li>
          <li>Hidden biases in Impact Functions of Metaorders.</li>
        </ul>
      </Section>

      <Section title="Research Experience">
        <Entry
          title="Graduate Researcher, relAI, Technical University of Munich"
          date="2025.09–2027.09 (expected)"
        >
          <ul>
            <li>
              Research on robustness of RL policies and optimal control, with interest in generative models for planning,
              constraint satisfaction, and exploration. Current work focuses on goal-conditioned state-control trajectories.
            </li>
          </ul>
        </Entry>
        <Entry title="Undergraduate Researcher, University of São Paulo (FAPESP fellowship)" date="2024.06–2025.07">
          <ul>
            <li>
              Development and formalization of realistic systems of mixed stochastic dynamics 
              for simulating high-frequency market environments.
            </li>
            <li>
              Benchmarks of model-free policy optimization agents (A3C, PPO, TRPO, SAC) in high-frequency environments and
              comparing their behavior under non-stationary regimes.
            </li>
          </ul>
        </Entry>
        <Entry title="Undergraduate Researcher, University of São Paulo (CNPq PIBIC fellowship)" date="2022.07–2023.08">
          <ul>
            <li>
              Time series and video classification, using hybrid convolutional-recurrent models for segmentation and frame classification.
            </li>
            <li>Granted part of the Google TPU Research Cloud program, to run training of hybrid models on TPUs.</li>
          </ul>
        </Entry>
      </Section>

      <Section title="Internships">
        <Entry 
          title="Quantitative Finance Intern, Clave Capital (acquired by BTG Pactual)"
          date="2023.03–2023.09"
        >
          <ul>
            <li>
              Built scalable ingestion of Bloomberg data feeds; 
              implemented parametric implied volatility interpolation models and numerical solvers for option pricing tasks.
            </li>
          </ul>
        </Entry>
        <Entry title="Fullstack Internship, Daycoval Bank" date="2024.09–2024.12">
          <ul>
            <li>
              Worked on an internal web application for managing permissioned 
              access to the bank&apos;s portfolio and client systems, Node.js.
            </li>
          </ul>
        </Entry>
      </Section>

      <Section title="Fellowships and Awards">
        <ul>
          <li>
            Konrad Zuse School of Excellence in Reliable AI (relAI) Master&apos;s Scholarship, merit-based,
            2025–present.
          </li>
          <li>FAPESP Undergraduate Research Fellowship (São Paulo Research Foundation), merit-based, 2024–2025.</li>
          <li>
            CNPq PIBIC Undergraduate Research Fellowship (National Council for Scientific and Technological
            Development), merit-based, 2022–2023.
          </li>
          <li>3rd place, Data Science Challenge in Portfolio Construction, ITA, 2022.</li>
          <li>Finalist, Itaú Asset Quantamental Challenge, 2023.</li>
          <li>
            1st place, Artificial Intelligence Competition for Satellites, Brazilian Ministry of Science and Technology
            (MCTI), 2020.
          </li>
        </ul>
      </Section>

      <Section title="Leadership and Service">
        <Entry
          title="President, TUM Quant Club"
          date="2027"
          subtitle={
            <div className="cv-row">
              <i>Previously Vice President and Head of Research</i>
              <span className="cv-date">2026</span>
            </div>
          }
        >
          <ul>
            <li>
              Organized and supervised three semesters of student research projects.
            </li>
            <li>Acceptance rate of 14 to 18% for an average of 110 applicants per semester.</li>
            <li>Secured Optiver, IMC and Jane Street as main partners of the club while on the board, among others.</li>
          </ul>
        </Entry>
        <Entry title="Student Ambassador, Hugging Face (University of São Paulo)" date="2022–2023" />
        <h3>Other</h3>
        <ul>
          <li>
            Founded and led Delphos, 
            the first student group for quantitative analysis at the Institute of Mathematics and Computer Science, 
            USP (2 years).
          </li>
          <li>
            Volunteer (2024–2025) at Gatos do C2, a non-profit providing shelter and care for street cats and other animals at USP;
            raised funds by selling food at events.
          </li>
          <li>
            Open-source library for quantitative analysis: <a href="https://github.com/divergex/dxcore">dxcore</a>.
          </li>
        </ul>
      </Section>

      <p>
        <strong>Skills.</strong> Mainly worked with Python and PyTorch, then C, and distributed tools like MPI/OpenMP.
          Some experience with Rust and mainly use Linux, Docker and Git for development.
      </p>
      <p>
        <strong>Languages.</strong> English, Portuguese, German, Spanish.
      </p>
      <p>
        <strong>Interests.</strong> Reallyl like backpacking, growing herbs, and chess. I do alpinism and mountaineering when I have time on weekends.
      </p>
    </article>
  );
}
