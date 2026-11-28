import { Fingerprint, Landmark, Play, ShieldCheck, UserRound } from "lucide-react";

import { Reveal } from "@/components/Reveal";
import { SplitText } from "@/components/SplitText";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { FEATURES, VIDEO_STEPS } from "@/lib/data";

const ICONS = {
  shield: { Icon: ShieldCheck, hover: "group-hover:animate-pls" },
  fingerprint: { Icon: Fingerprint, hover: "group-hover:animate-wig" },
  landmark: { Icon: Landmark, hover: "group-hover:animate-bnc" },
  user: { Icon: UserRound, hover: "group-hover:animate-pls" },
};

export function SecuritySection() {
  return (
    <section id="features" className="section pt-0">
      <div className="wrap">
        <Reveal>
          <div className="relative grid gap-8 overflow-hidden rounded-[22px] bg-soft p-5 xs:p-7 sm:p-[clamp(30px,5vw,60px)] lg:grid-cols-[1fr_1.5fr]">
            <i className="pointer-events-none absolute -bottom-[230px] -right-[140px] size-[420px] rounded-full border border-primary/10" />

            <div className="relative">
              <SplitText text="We’re a strategic choice." />
              <p className="lead">We’re on a mission to bring transparency to finance and show you upfront.</p>
              <Dialog>
                <DialogTrigger asChild>
                  <Button className="mt-2.5 lg:mt-[60px]">
                    <Play className="fill-current" /> Watch Video Guide
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogTitle>How FXORA works</DialogTitle>
                  <DialogDescription>A 30-second walkthrough:</DialogDescription>
                  <ol className="my-4 ml-[18px] grid list-decimal gap-2.5 text-sm text-mut">
                    {VIDEO_STEPS.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ol>
                  <DialogClose asChild>
                    <Button>Got it</Button>
                  </DialogClose>
                </DialogContent>
              </Dialog>
            </div>

            <div className="relative grid gap-x-5 gap-y-7 xs:grid-cols-2 lg:gap-x-10 lg:gap-y-[34px]">
              {FEATURES.map((f, i) => {
                const { Icon, hover } = ICONS[f.icon];
                return (
                  <Reveal key={f.title} delay={i + 1}>
                    <div className="group transition-transform duration-300 hover:-translate-y-[5px]">
                      <div className="mb-3.5 grid size-9 place-items-center rounded-full bg-mint transition-[transform,background-color] duration-500 group-hover:bg-mint2 group-hover:[transform:rotateY(360deg)]">
                        <Icon className={`size-[18px] text-primary ${hover}`} aria-hidden />
                      </div>
                      <h3 className="text-base font-semibold">{f.title}</h3>
                      <p className="mt-1.5 max-w-[26ch] text-[13px] text-mut">{f.text}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
