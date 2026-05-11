import React, { useMemo, useState } from "react";

const images = {
  hero: "https://1fbd6de654.cbaul-cdnwnd.com/89a62f4549c1ffe4c66036d02479c539/200000046-1584215845/Professional%20Profile%20Photo%20Instagram%20Post%20%20%282%29.png?ph=1fbd6de654",
  maze: "https://1fbd6de654.cbaul-cdnwnd.com/89a62f4549c1ffe4c66036d02479c539/200000064-523785237a/N%C3%A1vrh%20bez%20n%C3%A1zvu%20%285%29.png?ph=1fbd6de654",
  methodik: "https://1fbd6de654.cbaul-cdnwnd.com/89a62f4549c1ffe4c66036d02479c539/200000122-ec842ec844/N%C3%A1vrh%20bez%20n%C3%A1zvu%20%2826%29.png?ph=1fbd6de654",
  applicants: "https://1fbd6de654.cbaul-cdnwnd.com/89a62f4549c1ffe4c66036d02479c539/200000066-e72b3e72b5/N%C3%A1vrh%20bez%20n%C3%A1zvu%20%286%29.png?ph=1fbd6de654",
};

const topicPills = [
  "Cíle práce",
  "Metodika",
  "Sběr dat",
  "Práce s AI",
  "Analytická část",
  "Rešerše",
  "Výzkumné metody",
  "Obhajoba",
];

const proofCards = [
  { value: "1000+", label: "závěrečných prací, témat a studentských postupů v praxi" },
  { value: "ČR + SR", label: "zkušenost s tím, jak uvažují vedoucí a komise napříč školami" },
  { value: "0", label: "slibů, že někdo napíše práci za tebe. Tohle je poctivá cesta" },
];

const audienceCards = [
  {
    title: "Dálkaři",
    text: "Když práce, rodina a škola soupeří o stejné dvě hodiny večer.",
  },
  {
    title: "Stresaři",
    text: "Když otevření dokumentu samo o sobě spustí paniku a odkládání.",
  },
  {
    title: "Studenti na začátku",
    text: "Když nevíš, jak začít cíl, osnovu, teoretickou část nebo praktickou část.",
  },
  {
    title: "Výzkumní zoufalci",
    text: "Když se motáš v dotazníku, rozhovoru, datech, vzorku nebo metodice.",
  },
  {
    title: "Poctiví lenivci",
    text: "Když v závěrečné práci nevidíš smysl, ale chceš ji udělat bez podvodu.",
  },
  {
    title: "Odpůrci akademické mluvy",
    text: "Když potřebuješ školní požadavky přeložit do normální řeči.",
  },
];

const simpleCards = [
  {
    title: "Jak vlastně začít?",
    text: "Dostaneš pořadí kroků. Co připravit, co napsat, co zkontrolovat a kdy se pustit do další části.",
  },
  {
    title: "Kdy a jak psát metodiku?",
    text: "Uvidíš, co je cíl, metoda, výzkumná otázka, sběr dat, vzorek a jak to celé poskládat.",
  },
  {
    title: "Jak to udělat poctivě bez podvodu?",
    text: "Balíček práci nenapíše za tebe. Ukáže ti ale cestu, aby ses nemotal v kruhu.",
  },
];

const academicWords = [
  "operacionalizovat",
  "triangulace",
  "validace",
  "reliabilita",
  "diskurs",
  "implementovat",
  "reflektovat",
  "narativ",
  "kohorta",
  "parciální",
  "transkripce",
  "meta-analýza",
];

function Icon({ name, size = 20, className = "" }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className,
    "aria-hidden": true,
  };

  const icons = {
    arrow: <><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></>,
    book: <><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5z" /></>,
    check: <><path d="M20 6 9 17l-5-5" /></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></>,
    spark: <><path d="M12 3l1.7 4.2L18 9l-4.3 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3z" /><path d="M19 14l.8 2.2L22 17l-2.2.8L19 20l-.8-2.2L16 17l2.2-.8L19 14z" /></>,
    cart: <><circle cx="9" cy="21" r="1" /><circle cx="20" cy="21" r="1" /><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L23 6H6" /></>,
    menu: <><path d="M4 6h16" /><path d="M4 12h16" /><path d="M4 18h16" /></>,
    file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6" /><path d="M8 13h8" /><path d="M8 17h5" /></>,
    brain: <><path d="M8.5 14A3.5 3.5 0 0 1 5 10.5 3.5 3.5 0 0 1 8.5 7H9a3 3 0 0 1 6 0h.5A3.5 3.5 0 0 1 19 10.5 3.5 3.5 0 0 1 15.5 14" /><path d="M9 7v11" /><path d="M15 7v11" /><path d="M9 18a3 3 0 0 0 6 0" /></>,
    lock: <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
    quote: <><path d="M8 12H5a4 4 0 0 1 4-4v2a2 2 0 0 0-2 2v1h1v4H4v-5a6 6 0 0 1 6-6" /><path d="M19 12h-3a4 4 0 0 1 4-4v2a2 2 0 0 0-2 2v1h1v4h-4v-5a6 6 0 0 1 6-6" /></>,
  };

  return <svg {...common}>{icons[name]}</svg>;
}

function Badge({ children, tone = "blue" }) {
  const tones = {
    blue: "border-blue-200 bg-blue-50 text-blue-800",
    dark: "border-white/15 bg-white/[0.08] text-blue-100",
    violet: "border-violet-200 bg-violet-50 text-violet-800",
    white: "border-white/70 bg-white/80 text-slate-900",
  };

  return (
    <span className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold shadow-sm ${tones[tone]}`}>
      {children}
    </span>
  );
}

export default function VSEfektivneMicrosoftStyleHomepage() {
  const [openMobile, setOpenMobile] = useState(false);
  const currentYear = useMemo(() => new Date().getFullYear(), []);

  return (
    <main className="min-h-screen bg-[#f5f9fc] text-slate-950">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#uvod" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-700 via-blue-600 to-violet-700 text-white shadow-lg shadow-blue-900/20">
              <Icon name="book" size={22} />
            </div>
            <div>
              <p className="text-base font-bold tracking-tight">VŠ efektivně</p>
              <p className="text-xs text-slate-500">Balíčky pro vysokoškoláky</p>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-600 md:flex">
            <a className="transition hover:text-blue-700" href="#obsah">Co najdeš</a>
            <a className="transition hover:text-blue-700" href="#nabidka">Balíčky</a>
            <a className="transition hover:text-blue-700" href="#jazyk">Jak to funguje</a>
            <a className="transition hover:text-blue-700" href="#pro-koho">Pro koho</a>
            <a className="transition hover:text-blue-700" href="#blog">Blog</a>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a href="#nabidka" className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800">
              Koupit balíček <Icon name="arrow" size={16} />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setOpenMobile(!openMobile)}
            className="inline-flex rounded-full border border-slate-200 bg-white p-2 text-slate-700 md:hidden"
            aria-label="Otevřít menu"
          >
            <Icon name="menu" size={21} />
          </button>
        </div>
        {openMobile && (
          <div className="border-t border-slate-200 bg-white px-5 py-4 md:hidden">
            <nav className="flex flex-col gap-3 text-sm font-semibold text-slate-700">
              <a href="#obsah">Co najdeš</a>
              <a href="#nabidka">Balíčky</a>
              <a href="#jazyk">Jak to funguje</a>
              <a href="#pro-koho">Pro koho</a>
              <a href="#blog">Blog</a>
            </nav>
          </div>
        )}
      </header>

      <section id="uvod" className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_14%_18%,rgba(37,99,235,0.18),transparent_34%),radial-gradient(circle_at_88%_10%,rgba(124,58,237,0.17),transparent_30%),linear-gradient(180deg,#ffffff_0%,#eef6fc_100%)]" />
        <div className="absolute left-[56%] top-24 -z-10 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute right-0 top-0 -z-10 h-full w-1/2 bg-[linear-gradient(135deg,transparent_0%,transparent_40%,rgba(37,99,235,0.08)_40%,rgba(37,99,235,0.08)_100%)]" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-[1.08fr_0.92fr] lg:px-8 lg:py-24">
          <div>
            <Badge>
              <Icon name="spark" size={16} />
              Balíčky pro vysokoškoláky
            </Badge>
            <h1 className="mt-7 max-w-4xl text-5xl font-semibold leading-[1.03] tracking-[-0.055em] text-slate-950 md:text-6xl lg:text-7xl">
              Materiály od člověka, který už pomohl projít tisícům závěrečných prací.
            </h1>
            <p className="mt-7 max-w-3xl text-[1.05rem] leading-7 text-slate-600">
              Přesně vím, kde studenti ztrácí čas, kde dělají chyby a co vedoucí u bakalářek a diplomek skutečně řeší. Najdeš tu podklady, které nejsou obecné rady z internetu ani od rádoby mistrů z TikToku, ale výběr postavený na zkušenosti s tisíci témat a dokončených prací od akademika.
            </p>

            <div className="mt-8 flex flex-wrap gap-2" id="obsah">
              {topicPills.map((topic, index) => (
                <span
                  key={topic}
                  className={`rounded-full px-4 py-2 text-sm font-bold shadow-sm ring-1 ring-slate-200 ${
                    index === 0 ? "bg-blue-700 text-white ring-blue-700" : "bg-white/85 text-slate-700 backdrop-blur-xl"
                  }`}
                >
                  {topic}
                </span>
              ))}
            </div>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#nabidka" className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-700 px-7 py-3.5 text-sm font-bold text-white shadow-xl shadow-blue-700/20 transition hover:bg-blue-800">
                Koupit balíček <Icon name="arrow" size={17} />
              </a>
              <a href="#blog" className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-bold text-slate-900 shadow-sm transition hover:border-blue-300 hover:text-blue-800">
                Užitečné články k závěrečným pracím a studiu
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-5 top-8 z-10 hidden rounded-3xl border border-blue-100 bg-white/90 p-4 shadow-xl shadow-blue-950/10 backdrop-blur-xl lg:block">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">Problém</p>
              <p className="mt-2 max-w-48 text-sm font-semibold leading-5 text-slate-900">Víš, že musíš psát. Nevíš, kde přesně začít.</p>
            </div>
            <div className="rounded-[2.2rem] border border-white/70 bg-white/80 p-4 shadow-2xl shadow-blue-950/10 backdrop-blur-xl">
              <div className="overflow-hidden rounded-[1.7rem] bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 p-5 text-white">
                <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-red-400" />
                    <span className="h-3 w-3 rounded-full bg-yellow-300" />
                    <span className="h-3 w-3 rounded-full bg-green-400" />
                  </div>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-blue-100">student.mode</span>
                </div>
                <img src={images.hero} alt="Student u počítače a metodik" className="mx-auto max-h-[520px] w-full object-contain" />
              </div>
            </div>
            <div className="absolute -right-3 bottom-7 hidden rounded-3xl bg-blue-700 p-5 text-white shadow-xl shadow-blue-700/25 lg:block">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-100">Řešení</p>
              <p className="mt-2 max-w-48 text-sm font-semibold leading-5">Dostaneš postup, který se dá použít hned.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-10 lg:px-8">
        <div className="grid gap-4 md:grid-cols-3">
          {proofCards.map((item) => (
            <div key={item.label} className="rounded-[1.7rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/10">
              <p className="text-3xl font-semibold tracking-tight text-slate-950">{item.value}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="nabidka" className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.86fr_1.14fr] lg:items-stretch">
          <div className="rounded-[2.2rem] bg-slate-950 p-8 text-white shadow-2xl shadow-slate-950/20 md:p-10">
            <Badge tone="dark">
              <Icon name="brain" size={16} />
              Co mi to tu teda vlastně nabízíš?
            </Badge>
            <h2 className="mt-7 text-5xl font-semibold leading-[1.04] tracking-[-0.045em] md:text-6xl">
              Balíčky, které pomohou překonat strach z bakalářek, diplomek a jiných závěrečných prací.
            </h2>
            <p className="mt-6 text-lg leading-7 text-slate-300">
              Postupy a metody jsou vytvořené s důrazem na jednoduchost, abyste neztráceli čas a i přesto měli obhajitelnou práci.
            </p>
            <p className="mt-5 text-base leading-6 text-slate-300">
              V době TikToku vám kdekdo poradí, jaký nástroj použít a jaké AI si otevřít. Tady ale dostáváte produkty a služby od člověka, který pomáhal vytvořit nebo dotáhnout tisíce prací, zná myšlenkové pochody stovek vedoucích po celé ČR i na Slovensku a staví postupy na akademickém základu i extrémně široké zkušenosti.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#kontakt" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-blue-50">
                Koupit balíček <Icon name="cart" size={16} />
              </a>
              <a href="#blog" className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/[0.08] px-6 py-3 text-sm font-bold text-white transition hover:bg-white/[0.14]">
                Přejít na blog
              </a>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            {simpleCards.map((card, index) => (
              <article key={card.title} className="flex min-h-[360px] flex-col justify-between rounded-[2.35rem] border border-slate-200 bg-white p-10 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/10">
                <div>
                  <div className={`mb-12 flex h-20 w-20 items-center justify-center rounded-[1.8rem] ${index === 1 ? "bg-blue-700 text-white" : "bg-blue-50 text-blue-700"}`}>
                    <Icon name={index === 2 ? "shield" : index === 1 ? "brain" : "file"} size={31} />
                  </div>
                  <h3 className="text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-slate-950">{card.title}</h3>
                  <p className="mt-8 text-lg leading-7 text-slate-600">{card.text}</p>
                </div>
                <a href="#kontakt" className="mt-8 inline-flex items-center gap-2 text-lg font-bold text-blue-700 transition hover:gap-3">
                  Chci postup <Icon name="arrow" size={20} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="jazyk" className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.96fr_1.04fr] lg:items-center">
          <div className="relative order-2 lg:order-1">
            <div className="absolute -inset-5 -z-10 rounded-[2.5rem] bg-blue-100/70 blur-2xl" />
            <div className="rounded-[2.2rem] border border-slate-200 bg-white p-4 shadow-xl shadow-blue-950/10">
              <img src={images.maze} alt="Metodik v akademickém bludišti" className="mx-auto max-h-[540px] w-full object-contain" />
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <Badge tone="violet">
              <Icon name="shield" size={16} />
              Akademický jazyk přeložený do normální řeči
            </Badge>
            <h2 className="mt-7 text-5xl font-semibold leading-[1.04] tracking-[-0.045em] text-slate-950 md:text-6xl">
              Jestli u psaní vypadáte jako náš metodik, je to úplně zbytečné.
            </h2>
            <p className="mt-6 text-lg leading-7 text-slate-600">
              Všechno je těžké, když nevíte, jak na to. Na bakalářských a diplomových seminářích vám to většinou řeknou, ale svým jazykem. Akademici mají prostě vlastní styl vyjadřování. Když jejich výklad přetáhnu do normální řeči, často zjistíte, že jde o úplně triviální věci.
            </p>
            <div className="mt-8 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-blue-700">Proč tomu nerozumíte od profesorů?</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {academicWords.map((word) => (
                  <span key={word} className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-semibold text-slate-700 ring-1 ring-slate-200">
                    {word}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-base leading-6 text-slate-600">
                V praxi vás často zahlcují těmito slovy. Jenže skoro vždycky se dají vysvětlit lidsky, bez pózy a bez toho, aby člověk předstíral, že je konferenční sborník.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.3rem] bg-gradient-to-br from-blue-700 via-indigo-700 to-violet-800 p-8 text-white shadow-2xl shadow-blue-950/20 md:p-12">
          <div className="absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.22),transparent_36%)]" />
          <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_0.72fr] lg:items-center">
            <div>
              <Icon name="quote" size={52} className="text-blue-100" />
              <h2 className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.04em] md:text-5xl">
                „Balíčky ti práci nenapíšou, ale s balíčky práci napíšeš.“
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-7 text-blue-50">
                Bez balíčku možná jo. S balíčkem určitě a rychleji. Balíček je návod, jako byste podle něj stavili hrad z lega.
              </p>
            </div>
            <div className="rounded-[2rem] bg-white/[0.12] p-4 ring-1 ring-white/[0.18]">
              <img src={images.methodik} alt="Metodik přemýšlí nad postupem" className="mx-auto max-h-[420px] w-full object-contain" />
            </div>
          </div>
        </div>
      </section>

      <section id="pro-koho" className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="mb-9 grid gap-5 lg:grid-cols-[0.72fr_1fr] lg:items-end">
          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-blue-700">Pro koho</p>
            <h2 className="text-5xl font-semibold leading-[1.04] tracking-[-0.045em] text-slate-950 md:text-6xl">
              Největší efekt poznají ti, kterým už nezbývá moc sil.
            </h2>
          </div>
          <p className="text-lg leading-7 text-slate-600">
            Balíčky jsou vhodné skoro pro každého. Nejvíc ale pomůžou lidem, kteří studují při práci, řeší rodinu, nestíhají a zároveň chtějí práci dokončit poctivě.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch">
          <div className="rounded-[2.2rem] border border-slate-200 bg-white p-4 shadow-xl shadow-blue-950/10">
            <img src={images.applicants} alt="Různí studenti čekají na pomoc metodika" className="mx-auto max-h-[560px] w-full object-contain" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {audienceCards.map((item) => (
              <article key={item.title} className="rounded-[1.6rem] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/10">
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                  <Icon name="check" size={20} />
                </div>
                <h3 className="text-xl font-semibold tracking-tight text-slate-950">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="blog" className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="rounded-[2.2rem] border border-blue-100 bg-white p-8 shadow-xl shadow-blue-950/[0.08] md:p-12">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div>
              <Badge>
                <Icon name="file" size={16} />
                Užitečné články k závěrečným pracím a studiu
              </Badge>
              <h2 className="mt-7 text-5xl font-semibold leading-[1.04] tracking-[-0.045em] text-slate-950 md:text-6xl">
                Blog jako druhý vstup: rychlá pomoc, vysvětlení pojmů a praktické návody.
              </h2>
              <p className="mt-5 leading-7 text-slate-600">
                Kdo zatím nechce kupovat balíček, může začít článkem. Blog bude fungovat jako přehledný rozcestník k cílům práce, metodice, výzkumu, AI, rešerši i obhajobě.
              </p>
              <a href="#kontakt" className="mt-7 inline-flex items-center gap-2 rounded-full bg-blue-700 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-700/20 transition hover:bg-blue-800">
                Přejít na blog <Icon name="arrow" size={16} />
              </a>
            </div>
            <div className="rounded-[2.2rem] bg-slate-950 p-8 text-white shadow-xl shadow-slate-950/20 md:p-10">
              <div className="flex h-full min-h-[320px] flex-col justify-between rounded-[1.7rem] border border-white/10 bg-[radial-gradient(circle_at_20%_20%,rgba(37,99,235,0.35),transparent_34%),radial-gradient(circle_at_90%_10%,rgba(124,58,237,0.28),transparent_34%),rgba(255,255,255,0.05)] p-7">
                <div>
                  <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-3xl bg-white/[0.1] text-blue-100 ring-1 ring-white/15">
                    <Icon name="file" size={30} />
                  </div>
                  <h3 className="text-4xl font-semibold leading-[1.06] tracking-[-0.04em]">Užitečné články k závěrečným pracím a studiu.</h3>
                  <p className="mt-5 max-w-xl text-base leading-6 text-slate-300">
                    Místo pro rychlé vysvětlení pojmů, krátké návody a praktické texty, když si člověk chce nejdřív něco projít sám.
                  </p>
                </div>
                <a href="#kontakt" className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-blue-50">
                  Přejít na blog <Icon name="arrow" size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="kontakt" className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.4rem] bg-slate-950 p-8 text-white shadow-2xl shadow-slate-950/20 md:p-12">
          <div className="absolute inset-y-0 right-0 w-1/2 bg-[radial-gradient(circle_at_70%_30%,rgba(37,99,235,0.35),transparent_38%),radial-gradient(circle_at_60%_80%,rgba(124,58,237,0.26),transparent_35%)]" />
          <div className="relative z-10 max-w-3xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-blue-200">Další krok</p>
            <h2 className="mt-4 text-5xl font-semibold leading-[1.04] tracking-[-0.045em] md:text-6xl">
              Vyber balíček, získej postup a přestaň se motat v bludišti.
            </h2>
            <p className="mt-5 text-lg leading-7 text-slate-300">
              Hlavní volba je jednoduchá: koupit balíček, nebo si zatím projít užitečné články. Zbytek má jen pomoct poznat, že jste na správném místě.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#nabidka" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-blue-50">
                Koupit balíček <Icon name="cart" size={17} />
              </a>
              <a href="#blog" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/[0.08] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-white/[0.14]">
                Užitečné články
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between lg:px-8">
          <p>© {currentYear} VŠ efektivně. Všechna práva vyhrazena.</p>
          <div className="flex flex-wrap gap-5">
            <a href="#uvod" className="hover:text-blue-700">Nahoru</a>
            <a href="#nabidka" className="hover:text-blue-700">Balíčky</a>
            <a href="#blog" className="hover:text-blue-700">Blog</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
