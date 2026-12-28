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
  SceneReassembling,
  SceneStationMap,
} from "./StorybookScenes";

/** DRAFT — Chapter 11 "Did It Work?" (HTTP basics; chapter title
 * provisional), written 2026-12-29. The arrival arc's epilogue: the
 * morning after Chapter 10, Pip opens the Board on his phone in
 * reality (a GET), and the chapter shows that one real action
 * translated into the dream world — the request crate travelling,
 * the room 443 keeper who does not remember him (stateless), the
 * 200 OK letter and the page coming back — then reality again: the
 * photo on the screen, checked with his own eyes. The kinds of
 * letters (404, 502, 504) are explained in Chapter 10's keeper
 * conversation, where Pip asks about the night no letter came; this
 * chapter teaches the request/response model, GET against last
 * night's POST, 200 OK, and statelessness. Story text annotates
 * technical counterparts in [] (the series' standing rule);
 * explanation text uses the technical terms directly. Illustrations
 * are the existing StorybookScenes placeholders. */
export function DidItWorkWalkthroughDraft({
  onComplete,
  initialStep,
  onStepChange,
}: {
  onComplete: () => void;
  /** 0-based step to open on, from the page URL (?step=, 1-based) —
   * reloads and shared step links resume there. */
  initialStep?: number;
  /** Fires whenever the current step changes, so the playground can keep
   * the URL's ?step= in sync. */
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
            Last chapter, the photo went up and Pip watched it happen — in the
            dream. This chapter is the morning after: Pip opens the Board on his
            phone, in reality, and checks with his own eyes.
          </p>
          <p>
            That one tap is a GET request. The chapter shows it translated into
            the dream world: what travels, what answers, and why the keeper does
            not remember Pip.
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
            Morning. Pip taps the Board. In the dream world, one small crate
            carries the asking out, and a letter and a page come back. Then
            reality again: the cheese, on the screen.
          </p>
          <p>
            The asking and the answer are HTTP: a request, then a response, and
            that is the whole exchange. Every time, from the start.
          </p>
        </div>
      ),
      visual: <LanMap devices={houseDevices} conflictIds={new Set()} packet={null} />,
    },
    // ------------------------------ 1. Morning -----------------------
    {
      section: "1. Morning",
      title: "Morning",
      story: {
        text: "Pip wakes in his own bed.\nThe keeper's words are still with him. Check — with your own eyes.\nHe takes his phone, and taps the Board.\nPip: \"With my own eyes, then.\"\nThat tap, in the dream world, looks like this.",
        illustration: <ScenePipsHouse />,
      },
      body: (
        <p>
          In reality, Pip sees only his screen. The dream world is the same
          network, seen from inside: the tap sends a request, and everything
          that follows in this chapter is that request&rsquo;s journey and its
          answer&rsquo;s return.
        </p>
      ),
    },
    // --------------------------- 2. The Translation ------------------
    {
      section: "2. The Translation",
      title: "One Small Crate",
      story: {
        text: "At Phone Station, one small crate [packet] rolls out.\nNo photo inside. Only a request, with GET written on it.\nLast night was the other way. The photo itself went up — that was POST.\nToday the asking goes out, and the load comes back.\nThe road is the same road. Pip knows every stretch of it now.",
        illustration: <SceneOceanCrossing />,
      },
      body: (
        <div className="space-y-3">
          <p>
            HTTP is a request and a response: the phone asks first, the server
            answers, and the exchange is complete. Nothing travels until the
            phone asks.
          </p>
          <p>
            GET means &ldquo;show me&rdquo; — the request carries no load, and
            the page comes back in the response. POST means &ldquo;take
            this&rdquo; — last night&rsquo;s photo travelled up inside the
            request itself. Same road, same port 443, opposite loads.
          </p>
        </div>
      ),
    },
    {
      section: "2. The Translation",
      title: "The Keeper Reads It",
      story: {
        text: "The building [data center]. The sorter [switch]. Room [port] 443.\nThe keeper [server program] takes the crate, and reads it.\nKeeper: \"Welcome to room 443. What are you asking for?\"\nPip: \"It's me. Pip. From last night.\"\nKeeper: \"Welcome, Pip. What are you asking for?\"\nHe does not remember. Not last night. Not the photo. Not Pip.",
        illustration: <SceneStationMap />,
      },
      body: (
        <div className="space-y-3">
          <p>
            The server program does not remember Pip. HTTP is stateless: each
            request stands alone, and the answer depends only on what the
            request itself says. Last night&rsquo;s POST, this morning&rsquo;s
            GET, and the next GET are three separate exchanges.
          </p>
          <p>
            That is why the same page comes back for anyone who asks. Being
            remembered takes extra machinery, added on top — a later chapter.
          </p>
        </div>
      ),
    },
    {
      section: "2. The Translation",
      title: "200 OK",
      story: {
        text: "The keeper writes a letter [HTTP response]. At its head: 200 OK.\nWith the letter, the Board's page comes back, crate by crate.\nAt Phone Station, the crates are laid in number order, and built back [reassembly] into a page.",
        illustration: <SceneReassembling />,
      },
      body: (
        <div className="space-y-3">
          <p>
            The response&rsquo;s first line carries the status code: 200 OK, the
            request succeeded. The page itself follows as packets, reassembled
            at the phone in number order — the same reassembly as Chapter 2 and
            Chapter 10, now at Pip&rsquo;s end.
          </p>
          <p>
            The other kinds of letters — 404, 502, 504 — Pip already heard
            about from the keeper in Chapter 10. This morning, the letter says
            the best thing a letter can say.
          </p>
        </div>
      ),
    },
    // --------------------------- 3. Morning Again --------------------
    {
      section: "3. Morning Again",
      title: "With His Own Eyes",
      story: {
        text: "Pip opens his eyes. The page is on his screen.\nHis cheese is on the Board.\nDad leans over his shoulder.\nDad: \"It's there. It really is there.\"\nPip: \"I checked. With my own eyes.\"",
        illustration: <SceneBoardPosted />,
      },
      body: (
        <p>
          The check is done, in reality this time. The dream showed the
          mechanism; the screen shows the result. Sending was never knowing —
          the 200 OK, and the photo on the page, are the knowing.
        </p>
      ),
    },
    {
      section: "3. Morning Again",
      title: "Every Time, From the Start",
      story: {
        text: "Pip closes the Board, and opens it again.\nThe same page comes back. A new asking, a new letter.\nDad opens it on his own phone. The same page, for him too.\nPip: \"Every time, from the start.\"",
        illustration: <SceneOpeningBookmark />,
      },
      body: (
        <div className="space-y-3">
          <p>
            Every opening is a new GET and a new response. The server keeps the
            page; it does not keep the visitors. That is statelessness, seen
            from the screen.
          </p>
          <p>
            And the diagnosis from Chapter 10 now has its everyday form: did a
            response come back, and what did it say? This morning it came back,
            and it said 200.
          </p>
        </div>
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
            <li>HTTP is a request and a response. The phone asks first; nothing travels until it does.</li>
            <li>GET asks to see; POST sends something up. Last night was POST, this morning was GET.</li>
            <li>200 OK is the response that says the request succeeded, and the page follows it home.</li>
            <li>HTTP is stateless: the server does not remember the visitor. Every exchange starts from the beginning.</li>
            <li>Checking is the proof. Pip saw the mechanism in the dream and the result on the screen.</li>
          </ul>
          <p>
            Next chapter: the road itself, checked with tools — ping and
            traceroute.
          </p>
        </div>
      ),
      visual: <LanMap devices={houseDevices} conflictIds={new Set()} packet={null} />,
    },
  ];

  // Declared after `steps` so the URL's initial step can be clamped to
  // this chapter's real range (the MeetTheNetworkWalkthrough pattern).
  const [step, setStep] = useState(() =>
    initialStep !== undefined
      ? Math.max(0, Math.min(initialStep, steps.length - 1))
      : 0,
  );

  const total = steps.length;
  const current = steps[step];

  // Keep the playground (and through it, the URL) posted on step changes.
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
