import Image from "next/image";
import clare from "@/public/clare.jpeg";
import { pageMetadata } from "@/app/lib/metadata";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Meet Clare, the creator behind ClareCreated, sharing approachable recipes, kitchen hacks, and food-focused lifestyle content.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="grid gap-8 pb-14 md:grid-cols-[1fr_1.1fr] md:gap-0 md:pb-24">
      <div className="relative h-[clamp(20rem,56svh,30rem)] overflow-hidden md:h-[clamp(26rem,min(78svh,56vw),50rem)] md:rounded-r-2xl">
        <Image
          src={clare}
          alt="Clare in a pink floral dress on the front steps of an ivy-covered brownstone"
          fill
          priority
          placeholder="blur"
          // Wider than the column: the photo is scaled to the column's height, then cropped.
          sizes="(min-width: 768px) 72vw, 150vw"
          className="object-cover object-[66%_60%]"
        />
      </div>

      <div className="page-gutter self-center">
        <div className="max-w-[36rem] space-y-5 text-lg md:mx-auto">
          <h1 className="font-display text-5xl leading-none tracking-[-0.01em] sm:text-7xl">about me</h1>
          <p>
            hi! i’m clare, a college student with a passion for making fun recipes and content. i love sharing fun,
            approachable recipes, baking and cooking hacks, and a peek into my daily foodie adventures. whether you’re a
            beginner or a seasoned chef, i hope to inspire you to try something new in the kitchen and enjoy the
            process. thanks for being here!
          </p>
          <p>
            when i’m not in the kitchen, you can usually find me at a cute coffee shop doing schoolwork, browsing the
            farmers market for inspo, or rewatching my favorite shows. i’m all about making cooking feel fun, cozy, and
            totally doable—even on a busy schedule. i believe food should be joyful, creative, and shared, and i’m so
            happy to have you along for the ride. ♡
          </p>
        </div>
      </div>
    </div>
  );
}
