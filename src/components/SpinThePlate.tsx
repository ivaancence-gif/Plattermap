import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Dices, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Recipe } from "@/data/recipes";

// "What should we cook?" — a playful random recipe picker for the landing page.

const MOODS: { id: string; label: string; matches: (r: Recipe) => boolean }[] = [
  { id: "any", label: "🎲 Anything", matches: () => true },
  { id: "quick", label: "⚡ Quick", matches: (r) => parseInt(r.cookTime, 10) <= 30 },
  { id: "dinner", label: "🍝 Dinner", matches: (r) => r.category === "Meals" },
  { id: "sweet", label: "🍰 Sweet", matches: (r) => r.category === "Desserts" },
];

const SPIN_STEPS = 14;

export const SpinThePlate = ({ recipes }: { recipes: Recipe[] }) => {
  const navigate = useNavigate();
  const [moodId, setMoodId] = useState("any");
  const [pick, setPick] = useState<Recipe | null>(null);
  const [spinning, setSpinning] = useState(false);
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const spin = () => {
    const mood = MOODS.find((m) => m.id === moodId) ?? MOODS[0];
    const pool = recipes.filter(mood.matches);
    if (pool.length === 0) return;
    // Never land on the recipe already showing (unless it is the only one).
    const choices = pool.length > 1 ? pool.filter((r) => r.id !== pick?.id) : pool;
    const winner = choices[Math.floor(Math.random() * choices.length)];

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPick(winner);
      return;
    }

    setSpinning(true);
    let step = 0;
    const tick = () => {
      step += 1;
      if (step >= SPIN_STEPS) {
        setPick(winner);
        setSpinning(false);
        return;
      }
      setPick(pool[Math.floor(Math.random() * pool.length)]);
      // Each flick is a little slower than the last, like a wheel stopping.
      timer.current = window.setTimeout(tick, 60 + step * 12);
    };
    tick();
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto text-center">
      <h2 className="text-3xl font-bold text-foreground mb-2">Can't decide? Spin the plate!</h2>
      <p className="text-muted-foreground mb-6">Pick a mood and let PlatterMap choose what to cook.</p>

      <div className="flex flex-wrap justify-center gap-2 mb-6">
        {MOODS.map((m) => (
          <Button
            key={m.id}
            variant={m.id === moodId ? "default" : "outline"}
            size="sm"
            aria-pressed={m.id === moodId}
            disabled={spinning}
            onClick={() => setMoodId(m.id)}
          >
            {m.label}
          </Button>
        ))}
      </div>

      <div
        className={`mx-auto mb-4 h-48 w-48 overflow-hidden rounded-full border-8 border-card bg-muted shadow-lg ${
          spinning ? "animate-spin" : ""
        }`}
      >
        {pick ? (
          <img src={pick.image} alt="" className="h-full w-full object-cover" />
        ) : (
          <span className="flex h-full items-center justify-center text-6xl" aria-hidden="true">
            🍽️
          </span>
        )}
      </div>

      <div className="min-h-[4.5rem]" aria-live="polite">
        {pick && !spinning && (
          <>
            <p className="text-xl font-semibold text-foreground">{pick.title}</p>
            <p className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              {pick.cookTime} · {pick.difficulty}
            </p>
          </>
        )}
      </div>

      <div className="mt-4 flex flex-wrap justify-center gap-3">
        <Button size="lg" onClick={spin} disabled={spinning} className="gap-2">
          <Dices className="h-5 w-5" />
          {spinning ? "Spinning..." : pick ? "Spin again" : "Spin"}
        </Button>
        {pick && !spinning && (
          <Button size="lg" variant="outline" onClick={() => navigate(`/recipe/${pick.id}`)}>
            Let's cook it
          </Button>
        )}
      </div>
    </section>
  );
};
