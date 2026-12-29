import {
  useEffect,
  useRef,
  useState,
  type CSSProperties
} from 'react';
import { Art } from './art';
import {
  formatSpoken,
  formatTime,
  kettlefold,
  recipeById,
  type Filter,
  type Recipe
} from './data';
import { Icon } from './icons';
import { readFavorites, writeFavorites } from './storage';

type Route =
  | { screen: 'home' }
  | { screen: 'recipe'; id: string }
  | { screen: 'brew'; id: string };

function parseRoute(): Route {
  const hash = window.location.hash.replace(/^#/, '') || '/';
  const parts = hash.split('/').filter(Boolean);
  if (parts[0] === 'recipe' && parts[1] && recipeById(parts[1])) {
    return { screen: 'recipe', id: parts[1] };
  }
  if (parts[0] === 'brew' && parts[1] && recipeById(parts[1])) {
    return { screen: 'brew', id: parts[1] };
  }
  return { screen: 'home' };
}

export default function App() {
  const [route, setRoute] = useState<Route>(parseRoute);
  const appRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onChange = () => setRoute(parseRoute());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  useEffect(() => {
    appRef.current?.scrollTo({ top: 0, left: 0 });
  }, [route]);

  const activeRecipe = route.screen === 'home' ? undefined : recipeById(route.id);

  useEffect(() => {
    if (route.screen === 'home') {
      document.title = 'Kettlefold — Slow coffee, measured.';
    } else if (activeRecipe && route.screen === 'recipe') {
      document.title = `${activeRecipe.name} — Kettlefold`;
    } else if (activeRecipe) {
      document.title = `Brewing ${activeRecipe.name} — Kettlefold`;
    }
  }, [activeRecipe, route.screen]);

  return (
    <div
      ref={appRef}
      className={route.screen === 'brew' ? 'app app--dark' : 'app'}
      data-testid="app"
    >
      {route.screen === 'home' && <HomeScreen />}
      {route.screen === 'recipe' && activeRecipe && (
        <RecipeScreen key={activeRecipe.id} recipe={activeRecipe} />
      )}
      {route.screen === 'brew' && activeRecipe && (
        <BrewScreen key={activeRecipe.id} recipe={activeRecipe} />
      )}
    </div>
  );
}

function StatusBar({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={dark ? 'status-bar status-bar--dark' : 'status-bar'}
      aria-hidden="true"
    >
      <span>9:41</span>
      <span className="status-bar__icons">
        <Icon name="signal" />
        <Icon name="wifi" />
        <Icon name="battery" className="icon--battery" />
      </span>
    </div>
  );
}

function HomeIndicator({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={dark ? 'home-indicator home-indicator--dark' : 'home-indicator'}
      aria-hidden="true"
    />
  );
}

function HomeScreen() {
  const [filter, setFilter] = useState<Filter>('All');
  const featured = recipeById(kettlefold.featuredId) ?? kettlefold.recipes[0];
  const visible =
    filter === 'All'
      ? kettlefold.recipes
      : kettlefold.recipes.filter((recipe) => recipe.roast === filter);

  return (
    <div className="screen" data-testid="screen-home">
      <StatusBar />
      <header className="home-head">
        <span className="brand">
          <Icon name="mark" className="brand__mark" />
          <span>{kettlefold.brand}</span>
        </span>
        <span className="home-edition">No. 04</span>
      </header>

      <main className="home-main">
        <p className="overline">Small-lot coffee</p>
        <h1 className="home-title">
          What are we <span>brewing</span>?
        </h1>
        <p className="home-lede">
          Four dialled-in recipes for a slow morning. Pick a bag, follow the
          pour.
        </p>

        <a
          className="hero"
          href={`#/recipe/${featured.id}`}
          data-testid="featured-card"
        >
          <span className="hero__content">
            <span className="hero__top">
              <span className="overline hero__kicker">Today&apos;s pour</span>
              <span className="hero__pill">{featured.roast} roast</span>
            </span>
            <span className="hero__name">{featured.name}</span>
            <span className="hero__meta">
              {featured.doseGrams} g → {featured.waterGrams} g ·{' '}
              {formatTime(featured.totalSeconds)}
            </span>
            <span className="hero__cta">
              Brew this
              <Icon name="arrowRight" />
            </span>
          </span>
          <Art name="cup" className="hero__art" />
        </a>

        <div className="filters" role="group" aria-label="Filter recipes by roast">
          {kettlefold.filters.map((option) => (
            <button
              key={option}
              type="button"
              className="chip"
              aria-pressed={filter === option}
              data-testid={`filter-${option.toLowerCase()}`}
              onClick={() => setFilter(option)}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="shelf-head">
          <h2 className="shelf-title">Your shelf</h2>
          <span
            className="shelf-count"
            role="status"
            aria-live="polite"
            data-testid="shelf-count"
          >
            {visible.length} {visible.length === 1 ? 'recipe' : 'recipes'}
          </span>
        </div>

        <div className="recipe-list">
          {visible.map((recipe) => (
            <a
              key={recipe.id}
              className="recipe-row"
              href={`#/recipe/${recipe.id}`}
              data-testid={`recipe-row-${recipe.id}`}
            >
              <span
                className="recipe-row__mono"
                aria-hidden="true"
                style={{ backgroundColor: recipe.color }}
              >
                {recipe.name.charAt(0)}
              </span>
              <span className="recipe-row__body">
                <span className="recipe-row__name">{recipe.name}</span>
                <span className="recipe-row__sub">
                  {recipe.originShort} · {recipe.roast} roast · {recipe.process}
                </span>
              </span>
              <span className="recipe-row__side">
                {formatTime(recipe.totalSeconds)}
                <Icon name="arrowRight" />
              </span>
            </a>
          ))}
        </div>

        <p className="home-note">Roasted in small batches. Brewed slowly.</p>
      </main>

      <HomeIndicator />
    </div>
  );
}

function RecipeScreen({ recipe }: { recipe: Recipe }) {
  const [favorite, setFavorite] = useState(() =>
    readFavorites().includes(recipe.id)
  );

  const toggleFavorite = () => {
    const next = !favorite;
    const current = readFavorites();
    const nextIds = next
      ? Array.from(new Set([...current, recipe.id]))
      : current.filter((id) => id !== recipe.id);
    writeFavorites(nextIds);
    setFavorite(next);
  };

  const heroStyle = { '--recipe-color': recipe.color } as CSSProperties;

  return (
    <div className="screen" data-testid="screen-recipe">
      <StatusBar />
      <header className="detail-head">
        <a
          className="icon-button"
          href="#/"
          aria-label="Back to home"
          data-testid="back-home"
        >
          <Icon name="arrowLeft" />
        </a>
        <span className="detail-head__label">Recipe</span>
        <button
          type="button"
          className={
            favorite ? 'icon-button icon-button--active' : 'icon-button'
          }
          aria-label={
            favorite ? 'Remove from favorites' : 'Add to favorites'
          }
          aria-pressed={favorite}
          data-testid="favorite-toggle"
          onClick={toggleFavorite}
        >
          <Icon name={favorite ? 'heartFilled' : 'heart'} />
        </button>
      </header>

      <main className="detail-main">
        <section className="detail-hero" style={heroStyle}>
          <Art name="topo" className="detail-hero__topo" />
          <div className="detail-hero__content">
            <p className="overline detail-hero__kicker">
              Single origin · {recipe.process}
            </p>
            <h1 className="detail-hero__name">{recipe.name}</h1>
            <p className="detail-hero__origin">
              {recipe.origin} · {recipe.altitude}
            </p>
          </div>
          <Art name="bag" className="detail-hero__art" />
        </section>

        <p className="detail-desc">{recipe.description}</p>

        <ul className="note-chips" aria-label="Tasting notes">
          {recipe.notes.map((note) => (
            <li key={note} className="note-chip">
              {note}
            </li>
          ))}
        </ul>

        <dl className="stats" aria-label="Brew ratios">
          <div className="stat">
            <dt className="stat__label">Dose</dt>
            <dd className="stat__value">{recipe.doseGrams} g</dd>
          </div>
          <div className="stat">
            <dt className="stat__label">Water</dt>
            <dd className="stat__value">{recipe.waterGrams} g</dd>
          </div>
          <div className="stat">
            <dt className="stat__label">Ratio</dt>
            <dd className="stat__value">{recipe.ratio}</dd>
          </div>
          <div className="stat">
            <dt className="stat__label">Temp</dt>
            <dd className="stat__value">{recipe.temperatureC} °C</dd>
          </div>
          <div className="stat">
            <dt className="stat__label">Grind</dt>
            <dd className="stat__value">{recipe.grind}</dd>
          </div>
          <div className="stat">
            <dt className="stat__label">Time</dt>
            <dd className="stat__value">
              {formatTime(recipe.totalSeconds)}
            </dd>
          </div>
        </dl>

        <div className="steps-head">
          <h2 className="steps-title">Brew steps</h2>
          <span className="steps-meta">
            {recipe.steps.length} steps · {formatTime(recipe.totalSeconds)}
          </span>
        </div>

        <ol className="detail-steps" aria-label="Brew steps">
          {recipe.steps.map((step, index) => (
            <li key={`${step.label}-${step.startSeconds}`} className="detail-step">
              <span className="detail-step__time">
                {formatTime(step.startSeconds)}
              </span>
              <span className="detail-step__num" aria-hidden="true">
                {index + 1}
              </span>
              <span className="detail-step__body">
                <span className="detail-step__label">{step.label}</span>
                <span className="detail-step__note">{step.note}</span>
              </span>
              <span className="detail-step__grams">{step.waterGrams} g</span>
            </li>
          ))}
        </ol>

        <div className="detail-cta-wrap">
          <a
            className="start-brew"
            href={`#/brew/${recipe.id}`}
            data-testid="start-brew"
          >
            <Icon name="play" />
            Start brew
          </a>
        </div>
      </main>

      <HomeIndicator />
    </div>
  );
}

function BrewScreen({ recipe }: { recipe: Recipe }) {
  const total = recipe.totalSeconds;
  const [remaining, setRemaining] = useState(total);
  const [running, setRunning] = useState(false);
  const deadlineRef = useRef<number | null>(null);

  useEffect(() => {
    if (!running) return undefined;
    const tick = () => {
      const deadline = deadlineRef.current;
      if (deadline === null) return;
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setRemaining(left);
      if (left === 0) {
        deadlineRef.current = null;
        setRunning(false);
      }
    };
    tick();
    const timer = window.setInterval(tick, 250);
    return () => window.clearInterval(timer);
  }, [running]);

  const complete = remaining === 0;
  const elapsed = total - remaining;

  let activeIndex = 0;
  for (let index = 0; index < recipe.steps.length; index += 1) {
    if (elapsed >= recipe.steps[index].startSeconds) activeIndex = index;
  }
  const currentStep = recipe.steps[activeIndex];
  const progress = Math.min(1, Math.max(0, elapsed / total));
  const ringRadius = 116;
  const circumference = 2 * Math.PI * ringRadius;

  const start = () => {
    if (remaining <= 0) return;
    deadlineRef.current = Date.now() + remaining * 1000;
    setRunning(true);
  };

  const pause = () => {
    const deadline = deadlineRef.current;
    if (deadline !== null) {
      const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setRemaining(left);
    }
    deadlineRef.current = null;
    setRunning(false);
  };

  const reset = () => {
    deadlineRef.current = null;
    setRunning(false);
    setRemaining(total);
  };

  const primaryHandler = complete ? reset : running ? pause : start;
  const primaryLabel = complete ? 'Brew again' : running ? 'Pause' : 'Start';
  const primaryAria = complete
    ? 'Brew again'
    : running
      ? 'Pause timer'
      : 'Start timer';

  let liveMessage: string;
  if (complete) {
    liveMessage = 'Brew complete. Time to serve.';
  } else if (running) {
    liveMessage = `Brewing. Step ${activeIndex + 1} of ${recipe.steps.length}: ${currentStep.label}.`;
  } else if (remaining !== total) {
    liveMessage = `Timer paused. ${formatSpoken(remaining)} remaining.`;
  } else {
    liveMessage = `Timer ready. ${formatSpoken(total)} total.`;
  }

  return (
    <div className="screen timer-screen" data-testid="screen-brew">
      <StatusBar dark />
      <header className="timer-head">
        <a
          className="icon-button"
          href={`#/recipe/${recipe.id}`}
          aria-label={`Back to ${recipe.name}`}
          data-testid="back-recipe"
        >
          <Icon name="arrowLeft" />
        </a>
        <span className="timer-head__label">Brewing</span>
        <span className="timer-head__pill">
          {recipe.doseGrams} g / {recipe.waterGrams} g
        </span>
      </header>

      <main className="timer-main">
        <p
          className="sr-only"
          role="status"
          aria-live="polite"
          data-testid="timer-status"
        >
          {liveMessage}
        </p>

        <div className="timer-copy">
          <p className="overline">
            {complete
              ? 'Brew complete'
              : `Step ${activeIndex + 1} of ${recipe.steps.length}`}
          </p>
          <h1 className="timer-title" data-testid="timer-step-title">
            {complete ? 'Ready to serve' : currentStep.label}
          </h1>
          <p className="timer-subtitle">
            {complete
              ? `${recipe.name} · ${recipe.waterGrams} g`
              : `${currentStep.note} · ${currentStep.waterGrams} g at ${formatTime(currentStep.startSeconds)}`}
          </p>
        </div>

        <div className="timer-ring-wrap">
          <div
            className="timer-ring"
            role="progressbar"
            aria-label="Brew progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress * 100)}
            data-testid="timer-ring"
          >
            <svg viewBox="0 0 252 252" aria-hidden="true" focusable="false">
              <circle
                cx="126"
                cy="126"
                r={ringRadius}
                fill="none"
                stroke="rgba(248, 237, 218, 0.14)"
                strokeWidth="10"
              />
              <circle
                cx="126"
                cy="126"
                r={ringRadius}
                fill="none"
                stroke="#dda35b"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={circumference * (1 - progress)}
              />
            </svg>
          </div>
          <div className="timer-time-wrap">
            <span
              className="timer-time"
              role="timer"
              aria-label={`${formatSpoken(remaining)} remaining`}
              data-testid="timer-time"
            >
              {formatTime(remaining)}
            </span>
            <span className="timer-of">of {formatTime(total)}</span>
          </div>
        </div>

        <ol className="timer-steps" aria-label="Brew steps">
          {recipe.steps.map((step, index) => {
            const state =
              complete || index < activeIndex
                ? 'done'
                : index === activeIndex
                  ? 'current'
                  : 'upcoming';
            return (
              <li
                key={`${step.label}-${step.startSeconds}`}
                className={`timer-step timer-step--${state}`}
                data-testid={`timer-step-${index}`}
                data-state={state}
                aria-current={state === 'current' ? 'step' : undefined}
              >
                <span className="timer-step__icon">
                  {state === 'done' ? (
                    <Icon name="check" />
                  ) : (
                    <span className="timer-step__dot" />
                  )}
                </span>
                <span className="timer-step__body">
                  <span className="timer-step__label">{step.label}</span>
                  <span className="timer-step__sub">
                    {formatTime(step.startSeconds)} · {step.note}
                  </span>
                </span>
                <span className="timer-step__grams">{step.waterGrams} g</span>
              </li>
            );
          })}
        </ol>

        <div className="timer-controls">
          <div className="control">
            <button
              type="button"
              className="control__button control__button--primary"
              aria-label={primaryAria}
              data-testid="timer-primary"
              onClick={primaryHandler}
            >
              <Icon
                name={complete ? 'replay' : running ? 'pause' : 'play'}
              />
            </button>
            <span className="control__label">{primaryLabel}</span>
          </div>
          <div className="control">
            {complete ? (
              <a
                className="control__button control__button--secondary"
                href="#/"
                aria-label="Done, back to home"
                data-testid="timer-home"
              >
                <Icon name="home" />
              </a>
            ) : (
              <button
                type="button"
                className="control__button control__button--secondary"
                aria-label="Reset timer"
                data-testid="timer-reset"
                onClick={reset}
              >
                <Icon name="reset" />
              </button>
            )}
            <span className="control__label">
              {complete ? 'Done' : 'Reset'}
            </span>
          </div>
        </div>
      </main>

      <HomeIndicator dark />
    </div>
  );
}
