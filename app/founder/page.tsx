import type { Metadata } from "next";
import Image from "next/image";
import Container from "@/components/Container";
import CTASection from "@/components/CTASection";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "Meet Our Founder — Dr. Bharat Ola",
  description:
    "Dr. Bharat Ola — writer, novelist, literary critic, translator and editor. Sahitya Akademi awardee, National Teachers' Award recipient, and President of Ujaas Special Academy, Nohar.",
};

const credentials = [
  "Ph.D.",
  "30+ Books",
  "Sahitya Akademi Award",
  "National Teachers' Award",
];

const glance = [
  "Ph.D. — Rajasthani literature",
  "Author of more than 30 books",
  "Editor, Hathai quarterly",
  "Founder President, Rajasthani Language Recognition Struggle Committee",
  "Former Vice-Chairman, Rajasthan Sahitya, Bhasha and Sanskriti Akademi",
  "President, Ujaas Special Academy, Nohar",
];

const novels = [
  {
    title: "Belingi",
    description:
      "A pioneering work — the first Rajasthani novel centred on the transgender community.",
  },
  {
    title: "Ghulganth",
    description:
      "Written against the backdrop of caste discrimination, and regarded as the first postmodern novel in Rajasthani literature.",
  },
  {
    title: "Thoond",
    description:
      "An exploration of psychological complexity and Dalit discourse.",
  },
  {
    title: "Not Reachable",
    description:
      "A compelling narrative examining the influence of capitalism and the deeper layers of the human mind.",
  },
];

const collections = [
  "Jeev Ri Jaat",
  "Sector Number 5",
  "Bhoot",
  "Kitti Kahani Khatam",
  "Ruhad",
  "Had",
];

const honours = [
  {
    title: "Sahitya Akademi Award",
    description: "India's national honour for literary achievement.",
  },
  {
    title: "National Teachers' Award",
    description: "For outstanding contribution to education.",
  },
  {
    title: "SVEEP Brand Ambassador, Hanumangarh",
    description:
      "Appointed by the Election Commission of India for the 2018 Lok Sabha elections, under the Systematic Voters' Education and Electoral Participation programme.",
  },
];

const roles = [
  {
    role: "President",
    where: "Ujaas Special Academy, Nohar — run by Rajasthani Lok Sansthan",
  },
  { role: "Editor", where: "Hathai, Rajasthani quarterly literary magazine" },
  {
    role: "Founder President",
    where: "Rajasthani Language Recognition Struggle Committee",
  },
  {
    role: "Vice-Chairman",
    where: "Rajasthan Sahitya, Bhasha and Sanskriti Akademi",
  },
];

export default function FounderPage() {
  return (
    <>
      {/* ---------------- hero ---------------- */}
      <section className="border-b-4 border-maroon bg-ink py-14 sm:py-20">
        <Container>
          <div className="grid min-w-0 items-end gap-10 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:gap-16">
            <Image
              src={img.founderPortrait.src}
              alt="Dr. Bharat Ola, photographed in front of an open book backdrop"
              width={img.founderPortrait.width}
              height={img.founderPortrait.height}
              priority
              sizes="(min-width: 1024px) 34vw, 90vw"
              className="aspect-[4/5] w-full max-w-sm border border-white/10 object-cover object-[50%_18%]"
            />
            <div>
              <span className="eyebrow block text-saffron-light">
                Meet Our Founder
              </span>
              <h1 className="mt-4 font-display text-4xl font-bold text-paper sm:text-5xl">
                Dr. Bharat Ola
              </h1>
              <p className="mt-3 font-display text-lg italic text-cream/70">
                Writer &middot; Novelist &middot; Literary Critic &middot;
                Translator &middot; Editor
              </p>
              <p className="font-deva mt-3 text-cream/55">
                डॉ. भरत ओळा — राजस्थानी साहित्य
              </p>
              <p className="mt-6 border-l-[3px] border-saffron pl-5 font-display text-xl leading-snug text-cream">
                A voice that gives Rajasthani literature a new dimension.
              </p>
              <ul className="mt-7 flex flex-wrap gap-2.5">
                {credentials.map((c) => (
                  <li
                    key={c}
                    className="border border-cream/25 px-3.5 py-2 text-[0.73rem] uppercase tracking-[0.08em] text-cream/80"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* ---------------- biography ---------------- */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
            <article className="max-w-none">
              <h2 className="font-display text-2xl font-bold">
                An introduction
              </h2>
              <p className="dropcap mt-4 leading-relaxed text-ink-soft">
                Dr. Bharat Ola is a distinguished figure in Rajasthani
                literature, widely recognised for his contributions as a writer,
                novelist, literary critic, translator and editor. Holding a
                Ph.D. degree, he has authored more than thirty books, making a
                significant contribution to the richness and evolution of
                Rajasthani language and literature.
              </p>
              <p className="mt-5 leading-relaxed text-ink-soft">
                His literary works are particularly notable for their bold
                exploration of social realities, human psychology, identity,
                caste discrimination and contemporary issues. His novel{" "}
                <em className="text-ink">Belingi</em> holds a pioneering place
                in Rajasthani literature as the first Rajasthani novel centred
                on the transgender community. Similarly,{" "}
                <em className="text-ink">Ghulganth</em>, written against the
                backdrop of caste discrimination, is regarded as the first
                postmodern novel in Rajasthani literature. His other acclaimed
                novels include <em className="text-ink">Thoond</em>, which
                explores psychological complexities and Dalit discourse, and{" "}
                <em className="text-ink">Not Reachable</em>, a compelling
                narrative that examines the influence of capitalism and the
                deeper layers of the human mind.
              </p>

              <h2 className="rule-t mt-10 pt-8 font-display text-2xl font-bold">
                Short fiction and reach
              </h2>
              <p className="mt-4 leading-relaxed text-ink-soft">
                Dr. Ola has also made a remarkable contribution to short
                fiction. Some of his widely appreciated story collections
                include <em className="text-ink">Jeev Ri Jaat</em>,{" "}
                <em className="text-ink">Sector Number 5</em>,{" "}
                <em className="text-ink">Bhoot</em>,{" "}
                <em className="text-ink">Kitti Kahani Khatam</em>,{" "}
                <em className="text-ink">Ruhad</em> and{" "}
                <em className="text-ink">Had</em>. His writings have been
                translated into several Indian languages, extending their reach
                beyond linguistic boundaries. His stories have also found a
                place in university and school curricula, reflecting their
                literary and academic significance.
              </p>

              <h2 className="rule-t mt-10 pt-8 font-display text-2xl font-bold">
                Work for the Rajasthani language
              </h2>
              <p className="mt-4 leading-relaxed text-ink-soft">
                Beyond his literary accomplishments, Dr. Ola has played an
                active role in the promotion, preservation and recognition of
                the Rajasthani language. He is the editor of the Rajasthani
                quarterly literary magazine{" "}
                <em className="text-ink">Hathai</em> and has served as the
                Founder President of the Rajasthani Language Recognition
                Struggle Committee. He has also served as Vice-Chairman of the
                Rajasthan Sahitya, Bhasha and Sanskriti Akademi.
              </p>

              <h2 className="rule-t mt-10 pt-8 font-display text-2xl font-bold">
                Recognition and public service
              </h2>
              <p className="mt-4 leading-relaxed text-ink-soft">
                In recognition of his outstanding contributions to literature,
                education and society, he has received several prestigious
                honours, including the{" "}
                <strong className="font-semibold text-ink">
                  Sahitya Akademi Award
                </strong>{" "}
                and the{" "}
                <strong className="font-semibold text-ink">
                  National Teachers&rsquo; Award
                </strong>
                . His commitment to public engagement and social awareness was
                further recognised when the Election Commission of India
                appointed him as the{" "}
                <strong className="font-semibold text-ink">
                  SVEEP (Systematic Voters&rsquo; Education and Electoral
                  Participation) Brand Ambassador for Hanumangarh district
                  during the 2018 Lok Sabha elections
                </strong>
                .
              </p>
              <p className="mt-5 leading-relaxed text-ink-soft">
                Currently, Dr. Bharat Ola serves as the President of{" "}
                <strong className="font-semibold text-ink">
                  Ujaas Special Academy
                </strong>
                , an institution operated by the Rajasthani Lok Sansthan,
                Nohar. Through this role, he continues to contribute to the
                cause of education, inclusion and social empowerment.
              </p>
              <p className="mt-5 leading-relaxed text-ink-soft">
                Through his literary vision, intellectual depth and unwavering
                commitment to his language and society, Dr. Bharat Ola continues
                to be an influential voice in contemporary Rajasthani
                literature.
              </p>
            </article>

            <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
              <div className="border border-rule bg-cream-dark p-6">
                <h3 className="eyebrow text-maroon">At a glance</h3>
                <ul className="mt-4 list-disc space-y-2 pl-4 text-sm text-ink-soft">
                  {glance.map((g) => (
                    <li key={g}>{g}</li>
                  ))}
                </ul>
              </div>
              <div className="border border-rule bg-cream-dark p-6">
                <Image
                  src={img.founderFormal.src}
                  alt="Portrait of Dr. Bharat Ola"
                  width={img.founderFormal.width}
                  height={img.founderFormal.height}
                  sizes="300px"
                  className="aspect-[4/5] w-full border border-rule object-cover object-[50%_18%]"
                />
                <p className="mt-3 text-sm text-ink-soft">
                  Dr. Bharat Ola, Nohar.
                </p>
              </div>
              <div className="border border-rule bg-cream-dark p-6">
                <h3 className="eyebrow text-maroon">Firsts in Rajasthani</h3>
                <ul className="mt-4 list-disc space-y-2 pl-4 text-sm text-ink-soft">
                  <li>
                    <em className="text-ink">Belingi</em> — first Rajasthani
                    novel centred on the transgender community
                  </li>
                  <li>
                    <em className="text-ink">Ghulganth</em> — regarded as the
                    first postmodern Rajasthani novel
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* ---------------- quote band ---------------- */}
      <section className="bg-maroon py-14 sm:py-16">
        <Container>
          <blockquote className="max-w-2xl font-display text-2xl leading-snug text-paper sm:text-3xl">
            Literature that refuses to look away from the society it comes from.
          </blockquote>
          <p className="mt-5 text-xs uppercase tracking-[0.14em] text-paper/60">
            On the writing of Dr. Bharat Ola
          </p>
        </Container>
      </section>

      {/* ---------------- novels ---------------- */}
      <section className="py-16 sm:py-20">
        <Container>
          <h2 className="font-display text-3xl font-bold">Selected novels</h2>
          <p className="mt-3 max-w-2xl text-ink-soft">
            Fiction that takes on identity, caste, capital and the inner life.
          </p>
          <ul className="mt-10 border-t border-rule">
            {novels.map((n) => (
              <li
                key={n.title}
                className="grid gap-3 border-b border-rule py-6 sm:grid-cols-[170px_minmax(0,1fr)] sm:gap-8"
              >
                <div>
                  <span className="font-display text-xl italic text-ink">
                    {n.title}
                  </span>
                  <span className="mt-1.5 block text-[0.7rem] uppercase tracking-[0.13em] text-saffron-dark">
                    Novel
                  </span>
                </div>
                <p className="text-ink-soft">{n.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ---------------- collections ---------------- */}
      <section className="border-y border-rule bg-cream-dark py-16 sm:py-20">
        <Container>
          <h2 className="font-display text-3xl font-bold">Story collections</h2>
          <p className="mt-3 max-w-2xl text-ink-soft">
            Widely appreciated short fiction, translated into several Indian
            languages and taught in university and school curricula.
          </p>
          <div className="cellgrid mt-10 sm:grid-cols-2 lg:grid-cols-3">
            {collections.map((c, i) => (
              <div key={c} className="bg-cream-dark p-7">
                <span className="font-display text-sm tracking-[0.14em] text-saffron-dark">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold">{c}</h3>
                <p className="mt-1 text-sm text-ink-soft">Short stories</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------------- honours + roles ---------------- */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
            <div>
              <h2 className="font-display text-3xl font-bold">Honours</h2>
              <p className="mt-3 text-ink-soft">
                Recognition for contributions to literature, education and
                society.
              </p>
              <ul className="cellgrid mt-9">
                {honours.map((h) => (
                  <li key={h.title} className="flex gap-5 p-6">
                    <span
                      aria-hidden="true"
                      className="font-display text-xl leading-none text-saffron-dark"
                    >
                      &#10070;
                    </span>
                    <div>
                      <b className="block font-display text-lg font-bold">
                        {h.title}
                      </b>
                      <span className="mt-1 block text-sm text-ink-soft">
                        {h.description}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <aside>
              <div className="border border-rule bg-cream-dark p-6">
                <h3 className="eyebrow text-maroon">Roles held</h3>
                <ul className="mt-5 space-y-5">
                  {roles.map((r) => (
                    <li key={r.role}>
                      <b className="block font-display text-base font-bold">
                        {r.role}
                      </b>
                      <span className="text-sm text-ink-soft">{r.where}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {/* ---------------- photographs ---------------- */}
      <section className="border-y border-rule bg-cream-dark py-16 sm:py-20">
        <Container>
          <h2 className="font-display text-3xl font-bold">Photographs</h2>
          <div className="mt-9 grid gap-6 sm:grid-cols-2">
            <figure className="flex flex-col">
              <Image
                src={img.founderPortrait.src}
                alt="Dr. Bharat Ola smiling, with an open book backdrop behind him"
                width={img.founderPortrait.width}
                height={img.founderPortrait.height}
                sizes="(min-width: 640px) 45vw, 90vw"
                className="aspect-[4/5] w-full border border-rule object-cover object-[50%_20%]"
              />
              <figcaption className="mt-2.5 text-sm text-ink-soft">
                At a literary gathering, Nohar.
              </figcaption>
            </figure>
            <figure className="flex flex-col">
              <Image
                src={img.founderFormal.src}
                alt="Dr. Bharat Ola in a maroon checked jacket, standing outdoors"
                width={img.founderFormal.width}
                height={img.founderFormal.height}
                sizes="(min-width: 640px) 45vw, 90vw"
                className="aspect-[4/5] w-full border border-rule object-cover object-[50%_20%]"
              />
              <figcaption className="mt-2.5 text-sm text-ink-soft">
                Dr. Bharat Ola.
              </figcaption>
            </figure>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
