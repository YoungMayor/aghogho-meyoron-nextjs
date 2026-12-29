import Image from 'next/image';
import Link from 'next/link';
import { CodeCard } from '@/components/code-card';
import { CopyButton } from '@/components/copy-button';
import { Icon, IconRow } from '@/components/icon';
import { SeasonGreeting } from '@/components/season';
import { academicRecords } from '@/lib/data/academic_history';
import { books } from '@/lib/data/books';
import { careerItems } from '@/lib/data/career_history';
import { techIcons } from '@/lib/data/icons';
import { people } from '@/lib/data/people';
import { profile } from '@/lib/data/profile';
import { companyProjects } from '@/lib/data/projects/clients/company';
import { clientPortfolios } from '@/lib/data/projects/clients/portfolios';
import { schoolvilleProjects } from '@/lib/data/projects/clients/schoolville';
import {
  dartPackages,
  flutterPackages,
} from '@/lib/data/projects/personal/dart-and-flutter-packages';
import { electronOpensourceApps } from '@/lib/data/projects/personal/electron-opensource-apps';
import { personalGames } from '@/lib/data/projects/personal/games';
import { goCLIs } from '@/lib/data/projects/personal/go-cli';
import { jsPackages } from '@/lib/data/projects/personal/js-packages';
import { personalApps } from '@/lib/data/projects/personal/mobile-apps';
import { technicalSkills } from '@/lib/data/skills';
import type { CareerItem, Project } from '@/lib/types';
import { getVisibleAndSorted, getVisibleItems } from '@/lib/utils/data';
import { formatYears, siteName } from '@/lib/utils/helpers';
import { generateProfilePageSchema, jsonLd } from '@/lib/utils/structured-data';

const RESUME = '/Aghogho-Meyoron-Resume.pdf';
const BREW = 'brew install mayr-labs/tap/deployer';

const [csamp, learn360, score360, electra] = schoolvilleProjects;
const glover = companyProjects[0];
const apps = getVisibleAndSorted(personalApps);
const games = getVisibleAndSorted(personalGames);
const packages = getVisibleAndSorted([...dartPackages, ...flutterPackages]);
const goTools = getVisibleAndSorted(goCLIs);
const pictured = [...goTools, ...electronOpensourceApps].filter((tool) => tool.images.length > 0);
const terminal = goTools.filter((tool) => tool.images.length === 0);
const npmPackages = getVisibleItems(jsPackages);
const clients = getVisibleAndSorted(clientPortfolios);
const [book] = getVisibleAndSorted(books);

/** Short extracts from lib/data/testimonials.ts, in the person's own words. */
const quotes = [
  {
    person: people.biodun,
    text: 'Young Mayor is one of the surviving defenders of PHP on earth. He is a professional and he delivers a job well done',
  },
  {
    person: people.iyiola,
    text: 'I have worked on several projects with him and I can say he has proven more than competent to deliver excellent results all within reasonable time.',
  },
  {
    person: people.tovyss,
    text: 'Beyond his tech brilliance, he is sharp witted, supportive, dedicated, innovative, and consistently delivers high quality work.',
  },
];

/** The page shows a few highlights. The printed résumé has room for all the duties of recent jobs. */
const printsDuties = (job: CareerItem) =>
  job.start_date >= '2020-10' && !job.roles?.some((role) => role.highlights);

function SiteLink({ project }: { project: Project }) {
  return project.demo_link ? (
    <a className="site" href={project.demo_link}>
      {siteName(project.demo_link)}
    </a>
  ) : null;
}

/** A package or tool as a card: real code on top, what it does underneath. */
function CodeProject({ project, href }: { project: Project; href: string }) {
  return (
    <li>
      <a href={href}>
        {project.snippet && <CodeCard {...project.snippet} />}
        <b className="mono-name">{project.name}</b>
        <span className="muted">{project.tagline}</span>
      </a>
    </li>
  );
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd(generateProfilePageSchema()) }}
      />
      <div className="wrap" id="top">
        <div className="hero">
          <div>
            <SeasonGreeting />
            <h1>
              <span>Aghogho</span> <span>Meyoron</span>
            </h1>
            <p className="lead">{profile.notes.tagline}</p>
            <p className="also">{profile.notes.about}</p>
            <p className="print-only print-contact">
              {profile.contact.email} &nbsp;·&nbsp; github.com/YoungMayor &nbsp;·&nbsp;
              linkedin.com/in/meyoron-aghogho
            </p>
            <div className="actions">
              <a className="btn solid" href={`mailto:${profile.contact.email}`}>
                Write to me
              </a>
              <a className="btn" href={RESUME} download>
                Download résumé
              </a>
            </div>
          </div>
          <div className="portrait">
            <Image
              src="/images/aghogho-meyoron.webp"
              width={1131}
              height={1338}
              sizes="(max-width: 640px) 90vw, 500px"
              alt="Aghogho Meyoron, in a black sweatshirt and a silver chain"
              preload
            />
          </div>
        </div>
        <div className="now">
          <div>
            <h2>
              CTO, <a href="https://smartsignage.space">Smart Signage</a>
            </h2>
            <p>The Schoolville company behind Delta State’s outdoor advertising platform</p>
          </div>
          <div>
            <h2>
              Software engineer, <a href="https://schoolville.com">Schoolville</a>
            </h2>
            <p>Learning, exam and business platforms</p>
          </div>
          <div>
            <h2>
              Maker of <a href="#apps">apps</a> and <a href="#games">games</a>
            </h2>
            <p>
              And of <a href="#open-source">open-source tools</a> for other developers
            </p>
          </div>
        </div>
      </div>

      <main id="main">
        <section id="work" className="wrap">
          <div className="head">
            <h2>Selected work</h2>
          </div>

          <article className="feature">
            <div className="text">
              <div>
                <h3>{csamp.name}</h3>
                <p>{csamp.tagline}.</p>
                <p className="links">
                  <a href="https://dessaa.dl.gov.ng">dessaa.dl.gov.ng</a>
                  <a href="https://csamp.dessaa.dl.gov.ng">csamp.dessaa.dl.gov.ng</a>
                </p>
              </div>
              <div>
                <p>
                  I’m the lead developer. I built the public site, staff dashboards, payment portal
                  and mobile app, with more than 1,500 automated tests behind them.
                </p>
                <IconRow icons={csamp.icons} size={28} />
              </div>
            </div>
            <div className="shots">
              <Image
                className="screen"
                src={csamp.images[0]}
                width={1600}
                height={934}
                sizes="(max-width: 1160px) 92vw, 1020px"
                alt="The CSAMP website: one account for permits, QR verification, compliance and payments"
              />
              <Image
                className="phone"
                src={csamp.images[1]}
                width={480}
                height={1014}
                sizes="(max-width: 640px) 45vw, 215px"
                alt="CSAMP app home screen showing the amount owed and bills that need attention"
              />
              <Image
                className="phone right"
                src={csamp.images[2]}
                width={480}
                height={1014}
                sizes="(max-width: 640px) 45vw, 215px"
                alt="CSAMP app list of an owner’s billboards with permit status"
              />
            </div>
          </article>

          <article className="wide">
            <Image
              src={learn360.images[0]}
              width={1280}
              height={729}
              sizes="(max-width: 960px) 92vw, 600px"
              alt="The Learn360 website"
            />
            <div>
              <h3>{learn360.name}</h3>
              <p>
                {learn360.tagline}. I built the Laravel API and work with the team on the web app.
              </p>
              <IconRow icons={learn360.icons} />
              <p className="links">
                <SiteLink project={learn360} />
              </p>
            </div>
          </article>

          <div className="trio">
            <article>
              <Image
                src={score360.images[0]}
                width={1280}
                height={729}
                sizes="(max-width: 640px) 92vw, 360px"
                alt="The Score360 website"
              />
              <h3>{score360.name}</h3>
              <p>{score360.tagline}. I contributed to the API.</p>
              <IconRow icons={score360.icons} />
              <p className="links">
                <SiteLink project={score360} />
              </p>
            </article>
            <article>
              <div className="plate">
                <Image
                  src="/images/work/electra-logo.webp"
                  width={698}
                  height={212}
                  sizes="260px"
                  alt="Electra"
                />
              </div>
              <h3>{electra.name}</h3>
              <p>{electra.tagline}: jobs, stock, invoices and payments.</p>
              <IconRow icons={electra.icons} />
            </article>
            <article>
              <Image
                src={glover.images[0]}
                width={1400}
                height={808}
                sizes="(max-width: 640px) 92vw, 360px"
                alt="The Glover website while it was in service"
              />
              <h3>{glover.name}</h3>
              <p>{glover.tagline} I worked on it for five years, until 2026.</p>
              <IconRow icons={glover.icons.slice(0, 6)} />
            </article>
          </div>
        </section>

        <p className="wrap print-only made">
          <b>Apps:</b> {apps.map((app) => app.name).join(', ')}.<br />
          <b>Games:</b>{' '}
          {games
            .filter((game) => !game.coming_soon)
            .map((game) => game.name)
            .join(', ')}
          .<br />
          <b>Go command-line tools:</b> {goTools.map((tool) => tool.name).join(', ')}.<br />
          <b>Dart and Flutter packages:</b> {packages.map((item) => item.name).join(', ')}.
        </p>

        <section id="apps" className="wrap split screen-only">
          <div className="head">
            <h2>Apps I’ve built</h2>
            <p>Designed, built and looked after by me.</p>
          </div>
          <ul className="apps">
            {apps.map((app) => (
              <li key={app.slug}>
                <a href={app.demo_link!} tabIndex={-1} aria-hidden="true">
                  <Image
                    src={app.images[0]}
                    width={1280}
                    height={625}
                    sizes="(max-width: 640px) 92vw, 400px"
                    alt=""
                  />
                </a>
                <h3>{app.name}</h3>
                <p>{app.tagline}</p>
                <SiteLink project={app} />
              </li>
            ))}
          </ul>
        </section>

        <section id="games" className="wrap screen-only">
          <div className="head">
            <h2>Games</h2>
          </div>
          <ul className="games">
            {games.map((game) => (
              <li key={game.slug}>
                <a href={game.demo_link!}>
                  <Image
                    src={game.images[0]}
                    width={1280}
                    height={625}
                    sizes="(max-width: 960px) 46vw, 360px"
                    alt=""
                  />
                  <b>{game.name}</b>
                  <span className="muted">
                    {game.tagline}
                    {game.coming_soon && '. Coming soon'}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="open-source" className="wrap split screen-only">
          <div className="head">
            <h2>Open source</h2>
            <p>
              Tools I wrote for my own work and gave away in case they help with yours. See the{' '}
              <a href="https://opensource.mlabs.ng">docs</a>.
            </p>
          </div>
          <div>
            <h3 className="sub">
              <Icon icon={techIcons.Go} size={44} />
              Developer tools, mostly in Go
            </h3>
            <ul className="tools">
              {pictured.map((tool) => (
                <li key={tool.slug}>
                  <a href={tool.repo_link!}>
                    <Image
                      src={tool.images[0]}
                      width={1280}
                      height={800}
                      sizes="(max-width: 640px) 92vw, 800px"
                      alt=""
                    />
                    <b className="mono-name">{tool.name}</b>
                    <span className="muted">{tool.tagline}</span>
                  </a>
                </li>
              ))}
            </ul>
            <ul className="codes">
              {terminal.map((tool) => (
                <CodeProject key={tool.slug} project={tool} href={tool.repo_link!} />
              ))}
              <li className="brew">
                <Icon icon={techIcons.Homebrew} size={40} />
                <b>Most install with Homebrew</b>
                <code>{BREW}</code>
                <CopyButton text={BREW} />
              </li>
            </ul>

            <h3 className="sub">
              <Icon icon={techIcons.npm} size={44} />
              npm packages
            </h3>
            <ul className="npm">
              {npmPackages.map((item) => (
                <li key={item.slug}>
                  <a href={item.demo_link!}>
                    <b className="mono-name">{item.name}</b>
                    <span className="muted">{item.tagline}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="packages" data-menu="open-source" className="band screen-only">
          <div className="wrap">
            <div className="head">
              <div className="logos">
                <Icon icon={techIcons.Dart} size={64} />
                <Icon icon={techIcons.Flutter} size={64} />
              </div>
              <h2>Dart and Flutter packages</h2>
              <p>
                {packages.length} on pub.dev. A few bring what I love about Laravel to Flutter apps.
              </p>
            </div>
            <ul className="codes">
              {packages.map((item) => (
                <CodeProject key={item.slug} project={item} href={item.demo_link!} />
              ))}
            </ul>
          </div>
        </section>

        <section id="clients" className="wrap screen-only">
          <div className="head">
            <h2>Sites I’ve made for people</h2>
          </div>
          <ul className="clients">
            {clients.map((client) => {
              const card = (
                <>
                  <Image
                    src={client.images[0]}
                    width={1280}
                    height={800}
                    sizes="(max-width: 960px) 46vw, 550px"
                    alt=""
                  />
                  <b>{client.name}</b>
                  <span className="muted">{client.tagline}</span>
                </>
              );
              return (
                <li key={client.slug}>
                  {client.demo_link ? <a href={client.demo_link}>{card}</a> : <div>{card}</div>}
                </li>
              );
            })}
          </ul>
        </section>

        <section id="book" data-menu="clients" className="wrap screen-only">
          <div className="book">
            <Link href={`/books/${book.slug}`} tabIndex={-1} aria-hidden="true">
              <Image
                src={book.cover_image}
                width={900}
                height={1350}
                sizes="(max-width: 640px) 60vw, 300px"
                alt=""
              />
            </Link>
            <div>
              <p className="muted">I also wrote a book</p>
              <h2>{book.title}</h2>
              <p className="lead">{book.short_description}</p>
              <div className="actions">
                <a className="btn solid" href={book.link}>
                  {book.link_title}
                </a>
                <Link className="btn" href={`/books/${book.slug}`}>
                  What’s inside
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="wrap split">
          <div className="head">
            <h2>Experience</h2>
          </div>
          <div>
            {getVisibleItems(careerItems).map((job) => (
              <article className="job" key={job.slug}>
                <p className="when">{formatYears(job.start_date, job.end_date)}</p>
                <div>
                  {job.roles?.map((role) => (
                    <div key={role.role}>
                      <h3>{role.role}</h3>
                      <p className="org">{role.company_name ?? job.company_name}</p>
                      <ul className={printsDuties(job) ? 'screen-only' : undefined}>
                        {(role.highlights ?? job.highlights ?? []).map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                      {printsDuties(job) && (
                        <ul className="print-only">
                          {job.duties.map((line) => (
                            <li key={line}>{line}</li>
                          ))}
                        </ul>
                      )}
                      <IconRow icons={role.technologies} />
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" data-menu="experience" className="wrap split">
          <div className="head">
            <h2>Skills</h2>
          </div>
          <dl className="skills">
            {technicalSkills.map((skill) => (
              <div key={skill.name}>
                <dt>{skill.name}</dt>
                <dd>
                  <ul>
                    {skill.icons.map((icon) => (
                      <li key={icon.label}>
                        <Icon icon={icon} size={34} />
                        <span>{icon.label}</span>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="about" className="wrap split">
          <div className="head">
            <h2>About me</h2>
          </div>
          <div>
            <div className="about">
              <div className="prose">
                <p>
                  I spent six years on platforms that move other people’s money. That is where I
                  learned to care about audits, tests and migrations nobody notices.
                </p>
                <p>
                  I still prefer the backend, but running my own apps means I also do the design,
                  the store listing and the reply to the person who can’t find the button.
                </p>
                <p>
                  Away from the keyboard, I play games and swim. I also mentor developers and write
                  on <a href="https://medium.com/@youngmayor">Medium</a>.
                </p>
              </div>
              <div className="side">
                <h3>Education</h3>
                <ul>
                  {getVisibleItems(academicRecords)
                    .toSorted((a, b) => b.end_year - a.end_year)
                    .map((record) => (
                      <li key={record.degree}>
                        <b>{record.degree}</b>
                        <span className="muted">
                          {record.school},{' '}
                          {record.start_year === record.end_year
                            ? record.end_year
                            : `${record.start_year} to ${record.end_year}`}
                          {record.end_year > new Date().getFullYear() && ' (in progress)'}
                        </span>
                      </li>
                    ))}
                </ul>
              </div>
            </div>
            <div className="quotes screen-only">
              {quotes.map(({ person, text }) => (
                <figure key={person.name}>
                  <blockquote>“{text}”</blockquote>
                  <figcaption>
                    <Image src={person.avatar_url} width={52} height={52} alt="" />
                    <span>
                      <b>{person.name}</b>
                      {person.titles[0].replace(' | ', ' and ').replace(' - ', ', ')}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
