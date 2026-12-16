import { AirScale } from "./air-scale";
import { bandOf, bands, getIndore, median } from "./air";
import { ContactForm, CopyEmail } from "./contact";
import { IndiaMap, snapshotDate, stationsPerBand } from "./india-map";
import { ThemeButton } from "./theme-button";

// The Indore readings refresh at most every 30 minutes.
export const revalidate = 1800;

const resume = "/Yogesh_Hingway_Resume.pdf";
const aqiPortal = "https://129-225-94-221.sslip.io/";

const day = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", timeZone: "Asia/Kolkata" });
const time = new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });

const rules = [
  "A missing reading stays missing. It never becomes a zero.",
  "An index value and a pollutant concentration are different things, and never get mixed.",
  "One monitor reported by two networks counts once.",
  "A forecast is a range, not just a number.",
];

// SAP Business One's own table names for these documents.
const ledger = [
  ["Sign up as a vendor or customer", "Business partner", "OCRD"],
  ["Work through a quotation", "Sales quotation", "OQUT"],
  ["Place a sales order", "Sales order", "ORDR"],
  ["Agree long-term terms", "Blanket agreement", "OOAT"],
  ["Check stock", "Item and warehouse stock", "OITM, OITW"],
];

// Education dates are known by year only, so those bars run from mid-year to mid-year.
const history = [
  {
    from: 2026.58,
    dates: "August 2026 to now",
    title: "Software Engineer",
    place: "eWorkplace Apps India, Indore",
  },
  {
    from: 2024.5,
    dates: "2024 to now",
    title: "M.Tech, Computer Science (AI & ML)",
    place: "Technocrats Institute of Technology, Bhopal",
    study: true,
  },
  {
    from: 2023.42,
    to: 2026.58,
    dates: "June 2023 to August 2026",
    title: ".NET Developer",
    place: "Silver Touch Technologies, Ahmedabad",
    detail:
      "ASP.NET Core applications and REST APIs for vendor, sales and inventory work. I connected them to SAP Business One, moved slow jobs onto RabbitMQ, and tuned PostgreSQL and SQL Server queries.",
  },
  {
    from: 2019.5,
    to: 2023.42,
    dates: "2019 to 2023",
    title: "B.Tech, Electronics & Communication",
    place: "Sagar Group of Institutions, SISTec GN. CGPA 7.79",
    study: true,
  },
];

export default async function Home() {
  const readings = await getIndore();
  const naqi = median(readings.map((reading) => reading.naqi));
  const band = bandOf(naqi);
  const times = readings.map((reading) => Date.parse(reading.at)).sort((a, b) => a - b);
  const newest = times[times.length - 1];
  const measured = `${day.format(newest)}, ${time.formatRange(times[0], newest)}`;

  const firstYear = 2019;
  const today = new Date();
  const now = today.getFullYear() + today.getMonth() / 12;
  const lastYear = Math.ceil(now + 0.01);
  const percent = (year: number) => `${((year - firstYear) / (lastYear - firstYear)) * 100}%`;

  return (
    <main>
      <header className="hero" id="top">
        <nav aria-label="Main">
          <a href="#work">Work</a>
          <a href="#background">Background</a>
          <a href="#contact">Contact</a>
          <a href={resume} download>
            Résumé
          </a>
          <ThemeButton />
        </nav>

        <div className="intro">
          <h1>
            Yogesh <br />
            Hingway
          </h1>
          <p className="lead">
            I’m a software engineer in Indore. I’ve spent over three years on .NET and SAP systems, and for
            my M.Tech I built the air quality platform behind this map.
          </p>
          <p className="reading">
            Indore’s last air quality reading:{" "}
            <b>
              {naqi}, {bands[band].name.toLowerCase()}
            </b>
            . That’s the median of {readings.length} stations on {measured}.
          </p>
          <p className="actions">
            <a className="button" href={resume} download>
              Download résumé
            </a>
            <a href={aqiPortal} target="_blank" rel="noreferrer">
              Open the live platform
            </a>
          </p>
        </div>

        <IndiaMap naqi={naqi} band={bands[band].name} />
        <AirScale stations={stationsPerBand} />
      </header>

      <section id="work">
        <h2>What I’ve built</h2>

        <article className="project aqi">
          <div>
            <h3>AQI Intelligence Platform</h3>
            <p>
              My M.Tech project. About every 20 minutes it collects air, weather and fire data from WAQI,
              OpenAQ, Open-Meteo and NASA FIRMS, covering more than 15,000 stations. It forecasts the next 1
              to 72 hours and shows what pushed each forecast up or down.
            </p>
            <p>
              <a href={aqiPortal} target="_blank" rel="noreferrer">
                Open the live platform
              </a>
            </p>
            <h4>Rules I build it by</h4>
            <ul>
              {rules.map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ul>
            <p className="stack">
              Python, FastAPI, PostgreSQL with TimescaleDB, CatBoost, SHAP, LIME, Celery, Redis and Next.js,
              on two Oracle Cloud VMs.
            </p>
          </div>

          <div>
            <figure className="stations">
              <figcaption>
                <b>
                  One city, {readings.length} stations, {new Set(readings.map((reading) => reading.naqi)).size}{" "}
                  different answers
                </b>
                Regional Park and Residency Area are 4 km apart. A single number for Indore hides that, so
                the platform works station by station.
              </figcaption>
              <ul>
                {readings.map((reading) => (
                  <li key={reading.place}>
                    <span>{reading.place}</span>
                    <i
                      data-band={bandOf(reading.naqi)}
                      style={{ width: `${(reading.naqi / readings[readings.length - 1].naqi) * 100}%` }}
                    />
                    <b>{reading.naqi}</b>
                  </li>
                ))}
              </ul>
              <small>National AQI, {measured}. Read from the platform.</small>
            </figure>

            <div className="paper">
              <h4>The paper behind it</h4>
              <p>
                <cite>
                  An Explainable Multimodal AI Framework for Hyper-Local Air Quality Forecasting and
                  Pollution Source Attribution
                </cite>
                . Accepted at IEEE GSCon 2027, paper 815.
              </p>
              <dl>
                <div>
                  <dt>Stations it was tested on</dt>
                  <dd>4,037</dd>
                </div>
                <div>
                  <dt>Average error at stations it had never seen</dt>
                  <dd>11.36 AQI points</dd>
                </div>
                <div>
                  <dt>Average error on later dates</dt>
                  <dd>11.82 AQI points</dd>
                </div>
                <div>
                  <dt>Readings that landed inside its 90% range</dt>
                  <dd>86.6 to 92.7%</dd>
                </div>
              </dl>
            </div>
          </div>
        </article>

        <article className="project sap">
          <div>
            <h3>Vendor and customer portals for SAP</h3>
            <p>
              Web portals where vendors and customers handle their own onboarding, quotations and orders.
              Each role sees only its own work, and everything syncs to SAP Business One through the DI API
              and Service Layer.
            </p>
            <p className="stack">ASP.NET Core, SAP Business One, SAP HANA and PostgreSQL.</p>
          </div>
          <table>
            <thead>
              <tr>
                <th scope="col">In the portal</th>
                <th scope="col">In SAP Business One</th>
              </tr>
            </thead>
            <tbody>
              {ledger.map(([action, document, tables]) => (
                <tr key={tables}>
                  <td>{action}</td>
                  <td>
                    {document} <code>{tables}</code>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </article>

        <div className="pair">
          <article className="project">
            <div className="licence">
              <svg viewBox="0 0 90 110" aria-hidden="true">
                <circle cx="45" cy="42" r="19" />
                <path d="M8 110c0-24 16-38 37-38s37 14 37 38z" />
              </svg>
              <dl>
                <div>
                  <dt>1. Client</dt>
                  <dd>Government of Uttar Pradesh</dd>
                </div>
                <div>
                  <dt>2. Stages</dt>
                  <dd>Validate, approve, issue, print</dd>
                </div>
                <div>
                  <dt>3. My part</dt>
                  <dd>Web and desktop software</dd>
                </div>
                <div>
                  <dt>4. Built with</dt>
                  <dd>ASP.NET Core, C#, SQL Server, WinForms</dd>
                </div>
              </dl>
            </div>
            <h3>Driving licence printing</h3>
            <p>
              Software that takes a driving licence from the first check to the printed card, including the
              citizen records behind it.
            </p>
          </article>

          <article className="project">
            <ul className="checklist">
              <li>Track KPIs</li>
              <li>Assign tasks</li>
              <li>Follow progress</li>
              <li>Limit access by role</li>
            </ul>
            <h3>KP Checklist</h3>
            <p>A web app for tracking KPIs and the tasks behind them.</p>
            <p className="stack">ASP.NET MVC, PostgreSQL and jQuery.</p>
          </article>
        </div>
      </section>

      <section id="background">
        <h2>How I got here</h2>
        <ol className="history">
          {history.map((item) => (
            <li key={item.title} className={item.study ? "study" : undefined}>
              <div>
                <h3>{item.title}</h3>
                <p>{item.place}</p>
                <p className="dates">{item.dates}</p>
              </div>
              <div className="track" aria-hidden="true">
                <i style={{ left: percent(item.from), right: `calc(100% - ${percent(item.to ?? now)})` }} />
              </div>
              {item.detail && <p className="detail">{item.detail}</p>}
            </li>
          ))}
        </ol>
        <p className="years" aria-hidden="true">
          {Array.from({ length: lastYear - firstYear }, (_, index) => (
            <span key={index}>{firstYear + index}</span>
          ))}
        </p>

        <div className="tools">
          <div>
            <h3>What I’ve used at work</h3>
            <p>
              C#, ASP.NET Core and MVC, Web API, Entity Framework Core, LINQ, SQL Server, PostgreSQL, SAP
              HANA, SAP Business One, RabbitMQ, JavaScript, jQuery, Bootstrap, WinForms.
            </p>
          </div>
          <div>
            <h3>What I use on my own projects</h3>
            <p>
              Python, FastAPI, CatBoost, XGBoost, LightGBM, SHAP, LIME, TimescaleDB, Redis, Celery, Next.js,
              React, Linux.
            </p>
          </div>
        </div>
      </section>

      <footer className="contact" id="contact">
        <div>
          <h2>Write to me</h2>
          <p>I’m open to new .NET and backend roles. The form goes straight to my inbox.</p>
          <CopyEmail />
          <p className="elsewhere">
            <a href="https://www.linkedin.com/in/yogeshhingway/" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href="https://github.com/Yogesh-Hingway" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="https://orcid.org/0009-0005-6719-086X" target="_blank" rel="noreferrer">
              ORCID
            </a>
          </p>
        </div>
        <ContactForm />
        <p className="colophon">
          Map: {stationsPerBand.reduce((sum, count) => sum + count, 0)} Indian stations as my platform read
          them on {day.format(Date.parse(snapshotDate))} {snapshotDate.slice(0, 4)}. The bigger the dot, the
          worse the air.
        </p>
      </footer>
    </main>
  );
}
