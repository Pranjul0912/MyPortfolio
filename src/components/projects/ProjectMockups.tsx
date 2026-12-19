import type { ReactNode } from 'react';
import {
  Camera,
  CheckCircle2,
  Cpu,
  Filter,
  HelpCircle,
  BookOpen,
  Mic,
  Play,
  QrCode,
  Search,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Video,
  Volume2,
} from 'lucide-react';
import type { ProjectMockupScreen } from '../../data/projects';

export function DesktopFrame({
  urlLabel,
  children,
}: {
  urlLabel: string;
  children: ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/[0.1] bg-[#0D0D13]">
      <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] bg-[#14141C] px-4 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
        </div>
        <div className="min-w-0 flex-1 max-w-md rounded-md bg-[#0B0B10] border border-white/[0.06] px-3 py-1 text-center font-mono text-[11px] text-zinc-400 truncate">
          {urlLabel}
        </div>
        <span className="text-[11px] text-zinc-500 whitespace-nowrap shrink-0">
          Illustrative UI
        </span>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}

export function AndroidFrame({
  appTitle,
  children,
}: {
  appTitle: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-[340px] rounded-[2rem] border-2 border-zinc-700/80 bg-[#0D0D13] p-3">
      <div className="flex items-center justify-between px-4 pt-1 pb-2.5 text-[11px] font-mono text-zinc-400">
        <span>9:41</span>
        <div className="h-1.5 w-12 rounded-full bg-zinc-700" aria-hidden="true" />
        <span>Android</span>
      </div>
      <div className="overflow-hidden rounded-[1.4rem] border border-white/[0.08] bg-[#101017]">
        <div className="border-b border-white/[0.08] bg-[#15151F] px-4 py-2.5 flex items-center justify-between">
          <span className="text-xs font-semibold text-zinc-100">{appTitle}</span>
          <span className="text-[11px] text-zinc-400">Illustrative UI</span>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}

export function MockupScreenRenderer({
  screenKey,
}: {
  screenKey: ProjectMockupScreen['screenKey'];
}) {
  switch (screenKey) {
    case 'findit-discovery':
      return (
        <DesktopFrame urlLabel="findit.campus / discovery">
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex flex-1 items-center gap-2 rounded-lg border border-white/[0.08] bg-[#14141D] px-3 py-2 text-xs text-zinc-400">
                <Search className="h-3.5 w-3.5 text-zinc-500 shrink-0" aria-hidden="true" />
                <span>Search lost or found items by keyword, block, or date...</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-300">
                <Filter className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                <span>All Zones · Unclaimed</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                {
                  type: 'Found Item',
                  title: 'Scientific Calculator (fx-991)',
                  zone: 'Academic Block 34 · Desk 2',
                  status: 'Pending Match',
                },
                {
                  type: 'Lost Report',
                  title: 'Navy Canvas Backpack',
                  zone: 'Central Library · Floor 2',
                  status: 'Active Search',
                },
                {
                  type: 'Found Item',
                  title: 'Student ID & Keychain',
                  zone: 'Uni Center Courtyard',
                  status: 'Verified at Desk',
                },
                {
                  type: 'Lost Report',
                  title: 'Black Wireless Earbuds Case',
                  zone: 'Engineering Lab Corridor',
                  status: 'Escalated Check',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-lg border border-white/[0.08] bg-[#14141C] p-3.5 space-y-1.5"
                >
                  <div className="flex items-center justify-between text-[11px] text-zinc-400">
                    <span>{item.type}</span>
                    <span className="text-[#60A5FA]">{item.status}</span>
                  </div>
                  <p className="text-sm font-medium text-zinc-100">{item.title}</p>
                  <p className="text-xs text-zinc-400">{item.zone}</p>
                </div>
              ))}
            </div>
          </div>
        </DesktopFrame>
      );

    case 'findit-workflow':
      return (
        <DesktopFrame urlLabel="findit.campus / recovery-workflow">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="sm:col-span-7 rounded-lg border border-white/[0.08] bg-[#14141C] p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5">
                <p className="text-xs font-semibold text-zinc-200">Case Report Summary</p>
                <span className="text-[11px] font-mono text-zinc-400">Sample #FI-204</span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-zinc-400">
                  <span>Item Category</span>
                  <span className="text-zinc-200">Electronics / Accessories</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Reported Location</span>
                  <span className="text-zinc-200">Block 26 · Seminar Hall</span>
                </div>
                <div className="flex justify-between text-zinc-400">
                  <span>Assigned Role</span>
                  <span className="text-zinc-200">Campus Coordinator Desk</span>
                </div>
              </div>
            </div>

            <div className="sm:col-span-5 rounded-lg border border-white/[0.08] bg-[#14141C] p-4 space-y-3">
              <p className="text-xs font-semibold text-zinc-200">Recovery Checkpoints</p>
              <ul className="space-y-2.5 text-xs">
                <li className="flex items-center gap-2 text-zinc-200">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#60A5FA] shrink-0" aria-hidden="true" />
                  <span>Report logged with details</span>
                </li>
                <li className="flex items-center gap-2 text-zinc-200">
                  <Video className="h-3.5 w-3.5 text-[#60A5FA] shrink-0" aria-hidden="true" />
                  <span>CCTV escalation review queued</span>
                </li>
                <li className="flex items-center gap-2 text-zinc-400">
                  <ShieldCheck className="h-3.5 w-3.5 text-zinc-500 shrink-0" aria-hidden="true" />
                  <span>Desk handoff &amp; owner sign-off</span>
                </li>
              </ul>
            </div>
          </div>
        </DesktopFrame>
      );

    case 'peergear-catalog':
      return (
        <DesktopFrame urlLabel="peergear.campus / equipment">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="text-xs text-zinc-400">
                Browse Campus Gear · <span className="text-zinc-200">Verified Student Listings</span>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-zinc-300">
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                <span>Media &amp; Hardware</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                {
                  icon: Camera,
                  name: 'Mirrorless Camera & Tripod Kit',
                  owner: 'Campus Media Club Member',
                  availability: 'Available Thu – Sun',
                },
                {
                  icon: Cpu,
                  name: 'Arduino & Sensor Prototyping Kit',
                  owner: 'CSE 3rd Year Peer',
                  availability: 'Available This Week',
                },
                {
                  icon: Mic,
                  name: 'USB Studio Condenser Microphone',
                  owner: 'Podcast Society Peer',
                  availability: 'Booked · Returns Friday',
                },
                {
                  icon: BookOpen,
                  name: 'Pen Display Drawing Tablet',
                  owner: 'Design Studio Peer',
                  availability: 'Available Now',
                },
              ].map((gear) => {
                const Icon = gear.icon;
                return (
                  <div
                    key={gear.name}
                    className="rounded-lg border border-white/[0.08] bg-[#14141C] p-3.5 flex items-start gap-3"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1C1C28] text-[#60A5FA]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 space-y-1">
                      <p className="text-sm font-medium text-zinc-100 truncate">{gear.name}</p>
                      <p className="text-xs text-zinc-400">{gear.owner}</p>
                      <p className="text-[11px] text-[#60A5FA]">{gear.availability}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </DesktopFrame>
      );

    case 'peergear-handoff':
      return (
        <DesktopFrame urlLabel="peergear.campus / pickup-return">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
            <div className="sm:col-span-5 flex flex-col items-center justify-center rounded-lg border border-white/[0.08] bg-[#14141C] p-5 text-center space-y-2.5">
              <div className="flex h-20 w-20 items-center justify-center rounded-xl border border-white/[0.1] bg-[#0B0B10] text-zinc-200">
                <QrCode className="h-11 w-11 text-[#60A5FA]" aria-hidden="true" />
              </div>
              <p className="text-xs font-medium text-zinc-200">Session Pickup QR</p>
              <p className="text-[11px] text-zinc-400">Scan at campus meetup</p>
            </div>

            <div className="sm:col-span-7 rounded-lg border border-white/[0.08] bg-[#14141C] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold text-zinc-200">Pickup &amp; Return Verification</p>
                <span className="text-[11px] text-[#60A5FA]">Verified Student ID</span>
              </div>
              <div className="rounded-md border border-white/[0.08] bg-[#0D0D13] px-3 py-2.5 flex items-center justify-between">
                <span className="text-xs text-zinc-400">One-Time Handoff OTP</span>
                <span className="font-mono text-sm font-semibold tracking-widest text-zinc-100 tabular-nums">
                  482 910
                </span>
              </div>
              <div className="space-y-1.5 text-xs text-zinc-400">
                <p>1. Both students confirm gear condition before pickup.</p>
                <p>2. Return scan closes the rental record automatically.</p>
              </div>
            </div>
          </div>
        </DesktopFrame>
      );

    case 'saathi-home':
      return (
        <AndroidFrame appTitle="Saathi">
          <div className="space-y-3.5">
            <div className="flex items-center justify-between text-xs text-zinc-400">
              <span>Language:</span>
              <span className="font-medium text-zinc-100">English · हिंदी · ਪੰਜਾਬੀ</span>
            </div>

            <div className="space-y-2.5">
              {[
                {
                  icon: Play,
                  title: 'DO',
                  desc: 'Complete an everyday digital task step by step',
                },
                {
                  icon: BookOpen,
                  title: 'TEACH',
                  desc: 'Learn how apps and phone settings work calmly',
                },
                {
                  icon: HelpCircle,
                  title: 'GET HELP',
                  desc: 'Ask a simple question using voice or text',
                },
              ].map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-xl border border-white/[0.1] bg-[#171722] p-3.5 flex items-center gap-3.5"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#2563EB]/20 text-[#60A5FA]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{card.title}</p>
                      <p className="text-xs text-zinc-300 leading-snug">{card.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </AndroidFrame>
      );

    case 'saathi-voice':
      return (
        <AndroidFrame appTitle="Saathi · Guided Mode">
          <div className="space-y-3.5">
            <div className="rounded-xl border border-white/[0.08] bg-[#161620] p-3.5 space-y-2">
              <div className="flex items-center justify-between text-[11px] text-zinc-400">
                <span>Step 1 of 3</span>
                <span className="inline-flex items-center gap-1 text-[#60A5FA]">
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Read Aloud</span>
                </span>
              </div>
              <p className="text-sm font-medium text-zinc-100 leading-relaxed">
                &ldquo;Tap the Wi-Fi button in Quick Settings, then select your home network name.&rdquo;
              </p>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#14141C] p-3 text-xs text-zinc-300">
              Conversational prompt: <span className="text-zinc-100">&ldquo;How do I increase text size?&rdquo;</span>
            </div>

            <div className="flex flex-col items-center justify-center rounded-xl border border-white/[0.08] bg-[#161620] py-4 space-y-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#2563EB] text-white">
                <Mic className="h-5 w-5" aria-hidden="true" />
              </div>
              <span className="text-xs font-medium text-zinc-200">Tap &amp; Speak in Your Language</span>
            </div>
          </div>
        </AndroidFrame>
      );

    case 'shopwise-chat':
      return (
        <DesktopFrame urlLabel="shopwise.ai / assistant">
          <div className="space-y-4">
            <div className="space-y-2.5 text-xs">
              <div className="ml-auto max-w-md rounded-lg bg-[#2563EB]/20 border border-[#3B82F6]/30 px-3.5 py-2.5 text-zinc-100">
                Looking for a lightweight laptop sleeve with rain protection and an accessory pocket for college commuting.
              </div>
              <div className="max-w-lg rounded-lg border border-white/[0.08] bg-[#14141C] px-3.5 py-2.5 text-zinc-300 space-y-1.5">
                <div className="flex items-center gap-1.5 text-[#60A5FA] font-medium">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Clarified Criteria (Illustrative Demo)</span>
                </div>
                <p>
                  Prioritizing water-resistant exterior fabric, padded inner lining, and dedicated charger storage.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#14141C] px-3 py-2 text-xs text-zinc-400">
              <span className="flex-1 truncate">Ask follow-up questions or refine your shopping criteria...</span>
              <Send className="h-3.5 w-3.5 text-[#60A5FA] shrink-0" aria-hidden="true" />
            </div>
          </div>
        </DesktopFrame>
      );

    case 'shopwise-compare':
      return (
        <DesktopFrame urlLabel="shopwise.ai / compare">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs text-zinc-400">
              <span>Side-by-Side Comparison</span>
              <span>Illustrative Sample Attributes Only</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                {
                  name: 'Sample Option A — Weather-Sealed Sleeve',
                  focus: 'Best for daily outdoor commute',
                  attrs: [
                    ['Weather Protection', 'Water-resistant coated shell'],
                    ['Storage Layout', 'Front zippered charger pocket'],
                    ['Padding Profile', 'Slim microfleece lining'],
                  ],
                },
                {
                  name: 'Sample Option B — Structured Tech Folio',
                  focus: 'Best for carrying cables & notebook',
                  attrs: [
                    ['Weather Protection', 'Splash-resistant woven nylon'],
                    ['Storage Layout', 'Dual-compartment organizer'],
                    ['Padding Profile', 'Corner-reinforced EVA foam'],
                  ],
                },
              ].map((option) => (
                <div
                  key={option.name}
                  className="rounded-lg border border-white/[0.08] bg-[#14141C] p-4 space-y-3"
                >
                  <div>
                    <p className="text-sm font-medium text-zinc-100">{option.name}</p>
                    <p className="text-xs text-[#60A5FA] mt-0.5">{option.focus}</p>
                  </div>
                  <dl className="space-y-2 border-t border-white/[0.06] pt-2.5 text-xs">
                    {option.attrs.map(([label, val]) => (
                      <div key={label} className="flex justify-between gap-2">
                        <dt className="text-zinc-400">{label}</dt>
                        <dd className="text-zinc-200 text-right">{val}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </div>
        </DesktopFrame>
      );
  }
}
