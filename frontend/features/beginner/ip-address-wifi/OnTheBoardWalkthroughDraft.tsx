"use client";

import { useEffect, useState, type ReactNode } from "react";
import { SegmentedProgressBar } from "@/components/SegmentedProgressBar";
import { StoryText } from "@/components/StoryText";
import { LanMap } from "./LanMap";
import { DEFAULT_DEVICES, type Device } from "./network";
import {
  SceneBoardPosted,
  SceneCgnatCity,
  SceneCheckpointReply,
  SceneOceanCrossing,
  SceneReassembling,
  SceneStationMap,
  SceneSwitchDecision,
} from "./StorybookScenes";

/** DRAFT — Chapter 10 "On the Board" (arrival; chapter title
 * provisional), written 2026-12-27 to the v2 story design
 * (~/workspace/networking-course/ch10-story-proposal.md). The arrival
 * arc's final chapter: the building's own stretch, room 443, the
 * posting witnessed, and the reply letter's journey home. No new
 * mechanism is taught (decided 2026-12-27: load balancer belongs to
 * its own later chapter, HTTP to Did It Work?) — the chapter's work
 * is showing that the far side runs on the same mechanisms:
 * distribution by MAC address inside the building (Chapter 7's
 * mirror), reassembly at the destination (Chapter 2's mirror), and
 * the reply retracing the road through the NAT table (Chapter 5's
 * promise kept). The first photo's cause is revealed here by the
 * room 443 keeper: the server machine broke partway through the
 * sending, the set never completed, nothing was posted, and no
 * refusal was ever sent. Story text annotates technical counterparts
 * in [] (the series' standing rule); explanation text uses the
 * technical terms directly. Illustrations are the existing
 * StorybookScenes placeholders. */
export function OnTheBoardWalkthroughDraft({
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
      story: {
        text: "The line ends at the building's lights.\nPip: \"One stretch left.\"\nThe crates [packets] roll on — and Pip with them.",
        illustration: <SceneOceanCrossing />,
      },
      body: (
        <div className="space-y-3">
          <p>
            The outside road is done. What remains is the last piece: the
            building&rsquo;s own network segment, the server at 203.0.113.50, port
            443 — and the posting itself.
          </p>
          <p>
            This chapter teaches no new mechanism. Its work is to show that the far
            side runs on the same ones: distribution by MAC address inside the
            building, reassembly at the destination, and a reply that retraces the
            road home through the NAT table.
          </p>
          <ol className="list-decimal pl-5 space-y-0.5">
            <li>The Building&rsquo;s Own Stretch</li>
            <li>Room 443</li>
            <li>The Answer Comes Home</li>
          </ol>
        </div>
      ),
      visual: <LanMap devices={houseDevices} conflictIds={new Set()} packet={null} />,
    },
    {
      section: "Welcome",
      title: "The chapter at a glance",
      body: (
        <p>
          In short: inside the building, packets are distributed by MAC address,
          exactly as inside the house. At port 443, the server program receives them,
          reassembles the photo — all 4,649 packets — and posts it. Last time is
          explained here, by the one who was here: the server machine broke partway
          through the night, the set never completed, and nothing could be posted.
          The reply retraces the road, is rewritten at the gate by the NAT table, and
          arrives at the phone.
        </p>
      ),
      visual: <LanMap devices={houseDevices} conflictIds={new Set()} packet={null} />,
    },
    // ------------------- 1. The Building's Own Stretch ---------------
    {
      section: "1. The Building's Own Stretch",
      title: "Inside the Building",
      story: {
        text: "The line ends at a building [data center] bigger than any station Pip has seen.\nInside, the lines run in rows — and at the end of every row, a station [server].\nAt the entrance, the building's sorter [switch] is waiting.\nPip: \"All these stations... in one building?\"\nSorter: \"Stations from everywhere. Every board, every company keeps a station here.\"\nPip: \"And the Board?\"\nSorter: \"One of them. Down that row.\"",
        illustration: <SceneCgnatCity />,
      },
      body: (
        <p>
          The building is a data center: rows of servers, each belonging to a
          different service. The Board&rsquo;s server is one of them. An IP address
          does not name a building; it names one machine inside it. The last stretch
          — from the building&rsquo;s entrance to that machine — is a network segment
          of the building&rsquo;s own, run by the building.
        </p>
      ),
    },
    {
      section: "1. The Building's Own Stretch",
      title: "Sorted to the Board",
      story: {
        text: "The sorter sends the crates down the row, reading each name [MAC address].\nPip: \"You read the name. Not the number [IP address].\"\nSorter: \"Inside the building, names do the sorting [switching].\"\nPip: \"The same as my house.\"\nSorter: \"The same. Every inside is the same.\"",
        illustration: <SceneSwitchDecision />,
      },
      body: (
        <p>
          Inside that segment, distribution is by MAC address, learned and forwarded
          exactly as in Chapter 7 — the same mechanism as inside the house. Every
          inside is the same: a segment delivers by MAC address; IP addresses carry
          the packet between segments. The destination IP address, 203.0.113.50, is
          what brought the packets to this building; the MAC address is what brings
          them to the right machine inside it.
        </p>
      ),
    },
    // --------------------------- 2. Room 443 -------------------------
    {
      section: "2. Room 443",
      title: "The Keeper of Room 443",
      story: {
        text: "The Board's station has rooms [ports] along its wall, each with a number.\nAt room [port] 443, the keeper [server program] is waiting.\nKeeper: \"Welcome to room 443. I keep the Board.\"\nPip: \"I'm Pip. My crates are for the Board. A photo — a magnificent cheese.\"\nKeeper: \"Then let me have them. One by one, in order.\"",
        illustration: <SceneStationMap />,
      },
      body: (
        <p>
          Port 443 is where the Board&rsquo;s server program waits. A port is not a
          place in the building; it is a number on the machine, and the program that
          has claimed that number receives everything addressed to it. Chapter
          8&rsquo;s question — which program, on that machine? — is answered here:
          this one.
        </p>
      ),
    },
    {
      section: "2. Room 443",
      title: "Back Together",
      story: {
        text: "The keeper lays the crates in a long line, in number order, and builds the photo back [reassembly].\nKeeper: \"Four thousand, six hundred and forty-nine. All here.\"\nPip: \"All of them?\"\nKeeper: \"All. When even one is missing, the photo cannot be made. The set is set aside.\"",
        illustration: <SceneReassembling />,
      },
      body: (
        <p>
          Reassembly happens at the destination, as in Chapter 2: packets are laid
          in number order, and the photo exists again only when the set is
          complete. One missing packet, and there is no photo — the incomplete set
          is set aside.
        </p>
      ),
    },
    {
      section: "2. Room 443",
      title: "The Dark Station",
      story: {
        text: "Pip: \"Last time — what happened here?\"\nKeeper: \"Your crates were coming in. I had the first of them in my hands.\"\nKeeper: \"Then this station went dark [server down]. Its machine broke.\"\nPip: \"In the middle of my sending?\"\nKeeper: \"In the middle. The rest of your crates came to a dark station.\"\nKeeper: \"Your set never completed. It could not be made.\"",
        illustration: <SceneStationMap />,
      },
      body: (
        <p>
          And here, at last, is last time. The packets were arriving. Partway
          through, the server machine broke and stopped. The rest arrived at a
          machine that could not receive them; the set never completed, so nothing
          was posted. No refusal was ever sent — a broken machine sends nothing —
          which is why no refusal ever reached the house: replies partway, then
          none, until the phone gave up waiting.
        </p>
      ),
    },
    {
      section: "2. Room 443",
      title: "The Letter That Never Came",
      story: {
        text: "Pip: \"And the letter [HTTP response]? That night, no letter came home.\"\nKeeper: \"I write letters only when I'm awake.\"\nKeeper: \"When it's here, the letter says so. When it isn't, the letter says that instead.\"\nPip: \"Says how?\"\nKeeper: \"With a number at its head. 200, when it's here. 404, when it isn't.\"",
        illustration: <SceneCheckpointReply />,
      },
      body: (
        <p>
          The letter Pip asked about is the HTTP response, and its first line
          carries a status code. 200 OK means the request succeeded. 404 Not
          Found means the server is awake and answering, but the thing asked for
          is not there. The first digit is the kind: 2xx success, 3xx moved,
          4xx the asking was wrong, 5xx the far side failed.
        </p>
      ),
    },
    {
      section: "2. Room 443",
      title: "If You're Dark",
      story: {
        text: "Pip: \"And if you're dark?\"\nKeeper: \"If the building's front desk [gateway] can't reach me, it writes for me.\"\nPip: \"What does it write?\"\nKeeper: \"502, when what comes back from me makes no sense.\"\nKeeper: \"504, when nothing comes back at all.\"\nPip: \"So that night...?\"\nKeeper: \"That night, there was no desk. So no letter at all.\"",
        illustration: <SceneStationMap />,
      },
      body: (
        <p>
          When a gateway in front of the server cannot get a proper answer from
          it, the gateway answers instead: 502 Bad Gateway, or 504 Gateway
          Timeout when no answer comes at all. That night there was no gateway,
          and the server itself was down — so there was no response of any
          kind. No letter is the darkest answer there is.
        </p>
      ),
    },
    {
      section: "2. Room 443",
      title: "On the Board",
      story: {
        text: "The keeper carries the photo to the Board, and puts it up.\nPip: \"It's up. It's really up.\"\nKeeper: \"This time, you watched it happen.\"\nKeeper: \"It wasn't the road that failed, Pip. It was here.\"\nPip: \"Here.\"\nKeeper: \"That is why you check. Always — with your own eyes.\"",
        illustration: <SceneBoardPosted />,
      },
      body: (
        <p>
          The posting is done by the server program, on the server. Pip watched it
          happen — this time. The lesson stated here is the next chapter&rsquo;s
          subject: sending is not knowing. What proves a posting is not the sending,
          but checking.
        </p>
      ),
    },
    // ---------------------- 3. The Answer Comes Home -----------------
    {
      section: "3. The Answer Comes Home",
      title: "The Answer Comes Home",
      story: {
        text: "The keeper writes a letter [HTTP response] of his own, and sends it back down the row.\nKeeper: \"My letter rides back. The same road, the other way.\"\nPip travels home with it, the whole road back.\nAt the gate, the Gatekeeper opens his big book [NAT table], and reads the pairing [mapping] backwards.\nGatekeeper: \"Room 60001 — that's yours, Pip. Home it goes.\"\nAt Phone Station, it is delivered to his room — 51234.\nPip: \"It came back. All the way back.\"\nThe letter says one word: Posted.",
        illustration: <SceneCheckpointReply />,
      },
      body: (
        <div className="space-y-3">
          <p>
            The reply retraces the road: the building&rsquo;s segment, the outside
            road, the gate. At the gate, the NAT table is read backwards — the
            mapping written in Chapter 5 and watched in Chapter 9 — and the
            destination is rewritten from 198.51.100.23, port 60001, to the
            phone&rsquo;s 192.168.1.10, port 51234. Chapter 5&rsquo;s promise, kept
            in full view: this is how answers come home.
          </p>
          <p>
            The reply says one word: Posted. It is the server program&rsquo;s
            confirmation that the work is done — the first proof, all journey, that
            arrived from the far side itself.
          </p>
        </div>
      ),
    },
    // ----------------------------- Wrap-up ----------------------------
    {
      section: "Wrap-up",
      title: "Now it's your turn",
      body: (
        <div className="space-y-3">
          <p>What this chapter covered:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Inside the building, distribution is by MAC address — the same mechanism as inside the house. Every inside is the same.</li>
            <li>Port 443 is claimed by the Board&rsquo;s server program; everything addressed to that port on that machine goes to it.</li>
            <li>Reassembly happens at the destination, and only a complete set makes the photo.</li>
            <li>Last time is explained: the server machine broke partway through the sending. The set never completed, nothing was posted, and no refusal was ever sent.</li>
            <li>The reply retraced the road and was rewritten at the gate by the NAT table, back to the phone.</li>
          </ul>
          <p>Next chapter: Did It Work? — checking with his own eyes.</p>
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
