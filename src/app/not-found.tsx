import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[80svh] items-center overflow-hidden bg-navy-950 text-white">
      <div
        aria-hidden
        className="animate-aurora absolute -top-1/4 left-1/3 h-[36rem] w-[36rem] rounded-full bg-brand-blue/20 blur-[140px]"
      />
      <div aria-hidden className="grid-lines-dark absolute inset-0 opacity-30" />

      <div className="container-page relative text-center">
        <p className="font-display text-display-2xl leading-none font-bold text-white/8">
          404
        </p>
        <h1 className="-mt-8 text-display-md text-white sm:-mt-14">
          That page has been{" "}
          <span className="text-gradient-brand">cleaned away</span>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-lead text-white/55">
          The link may be out of date, or the page has moved as part of a site
          restructure.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/" variant="emerald" withArrow>
            Back to home
          </Button>
          <Button href="/contact" variant="ghost">
            Contact us
          </Button>
        </div>
      </div>
    </section>
  );
}
