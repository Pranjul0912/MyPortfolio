import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Mic,
  Plus,
  QrCode,
  RotateCcw,
  Search,
  Sparkles,
  Volume2,
} from 'lucide-react';
import type { ProjectSlug } from '../../data/projects';
import {
  INITIAL_FINDIT_ITEMS,
  PEERGEAR_DEMO_ITEMS,
  SAATHI_TRANSLATIONS,
  SHOPWISE_SCENARIOS,
  filterFindItItems,
  nextFindItStatus,
  type FindItDemoItem,
  type FindItItemType,
  type SaathiLang,
  type SaathiMode,
} from '../../lib/projectDemos';

function FindItInteractivePrototype() {
  const [items, setItems] = useState<FindItDemoItem[]>(INITIAL_FINDIT_ITEMS);
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<FindItItemType>('All');
  const [newTitle, setNewTitle] = useState('');
  const [newZone, setNewZone] = useState('Academic Block 34');
  const [newType, setNewType] = useState<'Lost' | 'Found'>('Found');

  const filtered = filterFindItItems(items, query, typeFilter);

  const handleAdvanceStatus = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: nextFindItStatus(item.status) } : item,
      ),
    );
  };

  const handleAddSampleReport = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = newTitle.trim();
    if (!cleaned) return;
    const nextNum = 205 + items.length;
    setItems((prev) => [
      {
        id: `FI-${nextNum}`,
        type: newType,
        title: cleaned,
        zone: newZone,
        status: newType === 'Found' ? 'Pending Match' : 'Active Search',
      },
      ...prev,
    ]);
    setNewTitle('');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"
            aria-hidden="true"
          />
          <label htmlFor="findit-demo-search" className="sr-only">
            Search interactive lost and found reports
          </label>
          <input
            id="findit-demo-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter sample reports by keyword or zone..."
            className="w-full min-h-[40px] rounded-lg border border-white/[0.1] bg-[#0B0B10] pl-9 pr-3 py-2 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-[#3B82F6] focus:outline-none"
          />
        </div>

        <div className="inline-flex items-center gap-1 rounded-lg border border-white/[0.08] bg-[#0B0B10] p-1 self-start">
          {(['All', 'Found', 'Lost'] as FindItItemType[]).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setTypeFilter(option)}
              aria-pressed={typeFilter === option}
              className={`min-h-[34px] rounded-md px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                typeFilter === option
                  ? 'bg-[#2563EB] text-white'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              {option === 'All' ? 'All Reports' : `${option} Items`}
            </button>
          ))}
        </div>
      </div>

      {/* Quick Report Form */}
      <form
        onSubmit={handleAddSampleReport}
        className="grid grid-cols-1 gap-2.5 rounded-xl border border-white/[0.08] bg-[#0B0B10] p-3.5 sm:grid-cols-12"
      >
        <div className="sm:col-span-5">
          <label htmlFor="findit-new-title" className="sr-only">
            Sample item name
          </label>
          <input
            id="findit-new-title"
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Log sample item (e.g. Blue Water Bottle)..."
            className="w-full min-h-[38px] rounded-lg border border-white/[0.08] bg-[#14141C] px-3 py-1.5 text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-[#3B82F6] focus:outline-none"
          />
        </div>
        <div className="sm:col-span-3">
          <label htmlFor="findit-new-zone" className="sr-only">
            Campus zone
          </label>
          <select
            id="findit-new-zone"
            value={newZone}
            onChange={(e) => setNewZone(e.target.value)}
            className="w-full min-h-[38px] rounded-lg border border-white/[0.08] bg-[#14141C] px-2.5 py-1.5 text-xs text-zinc-100 focus:border-[#3B82F6] focus:outline-none"
          >
            <option value="Academic Block 34">Academic Block 34</option>
            <option value="Central Library">Central Library</option>
            <option value="Uni Center Courtyard">Uni Center Courtyard</option>
            <option value="Engineering Lab">Engineering Lab</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="findit-new-type" className="sr-only">
            Report type
          </label>
          <select
            id="findit-new-type"
            value={newType}
            onChange={(e) => setNewType(e.target.value as 'Lost' | 'Found')}
            className="w-full min-h-[38px] rounded-lg border border-white/[0.08] bg-[#14141C] px-2.5 py-1.5 text-xs text-zinc-100 focus:border-[#3B82F6] focus:outline-none"
          >
            <option value="Found">Found</option>
            <option value="Lost">Lost</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <button
            type="submit"
            className="inline-flex w-full min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-medium text-white whitespace-nowrap hover:bg-[#3B82F6] transition-colors"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Add Entry</span>
          </button>
        </div>
      </form>

      {/* Interactive Report Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-white/[0.08] bg-[#0B0B10] p-6 text-center text-xs text-zinc-400">
          No sample items match &ldquo;{query}&rdquo;. Try clearing your search filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#14141C] p-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] text-zinc-400">
                  <span className="font-mono tabular-nums">
                    {item.id} · {item.type}
                  </span>
                  <span className="font-medium text-[#60A5FA]">{item.status}</span>
                </div>
                <p className="mt-1.5 text-sm font-medium text-zinc-100">{item.title}</p>
                <p className="mt-0.5 text-xs text-zinc-400">{item.zone}</p>
              </div>

              <div className="flex items-center justify-between border-t border-white/[0.06] pt-3">
                <span className="text-[11px] text-zinc-500">Coordinator step</span>
                <button
                  type="button"
                  disabled={item.status === 'Recovered'}
                  onClick={() => handleAdvanceStatus(item.id)}
                  className="inline-flex min-h-[32px] items-center gap-1.5 rounded-md border border-white/[0.1] bg-[#1C1C28] px-2.5 py-1 text-[11px] font-medium text-zinc-200 hover:bg-[#2563EB] hover:border-[#2563EB] hover:text-white disabled:opacity-50 transition-colors"
                >
                  <span>
                    {item.status === 'Recovered' ? 'Recovered' : 'Advance Workflow'}
                  </span>
                  {item.status !== 'Recovered' ? (
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  ) : null}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function PeerGearInteractivePrototype() {
  const [selectedId, setSelectedId] = useState(PEERGEAR_DEMO_ITEMS[0].id);
  const [stage, setStage] = useState<'browse' | 'requested' | 'picked_up' | 'returned'>('browse');
  const [otpInput, setOtpInput] = useState('');
  const [otpError, setOtpError] = useState('');

  const selectedGear =
    PEERGEAR_DEMO_ITEMS.find((item) => item.id === selectedId) ?? PEERGEAR_DEMO_ITEMS[0];
  const expectedDigits = selectedGear.otp.replace(/\s+/g, '');

  const handleSelectGear = (id: string) => {
    setSelectedId(id);
    setStage('browse');
    setOtpInput('');
    setOtpError('');
  };

  const handleConfirmOtp = (event: FormEvent) => {
    event.preventDefault();
    if (otpInput.replace(/\s+/g, '') !== expectedDigits) {
      setOtpError(`Enter the sample session OTP (${expectedDigits}) to verify pickup.`);
      return;
    }
    setOtpError('');
    setStage('picked_up');
  };

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <div className="lg:col-span-6 space-y-2.5">
        <p className="text-xs font-medium text-zinc-400">1. Choose Campus Equipment</p>
        {PEERGEAR_DEMO_ITEMS.map((item) => {
          const active = item.id === selectedGear.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectGear(item.id)}
              aria-pressed={active}
              className={`flex w-full items-center justify-between gap-3 rounded-xl border p-3.5 text-left transition-colors ${
                active
                  ? 'border-[#3B82F6] bg-[#161B2A]'
                  : 'border-white/[0.08] bg-[#14141C] hover:border-white/[0.18]'
              }`}
            >
              <div>
                <p className="text-sm font-medium text-zinc-100">{item.name}</p>
                <p className="text-xs text-zinc-400 mt-0.5">
                  {item.category} · {item.owner}
                </p>
              </div>
              <span className="font-mono text-[11px] text-[#60A5FA] whitespace-nowrap shrink-0">
                {item.windowLabel}
              </span>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-6 rounded-xl border border-white/[0.08] bg-[#14141C] p-5 flex flex-col justify-between space-y-4">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] pb-3">
            <div>
              <p className="text-xs text-zinc-400">2. Rental &amp; QR/OTP Verification Flow</p>
              <p className="text-sm font-semibold text-zinc-100 mt-0.5">{selectedGear.name}</p>
            </div>
            <span className="font-mono text-xs text-[#60A5FA]">
              {stage === 'browse'
                ? 'Available'
                : stage === 'requested'
                  ? 'Awaiting OTP'
                  : stage === 'picked_up'
                    ? 'Active Loan'
                    : 'Returned'}
            </span>
          </div>

          {stage === 'browse' ? (
            <div className="space-y-3 text-xs text-zinc-300">
              <p>
                Booking window: <span className="text-white font-medium">{selectedGear.windowLabel}</span>
              </p>
              <p className="text-zinc-400">
                Request this sample listing to generate a one-time handoff QR and OTP code.
              </p>
              <button
                type="button"
                onClick={() => setStage('requested')}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white hover:bg-[#3B82F6] transition-colors"
              >
                <span>Request Rental Window</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ) : null}

          {stage === 'requested' ? (
            <form onSubmit={handleConfirmOtp} className="space-y-3">
              <div className="flex items-center gap-3 rounded-lg border border-white/[0.08] bg-[#0B0B10] p-3">
                <QrCode className="h-10 w-10 text-[#60A5FA] shrink-0" aria-hidden="true" />
                <div className="text-xs">
                  <p className="text-zinc-300">Session Handoff OTP</p>
                  <p className="font-mono text-base font-semibold tracking-widest text-white tabular-nums">
                    {selectedGear.otp}
                  </p>
                </div>
              </div>
              <div>
                <label htmlFor="peergear-otp-input" className="block text-xs text-zinc-300">
                  Enter OTP ({expectedDigits}) to verify pickup
                </label>
                <div className="mt-1.5 flex gap-2">
                  <input
                    id="peergear-otp-input"
                    type="text"
                    value={otpInput}
                    onChange={(e) => setOtpInput(e.target.value)}
                    placeholder={expectedDigits}
                    className="flex-1 min-h-[38px] rounded-lg border border-white/[0.1] bg-[#0B0B10] px-3 py-1.5 font-mono text-xs text-white focus:border-[#3B82F6] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="min-h-[38px] rounded-lg bg-[#2563EB] px-3.5 py-1.5 text-xs font-medium text-white whitespace-nowrap hover:bg-[#3B82F6] transition-colors"
                  >
                    Verify Pickup
                  </button>
                </div>
                {otpError ? <p className="mt-1.5 text-xs text-rose-400">{otpError}</p> : null}
              </div>
            </form>
          ) : null}

          {stage === 'picked_up' ? (
            <div className="space-y-3 text-xs text-zinc-300">
              <div className="flex items-center gap-2 text-emerald-300">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Pickup timestamp verified via QR &amp; OTP.</span>
              </div>
              <p className="text-zinc-400">
                Once the student finishes their project, confirm return to make the item available again.
              </p>
              <button
                type="button"
                onClick={() => setStage('returned')}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white hover:bg-[#3B82F6] transition-colors"
              >
                <span>Confirm Gear Return</span>
              </button>
            </div>
          ) : null}

          {stage === 'returned' ? (
            <div className="space-y-3 text-xs text-zinc-300">
              <div className="flex items-center gap-2 text-emerald-300">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Rental cycle closed. Item returned and verified.</span>
              </div>
              <button
                type="button"
                onClick={() => handleSelectGear(selectedGear.id)}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#1C1C26] px-3.5 py-2 text-xs font-medium text-zinc-200 hover:text-white transition-colors"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Restart Handoff Demo</span>
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function SaathiInteractivePrototype() {
  const [lang, setLang] = useState<SaathiLang>('en');
  const [mode, setMode] = useState<SaathiMode>('DO');
  const [stepIndex, setStepIndex] = useState(0);
  const [largeText, setLargeText] = useState(false);
  const [readingAloud, setReadingAloud] = useState(false);

  const locale = SAATHI_TRANSLATIONS[lang];
  const activeMode = locale.modes[mode];
  const currentStep = activeMode.steps[stepIndex] ?? activeMode.steps[0];

  const handleModeChange = (nextMode: SaathiMode) => {
    setMode(nextMode);
    setStepIndex(0);
    setReadingAloud(false);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
      <div className="lg:col-span-5 space-y-4">
        <div>
          <p className="text-xs font-medium text-zinc-400">1. Choose Language</p>
          <div className="mt-2 inline-flex rounded-lg border border-white/[0.08] bg-[#0B0B10] p-1">
            {(['en', 'hi', 'pa'] as SaathiLang[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => {
                  setLang(code);
                  setReadingAloud(false);
                }}
                aria-pressed={lang === code}
                className={`min-h-[36px] rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                  lang === code
                    ? 'bg-[#2563EB] text-white'
                    : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {SAATHI_TRANSLATIONS[code].languageName}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-medium text-zinc-400">2. Select Assistance Mode</p>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {(['DO', 'TEACH', 'GET HELP'] as SaathiMode[]).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => handleModeChange(option)}
                aria-pressed={mode === option}
                className={`min-h-[42px] rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors ${
                  mode === option
                    ? 'border-[#3B82F6] bg-[#2563EB] text-white'
                    : 'border-white/[0.1] bg-[#14141C] text-zinc-200 hover:border-white/[0.2]'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-medium text-zinc-400">3. Accessibility Preview</p>
          <button
            type="button"
            onClick={() => setLargeText((prev) => !prev)}
            aria-pressed={largeText}
            className="mt-2 inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-white/[0.1] bg-[#14141C] px-3.5 py-2 text-xs font-medium text-zinc-200 hover:border-white/[0.24] transition-colors"
          >
            <span>Text Size: {largeText ? 'Extra Large' : 'Standard'}</span>
          </button>
        </div>
      </div>

      <div className="lg:col-span-7">
        <div className="mx-auto max-w-md rounded-[1.75rem] border-2 border-zinc-700/80 bg-[#0D0D13] p-3.5">
          <div className="flex items-center justify-between px-3 pb-2 text-[11px] font-mono text-zinc-400">
            <span>Saathi · {locale.languageName}</span>
            <span>{activeMode.promptLabel}</span>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#14141C] p-5 space-y-4">
            <div>
              <p className="text-xs text-[#60A5FA]">{locale.greeting}</p>
              <h3 className={`mt-1 font-semibold text-white ${largeText ? 'text-xl' : 'text-base'}`}>
                {activeMode.heading}
              </h3>
            </div>

            <div className="rounded-xl border border-white/[0.08] bg-[#0B0B10] p-4 space-y-2.5">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span className="font-mono tabular-nums">
                  Step {stepIndex + 1} of {activeMode.steps.length}
                </span>
                <button
                  type="button"
                  onClick={() => setReadingAloud((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-[#60A5FA] hover:text-white transition-colors"
                >
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{readingAloud ? locale.readAloudLabel : 'Read Aloud'}</span>
                </button>
              </div>

              <p className={`leading-relaxed text-zinc-100 ${largeText ? 'text-lg' : 'text-sm'}`}>
                {currentStep}
              </p>
            </div>

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={stepIndex === 0}
                onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
                className="min-h-[40px] rounded-lg border border-white/[0.1] bg-[#1A1A24] px-4 py-2 text-xs font-medium text-zinc-200 disabled:opacity-40"
              >
                Previous
              </button>

              {mode === 'GET HELP' ? (
                <button
                  type="button"
                  onClick={() => setReadingAloud(true)}
                  aria-label="Simulate voice prompt"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#2563EB] text-white hover:bg-[#3B82F6] transition-colors"
                >
                  <Mic className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : null}

              <button
                type="button"
                onClick={() =>
                  setStepIndex((prev) => (prev + 1) % activeMode.steps.length)
                }
                className="min-h-[40px] rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-medium text-white hover:bg-[#3B82F6] transition-colors"
              >
                {stepIndex === activeMode.steps.length - 1 ? 'Start Over' : 'Next Step'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ShopWiseInteractivePrototype() {
  const [scenarioId, setScenarioId] = useState(SHOPWISE_SCENARIOS[0].id);
  const scenario =
    SHOPWISE_SCENARIOS.find((item) => item.id === scenarioId) ?? SHOPWISE_SCENARIOS[0];
  const [priority, setPriority] = useState(scenario.priorityOptions[0]);

  const activePriority = scenario.priorityOptions.includes(priority)
    ? priority
    : scenario.priorityOptions[0];
  const comparison = scenario.recommendedByPriority[activePriority];

  const handleScenarioSwitch = (nextId: string) => {
    const nextScenario =
      SHOPWISE_SCENARIOS.find((item) => item.id === nextId) ?? SHOPWISE_SCENARIOS[0];
    setScenarioId(nextId);
    setPriority(nextScenario.priorityOptions[0]);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-white/[0.08] bg-[#0B0B10] p-1">
          {SHOPWISE_SCENARIOS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleScenarioSwitch(item.id)}
              aria-pressed={item.id === scenario.id}
              className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                item.id === scenario.id
                  ? 'bg-[#2563EB] text-white'
                  : 'text-zinc-400 hover:text-zinc-100'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-zinc-400 mr-1">Priority:</span>
          {scenario.priorityOptions.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setPriority(option)}
              aria-pressed={activePriority === option}
              className={`min-h-[34px] rounded-md border px-3 py-1 text-xs font-medium transition-colors ${
                activePriority === option
                  ? 'border-[#3B82F6] bg-[#161B2A] text-[#60A5FA]'
                  : 'border-white/[0.08] bg-[#14141C] text-zinc-300 hover:border-white/[0.18]'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-white/[0.08] bg-[#0B0B10] p-4 space-y-2">
        <p className="text-xs text-zinc-400">
          Sample User Prompt: <span className="text-zinc-200">&ldquo;{scenario.userQuery}&rdquo;</span>
        </p>
        <div className="flex items-start gap-2 text-xs text-zinc-300">
          <Sparkles className="h-4 w-4 text-[#60A5FA] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <span className="font-medium text-white">{comparison.pickName}:</span>{' '}
            {comparison.reason}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {[comparison.optionA, comparison.optionB].map((opt) => {
          const isTopPick = opt.name === comparison.pickName;
          return (
            <div
              key={opt.name}
              className={`rounded-xl border p-4 space-y-3 ${
                isTopPick
                  ? 'border-[#3B82F6] bg-[#141824]'
                  : 'border-white/[0.08] bg-[#14141C]'
              }`}
            >
              <div>
                <p className="text-sm font-semibold text-white">{opt.name}</p>
                <p className="text-xs text-[#60A5FA] mt-0.5">{opt.highlight}</p>
              </div>
              <dl className="space-y-1.5 border-t border-white/[0.07] pt-2.5 text-xs">
                {opt.traits.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-2">
                    <dt className="text-zinc-400">{k}</dt>
                    <dd className="text-zinc-200 text-right">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ProjectInteractiveDemo({ slug }: { slug: ProjectSlug }) {
  return (
    <section
      aria-labelledby="interactive-prototype-heading"
      className="mt-16 border-t border-white/[0.08] pt-14"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#60A5FA]">
            Hands-On Exploration
          </p>
          <h2
            id="interactive-prototype-heading"
            className="mt-2 text-2xl font-semibold tracking-tight text-white"
          >
            Interactive Product Prototype
          </h2>
        </div>
        <p className="text-xs text-zinc-400">
          Simulated client-side workflow with sample campus/demo data
        </p>
      </div>

      <div className="mt-6 rounded-2xl border border-white/[0.08] bg-[#111117] p-5 sm:p-7">
        {slug === 'findit' ? <FindItInteractivePrototype /> : null}
        {slug === 'peergear' ? <PeerGearInteractivePrototype /> : null}
        {slug === 'saathi' ? <SaathiInteractivePrototype /> : null}
        {slug === 'shopwise-ai-agent' ? <ShopWiseInteractivePrototype /> : null}
      </div>
    </section>
  );
}
