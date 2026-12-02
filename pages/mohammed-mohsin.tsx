import Head from "next/head"
import Link from "next/link"

const title = "About Mohammed Mohsin | Founder of Mohsin Momentum"
const description =
  "About Mohammed Mohsin, founder of Mohsin Momentum. Based in Bangladesh and working remotely worldwide, he builds fast websites and local SEO for local service businesses."
const url = "https://mohammed-mohsin.vercel.app/mohammed-mohsin"

export default function MohammedMohsin() {
  return (
    <main className="min-h-screen bg-[#f7f5ef] text-[#131a15]">
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="robots" content="index, follow, max-snippet:-1" />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="profile" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta
          property="og:image"
          content="https://mohammed-mohsin.vercel.app/og-image.svg"
        />
      </Head>

      <div className="mx-auto max-w-4xl px-6 py-16">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#17613c]">
          Mohammed Mohsin
        </p>
        <h1 className="mt-4 text-5xl font-bold leading-tight">
          Founder of Mohsin Momentum. Web developer &amp; SEO specialist.
        </h1>
        <p className="mt-6 text-xl leading-relaxed text-[#45524a]">
          Mohammed Mohsin is based in Bangladesh and works remotely worldwide.
          Through Mohsin Momentum, he helps local service businesses get more
          calls and bookings with fast websites, local SEO, technical SEO and
          AI-search visibility.
        </p>

        <section className="mt-12 rounded-2xl bg-white p-8 shadow-sm">
          <h2 className="text-3xl font-bold">Mohammed Mohsin at a glance</h2>
          <dl className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <dt className="font-bold">Role</dt>
              <dd>Founder, Mohsin Momentum</dd>
            </div>
            <div>
              <dt className="font-bold">Expertise</dt>
              <dd>Website design, web development, local SEO, technical SEO, AEO and GEO</dd>
            </div>
            <div>
              <dt className="font-bold">Location</dt>
              <dd>Bangladesh · Remote worldwide</dd>
            </div>
            <div>
              <dt className="font-bold">Contact</dt>
              <dd>
                <a className="underline" href="https://wa.me/8801540118127">
                  WhatsApp +880 1540-118127
                </a>
                <br />
                <a className="underline" href="mailto:mohsinmomentum@gmail.com">
                  mohsinmomentum@gmail.com
                </a>
              </dd>
            </div>
          </dl>
        </section>

        <section className="mt-12">
          <h2 className="text-3xl font-bold">What Mohammed Mohsin does</h2>
          <p className="mt-4 text-lg leading-relaxed">
            Mohammed builds fast, mobile-first websites designed around trust,
            tap-to-call, WhatsApp contact and clear booking paths. His SEO work
            connects Google Business Profile, Google Maps, service pages,
            structured data and answer-focused content so customers can find a
            business on Google and in AI answers.
          </p>
          <ul className="mt-6 list-disc space-y-2 pl-6 text-lg">
            <li>Website design and development for local service businesses</li>
            <li>Local SEO and Google Business Profile optimization</li>
            <li>Technical SEO, schema markup, indexing and performance</li>
            <li>AEO and GEO for AI search visibility</li>
            <li>Free website audits with a priority fix list</li>
          </ul>
        </section>

        <section className="mt-12">
          <h2 className="text-3xl font-bold">Questions</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="text-xl font-bold">Who is Mohammed Mohsin?</h3>
              <p className="mt-2">
                Mohammed Mohsin is the founder of Mohsin Momentum, a website
                design and local SEO service for local service businesses.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="text-xl font-bold">Where is Mohammed Mohsin based?</h3>
              <p className="mt-2">
                He is based in Bangladesh and works remotely with clients
                worldwide.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h3 className="text-xl font-bold">How can I work with Mohammed Mohsin?</h3>
              <p className="mt-2">
                Send a WhatsApp message or email with your business name, area
                and website link to request a free website audit.
              </p>
            </div>
          </div>
        </section>

        <nav className="mt-12 flex flex-wrap gap-4 font-bold">
          <Link href="/">
            <a className="underline">Portfolio home</a>
          </Link>
          <a className="underline" href="https://mohsin-momentum.vercel.app">
            Mohsin Momentum
          </a>
          <a
            className="underline"
            href="https://www.linkedin.com/in/mohammed-mohsin404/"
          >
            LinkedIn
          </a>
          <a className="underline" href="https://github.com/MohammedMohsin404">
            GitHub
          </a>
        </nav>
      </div>
    </main>
  )
}
