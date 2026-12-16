import { useEffect, useRef, useState } from "react";

// Add only user-confirmed student names here before publishing the announcement.
const STUDENT_NAMES: readonly string[] = [
  "Krishil Raval",
  "Nehansh Joshi",
  "Sanvi Lakhe",
  "Dheer Joshi",
];
const DISMISS_KEY = "iira-student-achievements-dismissed";
const GENERIC_ACHIEVEMENT_COPY = "Celebrating student success";
const ANNOUNCEMENT_LABEL = "🎉 Made by our students:";

const DISPLAY_ITEMS = STUDENT_NAMES.length > 0
  ? STUDENT_NAMES
  : [GENERIC_ACHIEVEMENT_COPY];

export function isStudentAchievementsDismissed() {
  if (typeof window === "undefined") return false;
  try {
    return window.sessionStorage.getItem(DISMISS_KEY) === "true";
  } catch {
    return false;
  }
}

type StudentAchievementsBarProps = {
  onDismiss?: () => void;
  onOffsetChange?: (offset: number) => void;
};

export default function StudentAchievementsBar({
  onDismiss,
  onOffsetChange,
}: StudentAchievementsBarProps) {
  const [visible, setVisible] = useState(() => !isStudentAchievementsDismissed());
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!visible) {
      onOffsetChange?.(0);
      return;
    }

    const bar = barRef.current;
    if (!bar) return;

    const reportOffset = () => {
      onOffsetChange?.(Math.ceil(bar.getBoundingClientRect().height + 24));
    };

    reportOffset();
    if (typeof ResizeObserver === "undefined") return;

    const observer = new ResizeObserver(reportOffset);
    observer.observe(bar);
    return () => observer.disconnect();
  }, [visible, onOffsetChange]);

  if (!visible) return null;

  const dismiss = () => {
    try {
      window.sessionStorage.setItem(DISMISS_KEY, "true");
    } catch {
      // Dismissal still works for the current page if session storage is unavailable.
    }
    setVisible(false);
    onDismiss?.();
    onOffsetChange?.(0);
  };

  const renderItems = (duplicate: boolean) => (
    <span
      className={`student-achievers-copy${duplicate ? " is-duplicate" : ""}`}
      aria-hidden={duplicate}
    >
      {DISPLAY_ITEMS.map((name, index) => (
        <span className="student-achievers-item" key={`${name}-${index}`}>
          <span className="student-achievers-chip">{name}</span>
          <span className="student-achievers-divider" aria-hidden="true">✦</span>
        </span>
      ))}
    </span>
  );

  return (
    <>
      <svg
        aria-hidden="true"
        className="absolute h-0 w-0 overflow-hidden"
        focusable="false"
      >
        <defs>
          <filter id="student-achievers-refraction" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012"
              numOctaves="2"
              seed="8"
              result="glassNoise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="glassNoise"
              scale="4"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>
      <div
        className="student-achievers-bar"
        ref={barRef}
        role="region"
        aria-label="Student achievements"
      >
        <span className="student-achievers-glass-sheen" aria-hidden="true" />
        <span className="student-achievers-label">{ANNOUNCEMENT_LABEL}</span>
        <div
          className="student-achievers-scroll"
          aria-label={DISPLAY_ITEMS.join(", ")}
          aria-live="off"
        >
          <div className="student-achievers-track">
            {renderItems(false)}
            {renderItems(true)}
          </div>
        </div>
        <button
          className="student-achievers-close"
          type="button"
          aria-label="Dismiss student achiever announcement"
          onClick={dismiss}
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>
    </>
  );
}