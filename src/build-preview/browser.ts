import { RELEASE } from "../config/release";
import { SITE } from "../config/site";
import { isLocale, localizePath, type Locale } from "../i18n/locales";
import type { Dictionary } from "../i18n/types";
import { loadPreview, type Preview } from "./preview";

const OPEN_HOST = "open.mythweld.com";

export function buildAppHref(
  preview: Preview | undefined,
  hostname: string,
  subdomainReady: boolean,
): string | undefined {
  if (
    !subdomainReady ||
    hostname === OPEN_HOST ||
    !preview ||
    !("code" in preview)
  ) {
    return undefined;
  }
  return `https://${OPEN_HOST}/build#${preview.code}`;
}

// Pass only the preview copy to the browser. The full site dictionaries
// contain content specific to other routes.
export function buildPreviewCopy(dictionary: Dictionary) {
  return {
    text: dictionary.buildPreview,
    languageSwitcher: dictionary.a11y.languageSwitcher,
    languageNames: dictionary.languageNames,
    classNames: dictionary.talentforge.classNames,
    disclaimer: dictionary.footer.disclaimer,
  };
}

export function preferredBuildLocale(languages: readonly string[]): Locale {
  for (const language of languages) {
    const base = language.toLowerCase().split("-")[0] ?? "";
    if (isLocale(base)) return base;
  }
  return "en";
}

function element<T extends HTMLElement>(id: string): T {
  const found = document.getElementById(id);
  if (!found) throw new Error(`Build preview is missing #${id}`);
  return found as T;
}

function format(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (token, key: string) =>
    String(values[key] ?? token),
  );
}

export function startBuildPreview(): void {
  const copies = JSON.parse(
    document.body.dataset["buildCopy"] ?? "{}",
  ) as Record<Locale, ReturnType<typeof buildPreviewCopy>>;
  const home = element<HTMLAnchorElement>("build-home");
  const languages = element("build-languages");
  const languageButtons = languages.querySelectorAll<HTMLButtonElement>(
    "[data-build-locale]",
  );
  const heading = element("build-heading");
  const context = element("build-context");
  const stats = element("build-stats");
  const version = element("build-version");
  const points = element("build-points");
  const budget = element<HTMLProgressElement>("build-budget");
  const status = element("build-status");
  const allocation = element("build-allocation");
  const talentsHeading = element("build-talents-heading");
  const empty = element("build-empty");
  const talents = element("build-talents");
  const actions = element("build-actions");
  const open = element<HTMLAnchorElement>("build-open");
  const copy = element<HTMLButtonElement>("build-copy");
  const copyStatus = element("build-copy-status");
  const manual = element<HTMLTextAreaElement>("build-manual-copy");
  const disclaimer = element("build-disclaimer");

  let locale: Locale =
    document.documentElement.lang === "ru"
      ? "ru"
      : preferredBuildLocale(navigator.languages);
  let result: Preview | undefined;
  let request: AbortController | undefined;
  let copyFeedback: "copied" | "manualCopy" | undefined;

  function render(): void {
    const words = copies[locale];
    const t = words.text;
    document.documentElement.lang = locale;
    document.title = t.title;
    home.href = `${SITE.url}${localizePath(locale, "/talentforge/")}`;
    languages.setAttribute("aria-label", words.languageSwitcher);
    for (const button of languageButtons) {
      const language = button.dataset["buildLocale"] ?? "";
      if (!isLocale(language)) continue;
      button.setAttribute("aria-label", words.languageNames[language]);
      button.setAttribute("aria-pressed", String(locale === language));
    }
    languages.hidden = false;
    heading.textContent = t.heading;
    talentsHeading.textContent = t.allocatedTalents;
    empty.textContent = t.empty;
    open.textContent = t.openInApp;
    copy.textContent = t.copyCode;
    copyStatus.textContent = copyFeedback ? t[copyFeedback] : "";
    manual.setAttribute("aria-label", t.copyCode);
    disclaimer.textContent = words.disclaimer;

    context.hidden = result?.kind !== "ready";
    stats.hidden = result?.kind !== "ready";
    allocation.hidden = result?.kind !== "ready";
    actions.hidden = !result || !("code" in result);
    const openHref = buildAppHref(
      result,
      location.hostname,
      RELEASE.talentforge.buildLinkSubdomainReady,
    );
    open.hidden = openHref === undefined;
    if (openHref === undefined) open.removeAttribute("href");
    else open.href = openHref;

    if (result?.kind === "ready") {
      const names: Readonly<Record<string, string>> = words.classNames;
      const className =
        names[result.classToken.toLowerCase()] ?? result.className;
      context.textContent = `${className} · ${t.game}`;
      version.textContent = format(t.version, { version: result.clientBuild });
      const spent = format(t.points, {
        spent: result.spent,
        budget: result.budget,
      });
      points.textContent = spent;
      budget.hidden = result.budget === 0;
      budget.max = result.budget || 1;
      budget.value = result.spent;
      budget.setAttribute("aria-label", spent);
      empty.hidden = result.talents.length > 0;
      talents.replaceChildren(
        ...result.talents.map((talent) => {
          const row = document.createElement("li");
          const name = document.createElement("span");
          const translated = locale === "ru" ? talent.ru : talent.en;
          const english = locale === "ru" && !translated && talent.en;
          name.textContent =
            translated ??
            talent.en ??
            format(t.unnamedTalent, { entryId: talent.id });
          if (english) {
            const label = document.createElement("small");
            label.lang = "en";
            label.textContent = t.englishFallback;
            name.lang = "en";
            name.append(label);
          }
          const rank = document.createElement("span");
          rank.dataset["rank"] = "";
          rank.textContent = `${talent.rank}/${talent.maxRank}`;
          rank.setAttribute("aria-hidden", "true");
          const rankLabel = document.createElement("span");
          rankLabel.className = "visually-hidden";
          rankLabel.textContent = format(t.rank, {
            rank: talent.rank,
            maxRank: talent.maxRank,
          });
          row.append(name, rank, rankLabel);
          return row;
        }),
      );
      status.textContent = "";
    } else {
      context.textContent = "";
      version.textContent = "";
      points.textContent = "";
      talents.replaceChildren();
      status.textContent = !result
        ? t.loading
        : result.kind === "unavailable"
          ? format(t.unavailable, { version: result.clientBuild })
          : t[result.kind];
    }
  }

  async function refresh(): Promise<void> {
    request?.abort();
    const current = new AbortController();
    request = current;
    result = undefined;
    copyFeedback = undefined;
    manual.hidden = true;
    manual.value = "";
    render();
    const loaded = await loadPreview(
      new URL(location.href),
      fetch,
      current.signal,
    );
    if (request !== current) return;
    result = loaded;
    render();
  }

  for (const button of languageButtons) {
    button.addEventListener("click", () => {
      const selected = button.dataset["buildLocale"] ?? "";
      if (!isLocale(selected)) return;
      locale = selected;
      render();
    });
  }

  copy.addEventListener("click", async () => {
    const current = result;
    if (!current || !("code" in current)) return;
    try {
      await navigator.clipboard.writeText(current.code);
      if (result !== current) return;
      copyFeedback = "copied";
      manual.hidden = true;
    } catch {
      if (result !== current) return;
      copyFeedback = "manualCopy";
      manual.value = current.code;
      manual.hidden = false;
      manual.focus();
      manual.select();
    }
    render();
  });

  window.addEventListener("hashchange", () => void refresh());
  void refresh();
}
