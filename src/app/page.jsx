"use client";

import Image from "next/image";
import Link from "next/link";
import { MotionConfig, motion } from "framer-motion";
import { FloatingNav } from "./components/navigation/FloatingNav";

const EASE = [0.22, 1, 0.36, 1];

// Rise and fade in once, as the content scrolls into view.
const reveal = (delay = 0, y = 32) => ({
  initial: { opacity: 0, y },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7, ease: EASE, delay },
});

const STEPS = [
  {
    title: ["One bill", "for four"],
    text: "Snap the receipt and the items and prices fill in for you.",
    image: "/landing/step-scan.webp",
    alt: "SplitPals listing five items read from a receipt, ready to assign",
  },
  {
    title: ["Tick who", "had what"],
    text: "The pork set was for everyone, so it splits four ways.",
    image: "/landing/step-pick.webp",
    alt: "SplitPals with four friends ticked for one shared item",
  },
  {
    title: ["Everyone gets", "their own share"],
    text: "Share one receipt per friend, or send the whole bill to the group chat.",
    image: "/landing/step-share.webp",
    alt: "SplitPals receipt showing the items and total for each friend",
  },
  {
    title: ["It stays until", "it’s settled"],
    text: "Mark friends as they pay. Unpaid bills keep their spot on your list.",
    image: "/landing/step-settle.webp",
    alt: "SplitPals list of unpaid bills with the total still owed",
  },
];

const REASONS = [
  ["Guards your share", "You pay for what you had, and nothing else."],
  ["Never leaves", "Unpaid bills stay on your list until everyone settles."],
  ["Keeps the peace", "A clean receipt does the asking, so you don’t have to."],
];

const QUESTIONS = [
  ["Do my friends need the app?", "No. Their share is sent as an image, so any group chat works."],
  ["Does SplitPals collect the money?", "No. Friends pay you the usual way, then you mark them as paid."],
  ["Can we split one item?", "Yes. Tap the item, choose who shared it, and the cost splits evenly."],
  ["Does scanning always get it right?", "Not always. Check the items before saving and fix any mistakes."],
  ["Do I have to install anything?", "No. Add it to your home screen only if you want to."],
  ["Who can see my bills?", "Only you, unless you choose to share them."],
];

// Paw prints between steps, measured from the middle of the row.
const TRAIL = [
  [66, 510],
  [8, 556],
  [-14, 602],
  [-72, 648],
];

const paw = (i) => ({
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { duration: 0.3, ease: EASE, delay: 0.2 + i * 0.18 },
});

function Step({ step, index }) {
  const flipped = index % 2 === 1;
  return (
    <li className="relative md:grid md:h-[420px] md:grid-cols-2 md:items-center lg:h-[500px] xl:h-[560px]">
      <motion.div
        {...reveal()}
        className={flipped ? "md:order-2 md:pl-10" : undefined}
      >
        <h3 className="font-display text-5xl leading-none font-extrabold text-dark lg:text-6xl xl:text-7xl">
          {step.title[0]}
          <span className="block text-orange-border">{step.title[1]}</span>
        </h3>
        <p className="mt-2 max-w-[290px] text-balance font-medium text-dark md:mt-4 lg:max-w-[360px] lg:text-xl lg:leading-[30px]">
          {step.text}
        </p>
      </motion.div>

      <div
        className={`relative mt-6 w-[248px] md:mt-0 md:w-[290px] md:justify-self-center lg:w-[350px] xl:w-[400px] ${
          flipped ? "" : "ml-auto md:ml-0"
        }`}
      >
        {index === 0 && (
          <motion.div
            {...reveal(0.25)}
            className="absolute top-[19%] right-[73%] w-[68%] md:right-[90%] md:w-[55%] lg:w-[70%]"
          >
            <Image
              src="/landing/receipt.webp"
              alt="Paper receipt from a Korean grill, total 2,366 pesos"
              width={560}
              height={640}
              sizes="(min-width: 1024px) 280px, 170px"
              className="h-auto w-full"
            />
          </motion.div>
        )}
        {index > 0 && (
          <div
            aria-hidden="true"
            className={`absolute top-[30%] flex flex-col gap-9 md:hidden ${
              flipped ? "left-full ml-6" : "right-full mr-6"
            }`}
          >
            {[0, 1, 2, 3].map((i) => (
              <motion.img
                key={i}
                src="/landing/paw.png"
                alt=""
                {...paw(i)}
                className={`w-9 max-w-none rotate-180 [image-rendering:pixelated] ${i % 2 ? "translate-x-8" : ""}`}
              />
            ))}
          </div>
        )}
        <motion.div {...reveal(0.1, 72)} className="relative">
          <Image
            src={step.image}
            alt={step.alt}
            width={800}
            height={1518}
            sizes="(min-width: 1280px) 400px, (min-width: 768px) 350px, 248px"
            className="h-auto w-full"
          />
        </motion.div>
      </div>

      {index < STEPS.length - 1 && (
        <div aria-hidden="true" className="absolute inset-0 hidden xl:block">
          {TRAIL.map(([x, y], i) => (
            <motion.img
              key={y}
              src="/landing/paw.png"
              alt=""
              {...paw(i)}
              className="absolute w-13 [image-rendering:pixelated]"
              style={{
                left: `calc(50% + ${(flipped ? -x : x) - 26}px)`,
                top: `${(y / 560) * 100}%`,
                rotate: flipped ? 130 : -130,
              }}
            />
          ))}
        </div>
      )}
    </li>
  );
}

export default function LandingPage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh overflow-x-clip bg-backgroud font-body text-dark">
        <FloatingNav />

        <div>
          <section
            id="top"
            tabIndex={-1}
            className="pixels-hero overflow-hidden px-5 pt-23 pb-6 text-center outline-none md:pt-27 md:pb-7"
          >
            <motion.div
              initial={{ y: 24 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <h1 className="font-display text-[44px] leading-none font-extrabold md:text-7xl lg:text-8xl lg:leading-[92px]">
                Split the bill
                <span className="block text-orange-border">
                  Keep the friends
                </span>
              </h1>
              <p className="mx-auto mt-4 max-w-[270px] text-balance font-medium md:max-w-none md:text-xl md:leading-[30px]">
                Scan it, tick who had what, and send everyone their exact share.
              </p>
              <Link
                href="/launch"
                className="landing-button mt-4 bg-orange-border text-white"
              >
                Try SplitPals free
              </Link>
            </motion.div>

            {/* Positions are percentages of this box, so the group scales as one. */}
            <div className="relative -mx-5 mt-4 sm:mx-auto sm:max-w-[430px] md:max-w-[1100px]">
              <div className="pt-[35.4%] md:pt-[18.1%]" />
              <motion.div
                className="absolute top-0 left-[29%] w-[42%] md:left-[39.7%] md:w-[20.5%]"
                initial={{ y: "70%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.5 }}
              >
                <Image
                  src="/landing/corgi-bust.webp"
                  alt="The SplitPals corgi peeking over a phone"
                  width={800}
                  height={818}
                  sizes="(min-width: 768px) 226px, 180px"
                  loading="eager"
                  className="h-auto w-full"
                />
              </motion.div>
              <div className="relative aspect-[390/480] md:aspect-[1100/724]">
                <motion.div
                  className="absolute top-[15.8%] left-[-17.7%] w-[55%] md:top-[-2.3%] md:left-0 md:w-[36%]"
                  initial={{ x: "45%" }}
                  animate={{ x: 0 }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
                >
                  <Image
                    src="/landing/hero-receipt.webp"
                    alt="A shared bill in SplitPals with a total for each friend"
                    width={800}
                    height={1470}
                    sizes="(min-width: 768px) 397px, 236px"
                    loading="eager"
                    className="h-auto w-full"
                  />
                </motion.div>
                <motion.div
                  className="absolute top-[15.8%] left-[62.8%] w-[55%] md:top-[-2.3%] md:left-[64%] md:w-[36%]"
                  initial={{ x: "-45%" }}
                  animate={{ x: 0 }}
                  transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
                >
                  <Image
                    src="/landing/hero-bills.webp"
                    alt="All bills in SplitPals, marked settled or unsettled"
                    width={800}
                    height={1470}
                    sizes="(min-width: 768px) 397px, 236px"
                    loading="eager"
                    className="h-auto w-full"
                  />
                </motion.div>
                <Image
                  src="/landing/hero-assign.webp"
                  alt="Assigning items to friends in SplitPals"
                  width={700}
                  height={1448}
                  sizes="(min-width: 768px) 350px, 256px"
                  preload
                  className="absolute top-0 left-[20.3%] h-auto w-[59.5%] md:left-[34.1%] md:w-[31.8%]"
                />
                <motion.div
                  {...reveal(0.3)}
                  className="absolute top-[36%] left-[13.3%] w-[74.4%] md:top-[36%] md:left-[31%] md:w-[38.2%]"
                >
                  <div className="rotate-3 rounded-2xl bg-white p-2 shadow-[0_12px_28px_rgba(26,26,26,0.28)] md:p-3">
                    <Image
                      src="/landing/item-row.webp"
                      alt="Extra kimchi, 60 pesos, with an Assign button"
                      width={840}
                      height={126}
                      sizes="(min-width: 768px) 400px, 300px"
                      loading="eager"
                      className="h-auto w-full"
                    />
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          <section
            id="how"
            tabIndex={-1}
            aria-label="How it works"
            className="mx-auto max-w-[1240px] px-5 pt-12 pb-14 outline-none md:pt-28 md:pb-36 lg:pb-42 xl:pt-35 xl:pb-44"
          >
            <ol className="flex flex-col gap-14 md:gap-0">
              {STEPS.map((step, i) => (
                <Step key={step.image} step={step} index={i} />
              ))}
            </ol>
          </section>

          <section
            id="corgi"
            tabIndex={-1}
            className="mx-auto max-w-[1240px] px-5 pt-6 pb-16 outline-none"
          >
            <motion.div {...reveal()} className="text-center">
              <h2 className="font-display text-5xl leading-none font-extrabold md:text-7xl">
                Why a <span className="text-orange-border">corgi?</span>
              </h2>
              <p className="mx-auto mt-2 max-w-[230px] text-balance font-medium md:max-w-none md:text-xl md:leading-[30px]">
                Dogs guard what’s yours and stay by your side.
              </p>
            </motion.div>
            <motion.div
              {...reveal(0.15, 80)}
              className="mx-auto mt-2 -mb-14 w-[250px] md:mt-3 md:-mb-23 md:w-[400px]"
            >
              <Image
                src="/landing/corgi-standing.webp"
                alt="The SplitPals corgi standing and wagging its tail"
                width={800}
                height={873}
                sizes="(min-width: 768px) 400px, 250px"
                className="h-auto w-full"
              />
            </motion.div>
            <ul className="relative grid gap-6 rounded-3xl bg-white p-6 md:grid-cols-3 md:p-10">
              {REASONS.map(([title, text], i) => (
                <motion.li key={title} {...reveal(0.1 + i * 0.12, 20)}>
                  <h3 className="font-display text-2xl leading-7 font-bold md:text-[30px] md:leading-[34px]">
                    {title}
                  </h3>
                  <p className="mt-1 max-w-[260px] text-balance font-medium md:mt-2">
                    {text}
                  </p>
                </motion.li>
              ))}
            </ul>
          </section>

          <section
            id="questions"
            tabIndex={-1}
            className="mx-auto max-w-[1240px] px-5 pb-16 outline-none md:pt-6 md:pb-20"
          >
            <motion.h2
              {...reveal()}
              className="text-center font-display text-4xl leading-10 font-extrabold md:text-5xl md:leading-none"
            >
              Before you ask
            </motion.h2>
            <dl className="mt-5 grid gap-3 md:mt-8 md:grid-cols-2 md:gap-x-6 md:gap-y-4">
              {QUESTIONS.map(([question, answer], i) => (
                <motion.div
                  key={question}
                  {...reveal((i % 2) * 0.1, 24)}
                  className="rounded-2xl bg-white p-4 md:p-6"
                >
                  <dt className="font-bold md:font-display md:text-2xl md:leading-7">
                    {question}
                  </dt>
                  <dd className="mt-1 text-pretty font-medium">{answer}</dd>
                </motion.div>
              ))}
            </dl>
          </section>

          <section className="pixels-orange overflow-hidden">
            <div className="mx-auto flex max-w-[1240px] flex-col items-center px-5 pt-14 text-center md:grid md:grid-cols-[320px_1fr] lg:grid-cols-[520px_1fr] md:items-end md:pt-16 md:text-left">
              <motion.div {...reveal(0.1)} className="md:order-2 md:self-center md:pb-16 lg:pl-10">
                <h2 className="font-display text-5xl leading-none font-extrabold lg:text-7xl">
                  Who’s paying
                  <span className="block text-white">next time?</span>
                </h2>
                <p className="mx-auto mt-4 max-w-[230px] text-balance font-medium md:mx-0 md:mt-6 md:max-w-none md:text-xl md:leading-[30px]">
                  Whoever it is, everyone else gets a clean receipt.
                </p>
                <Link
                  href="/launch"
                  className="landing-button mt-4 bg-dark text-white md:mt-6"
                >
                  Try SplitPals free
                </Link>
              </motion.div>
              <motion.div
                {...reveal(0, 120)}
                className="mt-6 -mb-1 w-[260px] md:mt-0 lg:ml-5 lg:w-[400px]"
              >
                <Image
                  src="/landing/corgi-bust.webp"
                  alt="The SplitPals corgi smiling"
                  width={800}
                  height={818}
                  sizes="(min-width: 1024px) 400px, 260px"
                  className="h-auto w-full"
                />
              </motion.div>
            </div>
          </section>
        </div>

        <footer className="mx-auto flex max-w-[1240px] flex-col items-center gap-4 px-5 py-8 font-medium md:flex-row md:justify-between">
          <Image
            src="/onboarding/logo.svg"
            alt="SplitPals"
            width={130}
            height={31}
            className="h-auto w-[130px]"
          />
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
            <Link href="/privacy" className="transition-colors duration-300 hover:text-orange-border">
              Privacy policy
            </Link>
            <Link href="/terms" className="transition-colors duration-300 hover:text-orange-border">
              Terms of service
            </Link>
            <span className="w-full text-center md:w-auto">Made by Kent</span>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
