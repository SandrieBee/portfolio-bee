import { Link } from "react-router";
import { motion } from "motion/react";
import Button from "../ui/Button";
import { SITE } from "../../constants/site";

const INTERESTS = [
  "Software Development",
  "Data Analytics",
  "Artificial Intelligence",
];

// Uses the photo address from site.js, or the file in /public as a fallback.
const PHOTO_URL = SITE.photoUrl ?? "/profile.png";

const textContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const textItem = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="container-page grid items-center gap-8 py-8 lg:grid-cols-12 lg:gap-12 lg:py-12"
    >
      <motion.div
        variants={textContainer}
        initial="hidden"
        animate="show"
        className="lg:col-span-7"
      >
        <motion.p variants={textItem} className="text-small text-muted">
          {SITE.title}
        </motion.p>

        <motion.h1 variants={textItem} className="mt-3 text-display">
          {SITE.name}
        </motion.h1>

        <motion.p
          variants={textItem}
          className="mt-5 max-w-xl text-body text-muted sm:text-lg"
        >
          {SITE.intro}
        </motion.p>

        <motion.ul
          variants={textItem}
          aria-label="Areas of interest"
          className="mt-5 flex flex-wrap gap-x-3 gap-y-1 text-small text-muted"
        >
          {INTERESTS.map((interest, index) => (
            <li key={interest} className="flex items-center gap-3">
              {index > 0 && (
                <span aria-hidden="true" className="text-muted/60">
                  /
                </span>
              )}
              {interest}
            </li>
          ))}
        </motion.ul>

        <motion.div variants={textItem} className="mt-8 flex flex-wrap gap-3">
          <Button
            as={Link}
            to="/#projects"
            size="lg"
            className="flex-1 sm:flex-none"
          >
            Explore My Work
          </Button>
          <Button
            as="a"
            href={SITE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            size="lg"
            className="flex-1 sm:flex-none"
          >
            View Resume
          </Button>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="w-full max-w-xs sm:max-w-sm lg:col-span-5 lg:justify-self-end xl:max-w-md"
      >
        <img
          src={PHOTO_URL}
          alt={`Portrait of ${SITE.name}`}
          width="800"
          height="1000"
          fetchPriority="high"
          decoding="async"
          className="aspect-[4/5] w-full rounded-ui border border-line bg-surface object-cover object-top"
        />
      </motion.div>
    </section>
  );
}