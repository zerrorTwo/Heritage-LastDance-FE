import { useMemo, useState } from "react";
import { CalendarDays, Sparkles, Clock, ArrowRight, X } from "lucide-react";
import { historicalEvents } from "./onThisDayData";

const monthNamesVI = [
  "Tháng 1",
  "Tháng 2",
  "Tháng 3",
  "Tháng 4",
  "Tháng 5",
  "Tháng 6",
  "Tháng 7",
  "Tháng 8",
  "Tháng 9",
  "Tháng 10",
  "Tháng 11",
  "Tháng 12",
];

function getDaysUntilNext(month, day, targetMonth, targetDay) {
  const now = new Date(2026, month - 1, day);
  const target = new Date(2026, targetMonth - 1, targetDay);
  if (target >= now) {
    return Math.round((target - now) / (1000 * 60 * 60 * 24));
  }
  const nextYear = new Date(2027, targetMonth - 1, targetDay);
  return Math.round((nextYear - now) / (1000 * 60 * 60 * 24));
}

const OnThisDayModal = () => {
  const [isOpen, setIsOpen] = useState(true);
  const today = new Date();
  const currentMonth = today.getMonth() + 1;
  const currentDay = today.getDate();

  const match = useMemo(() => {
    const exact = historicalEvents.find(
      (e) => e.month === currentMonth && e.day === currentDay,
    );
    if (exact) return { type: "exact", event: exact };

    let closest = null;
    let closestDays = Infinity;
    for (const event of historicalEvents) {
      const days = getDaysUntilNext(
        currentMonth,
        currentDay,
        event.month,
        event.day,
      );
      if (days < closestDays) {
        closestDays = days;
        closest = event;
      }
    }
    return { type: "upcoming", event: closest, daysUntil: closestDays };
  }, [currentMonth, currentDay]);

  if (!match?.event || !isOpen) return null;

  const { event } = match;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity duration-300"
        onClick={() => setIsOpen(false)}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
        <div
          className="relative w-full max-w-2xl bg-white dark:bg-slate-950 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-300"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Gold left border accent */}
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-gold via-amber-400 to-gold/40" />

          {/* Subtle background pattern */}
          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(ellipse_at_top_right,_hsl(43,74%,49%)_0%,_transparent_70%)]" />

          {/* Top decorative line */}
          <div className="absolute top-0 left-[5%] right-[5%] h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

          <div className="relative px-6 sm:px-8 py-8 sm:py-10">
            {/* Close button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 hover:bg-gold/10 dark:hover:bg-gold/5 rounded-full transition-colors duration-200 group"
            >
              <X
                size={24}
                className="text-text3/60 group-hover:text-gold transition-colors duration-200"
              />
            </button>

            {/* Header */}
            <div className="mb-6 sm:mb-8">
              <div className="flex items-center gap-2 sm:gap-3 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[0.65rem] sm:text-xs font-bold tracking-[0.15em] uppercase bg-gradient-to-r from-gold/20 to-amber-200/20 text-gold dark:text-amber-300 border border-gold/30 dark:border-gold/40">
                  <CalendarDays size={12} />
                  Hôm nay trong lịch sử
                </span>
                {match.type === "exact" && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[0.5rem] font-semibold uppercase tracking-wider bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                    <Sparkles size={10} />
                    Đang diễn ra
                  </span>
                )}
              </div>

              {/* Year orb */}
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-gold/30 to-amber-400/20 flex items-center justify-center border-2 border-gold/40 dark:border-gold/50 shadow-lg">
                <span className="text-2xl sm:text-3xl font-bold text-gold dark:text-amber-300 font-mono">
                  {event.year}
                </span>
              </div>
            </div>

            {/* Main content */}
            <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6 mb-6">
              {/* Date column */}
              <div className="flex-shrink-0 flex sm:flex-col items-center sm:items-start gap-3 sm:gap-1 sm:min-w-[110px]">
                <div className="text-[0.7rem] sm:text-xs font-bold uppercase tracking-[0.15em] text-gold dark:text-amber-300">
                  {monthNamesVI[event.month - 1]}
                </div>
                <div className="text-4xl sm:text-5xl font-bold text-foreground dark:text-white leading-none font-mono">
                  {String(event.day).padStart(2, "0")}
                </div>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h3 className="text-xl sm:text-2xl font-bold text-foreground dark:text-white leading-snug mb-3">
                  {event.title}
                </h3>
                <p className="text-sm sm:text-base text-text3/80 dark:text-text3/70 leading-relaxed">
                  {event.description}
                </p>
              </div>
            </div>

            {/* Footer with upcoming badge */}
            {match.type === "upcoming" && match.daysUntil > 0 && (
              <div className="pt-4 border-t border-border/40 flex items-center gap-2">
                <Clock size={14} className="text-text3/50" />
                <span className="text-[0.6rem] text-text3/50 uppercase tracking-wider font-medium">
                  Sự kiện sắp tới — còn {match.daysUntil} ngày
                </span>
                <ArrowRight size={12} className="text-text3/30" />
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default OnThisDayModal;
