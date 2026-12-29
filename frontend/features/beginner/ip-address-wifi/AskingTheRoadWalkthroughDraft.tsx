"use client";

import { useEffect, useState, type ReactNode } from "react";
import { SegmentedProgressBar } from "@/components/SegmentedProgressBar";
import { StoryText } from "@/components/StoryText";
import { LanMap } from "./LanMap";
import { DEFAULT_DEVICES, type Device } from "./network";
import {
  SceneBoardPosted,
  SceneCheckpointReply,
  SceneOceanCrossing,
  SceneOpeningBookmark,
  ScenePipsHouse,
  SceneStationMap,
} from "./StorybookScenes";

/** DRAFT — Chapter 12 "Asking the Road" (ping and traceroute; chapter
 * title provisional), written 2026-12-29 from the reviewed proposal
 * (five independent review rounds). One evening the Board is slow,
 * though it was fast that morning. Dad shows Pip ping: ask "are you
 * there?" and measure the answer's time. Inside the house the answer
 * is fast; to the Board it is slow. Traceroute raises the TTL one by
 * one, and each junction names itself with a card [ICMP Time
 * Exceeded] — never a letter, which is the HTTP response only. One
 * junction stays quiet; further on, the time jumps, twice. The
 * building itself answers [ICMP Echo Reply]. The conclusion stays
 * within what the tool shows: the time is spent somewhere beyond
 * that junction, outward or return unknown, and ping never measured
 * the Board program's own work. Story text annotates technical
 * counterparts in []; explanation text uses the technical terms
 * directly. Illustrations are the existing StorybookScenes
 * placeholders. */
export function AskingTheRoadWalkthroughDraft({
  onComplete,
  initialStep,
  onStepChange,
}: {
  onComplete: () => void;
  initialStep?: number;
  onStepChange?: (step: number, total: number) => void;
}) {
  const houseDevices: Device[] = DEFAULT_DEVICES;

  interface Step {
    section: string;
    title: string;
    story?: { text: string; illustration: ReactNode };
    body: ReactNode;
    visual?: ReactNode;
  }

  const steps: Step[] = [
    // ----------------------------- Welcome ---------------------------
    {
      section: "Welcome",
      title: "What you learn from this chapter",
      body: (
        <div className="space-y-3">
          <p>
            Last chapter, Pip learned to check. This chapter, the Board is
            slow, and checking the screen is not enough. Pip learns to ask the
            road itself where the time goes.
          </p>
          <p>
            The tools are ping and traceroute: ask &ldquo;are you there?&rdquo;
            and measure the answer, then ask each junction on the way to name
            itself.
          </p>
        </div>
      ),
      visual: <LanMap devices={houseDevices} conflictIds={new Set()} packet={null} />,
    },
    {
      section: "Welcome",
      title: "The chapter at a glance",
      body: (
        <div className="space-y-3">
          <p>
            Evening. The Board is slow, though it was fast this morning. Dad
            shows Pip a tool that asks and measures. Inside the house, the
            answer is fast. To the Board, it is slow.
          </p>
          <p>
            So Pip asks the junctions one by one, until the time jumps. The
            road is open. The time is spent somewhere beyond one junction.
          </p>
        </div>
      ),
      visual: <LanMap devices={houseDevices} conflictIds={new Set()} packet={null} />,
    },
    // --------------------------- 1. A Slow Evening -------------------
    {
      section: "1. A Slow Evening",
      title: "A Slow Evening",
      story: {
        text: "That evening, the Board is slow.\nPip: \"It was fast this morning.\"\nHe taps, and waits. The page creeps in.\nPip: \"Is it the house? Is it us?\"\nDad: \"Let's ask, and see.\"",
        illustration: <ScenePipsHouse />,
      },
      body: (
        <p>
          Slowness has a place: the house, the road, or the building. This
          morning the same Board answered fast, so something changed. Checking
          now means finding where the time goes.
        </p>
      ),
    },
    {
      section: "1. A Slow Evening",
      title: "Dad's App",
      story: {
        text: "Dad takes Pip's phone.\nDad: \"There's a tool that asks, 'Are you there?'\"\nDad: \"It measures how long the answer takes. It's called ping.\"\nPip: \"Asking the Board?\"\nDad: \"Asking the road first. If the Board's own work is slow, ping stays fast.\"",
        illustration: <ScenePipsHouse />,
      },
      body: (
        <p>
          Ping sends an ICMP Echo Request and measures the time until the ICMP
          Echo Reply returns: the round-trip time, or RTT. It measures the
          road and the other machine making its reply. The Board
          program&rsquo;s own work is not in it.
        </p>
      ),
    },
    // ----------------------------- 2. Asking -------------------------
    {
      section: "2. Asking",
      title: "Inside the House",
      story: {
        text: "Pip closes his eyes, and steps into the dream world.\nAt Phone Station [smartphone], a small crate [packet] rolls out.\nOn it, one question: are you there? [ICMP Echo Request]\nClerk: \"To your dad's PC. Watch.\"\nThe answer [ICMP Echo Reply] is back at once.\nPip: \"Fast.\"\nClerk: \"Inside the house, yes.\"",
        illustration: <SceneStationMap />,
      },
      body: (
        <p>
          Inside the house, the round-trip time is tiny. Whatever is slow
          tonight, the house segment itself answers at once.
        </p>
      ),
    },
    {
      section: "2. Asking",
      title: "To the Board",
      story: {
        text: "Clerk: \"Now the Board.\"\nThe crate rolls out, down the long road.\nPip: \"It's taking long.\"\nClerk: \"Wait for the answer.\"\nAt last, the answer comes home.\nPip: \"Where did the time go?\"",
        illustration: <SceneOceanCrossing />,
      },
      body: (
        <p>
          The reply came back, so the road to the building is open. But the
          round-trip time is long. The time is spent somewhere on the way, and
          ping alone does not say where.
        </p>
      ),
    },
    // --------------------------- 3. Junction by Junction -------------
    {
      section: "3. Junction by Junction",
      title: "The Number",
      story: {
        text: "Clerk: \"We ask each junction on the way.\"\nClerk: \"The crate carries a number.\"\nPip: \"What number?\"\nClerk: \"How many junctions it may reach. One means: reach the first, stop, and name yourself.\"\nClerk: \"That number is called TTL.\"\nPip: \"Send it with one.\"",
        illustration: <SceneStationMap />,
      },
      body: (
        <p>
          Every packet carries a TTL, a limit on how many routers it may pass.
          Each router lowers it by one. At zero, the router does not forward
          the packet; it answers with an ICMP Time Exceeded message instead.
        </p>
      ),
    },
    {
      section: "3. Junction by Junction",
      title: "One Junction Only",
      story: {
        text: "The crate rolls to the first junction [gateway].\nIt stops there. A name card [ICMP Time Exceeded] comes back.\nClerk: \"Your house's gateway. And fast.\"\nPip: \"So the house is fine?\"\nClerk: \"To the gateway, yes.\"",
        illustration: <SceneCheckpointReply />,
      },
      body: (
        <p>
          With TTL 1, the first router answers: the house gateway. Its reply
          time is short, so the house and its exit are fast. Beyond the
          gateway is still unmeasured.
        </p>
      ),
    },
    {
      section: "3. Junction by Junction",
      title: "One More",
      story: {
        text: "Pip: \"Two, this time.\"\nThe crate passes the gateway, and stops at the next junction [router].\nIts name card comes back, still fast.\nClerk: \"Further, and still fast.\"",
        illustration: <SceneCheckpointReply />,
      },
      body: (
        <p>
          This is traceroute: raise the TTL one by one, and each router along
          the road names itself in turn, with the time its answer took.
        </p>
      ),
    },
    {
      section: "3. Junction by Junction",
      title: "The Quiet Junction",
      story: {
        text: "Pip: \"Three.\"\nThe crate rolls out. No card comes back.\nPip: \"Did it fall?\"\nClerk: \"Some junctions don't name themselves.\"\nClerk: \"Send four, and see.\"",
        illustration: <SceneCheckpointReply />,
      },
      body: (
        <p>
          Some routers never send ICMP Time Exceeded, or send it rarely.
          Traceroute shows stars there. Silence from one junction does not
          mean the road is cut; the next answer proves it.
        </p>
      ),
    },
    {
      section: "3. Junction by Junction",
      title: "Further and Further",
      story: {
        text: "Pip sends four, then five, then more.\nJunction after junction names itself.\nClerk: \"A little slower each time.\"\nPip: \"Next. Next.\"",
        illustration: <SceneOceanCrossing />,
      },
      body: (
        <p>
          The road to the building has many junctions. As the TTL rises, the
          answers come from further away, and the round-trip time grows little
          by little.
        </p>
      ),
    },
    {
      section: "3. Junction by Junction",
      title: "The Jump",
      story: {
        text: "The next card takes much longer.\nPip: \"From here!\"\nClerk: \"Send the same number again.\"\nThe card is slow again.\nClerk: \"Somewhere beyond here, then.\"\nClerk: \"Outward or return, we can't tell.\"",
        illustration: <SceneCheckpointReply />,
      },
      body: (
        <p>
          From one junction on, the time jumps, and stays jumped. The time is
          spent somewhere beyond it. Whether on the outward road, the return
          road, or in making the answer, traceroute alone cannot say.
        </p>
      ),
    },
    {
      section: "3. Junction by Junction",
      title: "All the Way",
      story: {
        text: "Pip raises the number, again and again.\nAt last, no name card comes back.\nInstead, an answer: I am here. [ICMP Echo Reply]\nPip: \"The building itself.\"\nClerk: \"The road is open. The time is beyond that junction.\"",
        illustration: <SceneBoardPosted />,
      },
      body: (
        <p>
          The last answer is different: not a name card from a junction, but
          the building&rsquo;s own echo reply. The road works end to end. The
          long time is spent beyond the junction where it jumped.
        </p>
      ),
    },
    // ----------------------------- 4. Evening Again ------------------
    {
      section: "4. Evening Again",
      title: "Not the House",
      story: {
        text: "Pip opens his eyes. The Board is still slow.\nPip: \"Inside the house was fast. To the gateway too.\"\nDad: \"The time is out on the road, somewhere.\"\nPip: \"We can't fix the road.\"\nDad: \"No. Tonight, we wait, or use it slowly.\"",
        illustration: <SceneOpeningBookmark />,
      },
      body: (
        <p>
          Fault isolation, with its limits stated: the house is fast, the road
          is open, and the time is spent somewhere beyond one junction. Why,
          the tool does not say. Knowing where is already knowing a lot.
        </p>
      ),
    },
    // ----------------------------- Wrap-up ---------------------------
    {
      section: "Wrap-up",
      title: "Now it's your turn",
      body: (
        <div className="space-y-3">
          <p>What this chapter covered:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Ping asks &ldquo;are you there?&rdquo; and measures the answer&rsquo;s round-trip time. The server program&rsquo;s own work is not in it.</li>
            <li>TTL limits how many routers a packet may pass. At zero, the router answers instead of forwarding.</li>
            <li>Traceroute raises the TTL one by one, and each junction names itself with its answer time.</li>
            <li>A quiet junction is not a cut road. A jump in time says the time is spent beyond there, not why.</li>
            <li>Checking has tools now: ask the house, ask the road, and say only what the answers show.</li>
          </ul>
          <p>Next chapter: the doors of the house.</p>
        </div>
      ),
      visual: <LanMap devices={houseDevices} conflictIds={new Set()} packet={null} />,
    },
  ];

  const [step, setStep] = useState(() =>
    initialStep !== undefined
      ? Math.max(0, Math.min(initialStep, steps.length - 1))
      : 0,
  );

  const total = steps.length;
  const current = steps[step];

  useEffect(() => {
    onStepChange?.(step, total);
  }, [step, total, onStepChange]);
  const isLast = step === total - 1;
  const isFirst = step === 0;

  const goNext = () => {
    if (isLast) {
      onComplete();
      return;
    }
    setStep((s) => Math.min(total - 1, s + 1));
  };
  const goBack = () => setStep((s) => Math.max(0, s - 1));

  return (
    <div className="rounded-lg bg-storybook-paper p-5 space-y-4 font-storybook-body text-storybook-ink">
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-center sm:text-left">
        <span className="text-xs uppercase tracking-wide text-storybook-accent-dark sm:flex-1">{current.section}</span>
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={goBack}
            disabled={isFirst}
            className="px-3 py-1.5 rounded-md bg-white/70 hover:bg-white disabled:opacity-40 text-sm text-storybook-ink border border-storybook-ink/10"
          >
            Back
          </button>
          <button
            onClick={goNext}
            className="px-3 py-1.5 rounded-md bg-storybook-accent hover:bg-storybook-accent-dark text-sm font-medium text-white"
          >
            {isLast ? "Finish" : "Next"}
          </button>
        </div>
        <span className="text-xs text-storybook-ink/60 sm:flex-1 sm:text-right">
          Step {step + 1} of {total}
        </span>
      </div>

      <SegmentedProgressBar
        sections={steps.map((s) => s.section)}
        currentStep={step}
        onSelectStep={setStep}
        proportional
      />

      <div className="space-y-4">
        {current.story && (
          <div className="space-y-3 pb-4 mb-1 border-b border-storybook-ink/15">
            {current.story.illustration}
            <StoryText text={current.story.text} />
          </div>
        )}

        <h3 className="text-2xl font-storybook-heading text-storybook-accent">{current.title}</h3>
        <div className="text-sm text-storybook-ink/90 leading-relaxed space-y-3">{current.body}</div>

        {current.visual && <div className="space-y-3">{current.visual}</div>}
      </div>
    </div>
  );
}
