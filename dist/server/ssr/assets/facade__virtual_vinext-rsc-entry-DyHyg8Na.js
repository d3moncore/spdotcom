import { jsx, jsxs } from "react/jsx-runtime";
import React__default, { forwardRef, useState, useRef, useEffect, useCallback, createContext, useMemo, createElement } from "react";
import { t as toRscUrl, g as getPrefetchedUrls, s as storePrefetchResponse, u as usePathname, a as getLayoutSegmentContext } from "../index.js";
import "../__vite_rsc_assets_manifest.js";
import "react-dom";
import "react-dom/server.edge";
import "node:async_hooks";
const DANGEROUS_SCHEME_RE = /^[\s\u200B\uFEFF]*(javascript|data|vbscript)\s*:/i;
function isDangerousScheme(url) {
  return DANGEROUS_SCHEME_RE.test(url);
}
const LinkStatusContext = createContext({ pending: false });
function resolveHref(href) {
  if (typeof href === "string")
    return href;
  let url = href.pathname ?? "/";
  if (href.query) {
    const params = new URLSearchParams(href.query);
    url += `?${params.toString()}`;
  }
  return url;
}
function withBasePath(path) {
  {
    return path;
  }
}
function isHashOnlyChange(href) {
  if (href.startsWith("#"))
    return true;
  try {
    const current = new URL(window.location.href);
    const next = new URL(href, window.location.href);
    return current.pathname === next.pathname && current.search === next.search && next.hash !== "";
  } catch {
    return false;
  }
}
function resolveRelativeHref(href) {
  if (typeof window === "undefined")
    return href;
  if (href.startsWith("/") || href.startsWith("http://") || href.startsWith("https://") || href.startsWith("//")) {
    return href;
  }
  try {
    const resolved = new URL(href, window.location.href);
    return resolved.pathname + resolved.search + resolved.hash;
  } catch {
    return href;
  }
}
function scrollToHash(hash) {
  if (!hash || hash === "#") {
    window.scrollTo(0, 0);
    return;
  }
  const id = hash.slice(1);
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: "auto" });
  }
}
function prefetchUrl(href) {
  if (typeof window === "undefined")
    return;
  const fullHref = withBasePath(href);
  if (fullHref.startsWith("http://") || fullHref.startsWith("https://") || fullHref.startsWith("//"))
    return;
  const rscUrl = toRscUrl(fullHref);
  const prefetched = getPrefetchedUrls();
  if (prefetched.has(rscUrl))
    return;
  prefetched.add(rscUrl);
  const schedule = window.requestIdleCallback ?? ((fn) => setTimeout(fn, 100));
  schedule(() => {
    const win = window;
    if (typeof win.__VINEXT_RSC_NAVIGATE__ === "function") {
      fetch(rscUrl, {
        headers: { Accept: "text/x-component" },
        credentials: "include",
        priority: "low",
        // @ts-expect-error — purpose is a valid fetch option in some browsers
        purpose: "prefetch"
      }).then((response) => {
        if (response.ok) {
          storePrefetchResponse(rscUrl, response);
        } else {
          prefetched.delete(rscUrl);
        }
      }).catch(() => {
        prefetched.delete(rscUrl);
      });
    } else if (win.__NEXT_DATA__?.__vinext?.pageModuleUrl) {
      const link = document.createElement("link");
      link.rel = "prefetch";
      link.href = fullHref;
      link.as = "document";
      document.head.appendChild(link);
    }
  });
}
let sharedObserver = null;
const observerCallbacks = /* @__PURE__ */ new WeakMap();
function getSharedObserver() {
  if (typeof window === "undefined" || typeof IntersectionObserver === "undefined")
    return null;
  if (sharedObserver)
    return sharedObserver;
  sharedObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        const callback = observerCallbacks.get(entry.target);
        if (callback) {
          callback();
          sharedObserver?.unobserve(entry.target);
          observerCallbacks.delete(entry.target);
        }
      }
    }
  }, {
    // Start prefetching when the link is within 250px of the viewport.
    // This gives the browser a head start before the user scrolls to it.
    rootMargin: "250px"
  });
  return sharedObserver;
}
function getDefaultLocale() {
  if (typeof window !== "undefined") {
    return window.__VINEXT_DEFAULT_LOCALE__;
  }
  return globalThis.__VINEXT_DEFAULT_LOCALE__;
}
function applyLocaleToHref(href, locale) {
  if (locale === false) {
    return href;
  }
  if (locale === void 0) {
    return href;
  }
  const defaultLocale = getDefaultLocale();
  if (locale === defaultLocale) {
    return href;
  }
  if (href.startsWith(`/${locale}/`) || href === `/${locale}`) {
    return href;
  }
  return `/${locale}${href.startsWith("/") ? href : `/${href}`}`;
}
const Link = forwardRef(function Link2({ href, as, replace = false, prefetch: prefetchProp, scroll = true, children, onClick, onNavigate, ...rest }, forwardedRef) {
  const { locale, ...restWithoutLocale } = rest;
  const resolvedHref = as ?? resolveHref(href);
  if (typeof resolvedHref === "string" && isDangerousScheme(resolvedHref)) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(`<Link> blocked dangerous href: ${resolvedHref}`);
    }
    const { passHref: _p2, ...safeProps } = restWithoutLocale;
    return jsx("a", { ...safeProps, children });
  }
  const localizedHref = applyLocaleToHref(resolvedHref, locale);
  const fullHref = withBasePath(localizedHref);
  const [pending, setPending] = useState(false);
  const mountedRef = useRef(true);
  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);
  const internalRef = useRef(null);
  const shouldPrefetch = prefetchProp !== false;
  const setRefs = useCallback((node) => {
    internalRef.current = node;
    if (typeof forwardedRef === "function")
      forwardedRef(node);
    else if (forwardedRef)
      forwardedRef.current = node;
  }, [forwardedRef]);
  useEffect(() => {
    if (!shouldPrefetch || typeof window === "undefined")
      return;
    const node = internalRef.current;
    if (!node)
      return;
    if (localizedHref.startsWith("http://") || localizedHref.startsWith("https://") || localizedHref.startsWith("//"))
      return;
    const observer = getSharedObserver();
    if (!observer)
      return;
    observerCallbacks.set(node, () => prefetchUrl(localizedHref));
    observer.observe(node);
    return () => {
      observer.unobserve(node);
      observerCallbacks.delete(node);
    };
  }, [shouldPrefetch, localizedHref]);
  const handleClick = async (e) => {
    if (onClick)
      onClick(e);
    if (e.defaultPrevented)
      return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
      return;
    }
    if (e.currentTarget.target && e.currentTarget.target !== "_self") {
      return;
    }
    if (resolvedHref.startsWith("http://") || resolvedHref.startsWith("https://") || resolvedHref.startsWith("//")) {
      return;
    }
    e.preventDefault();
    if (onNavigate) {
      try {
        const navUrl = new URL(resolvedHref, window.location.origin);
        let prevented = false;
        const navEvent = {
          url: navUrl,
          preventDefault() {
            prevented = true;
          },
          get defaultPrevented() {
            return prevented;
          }
        };
        onNavigate(navEvent);
        if (navEvent.defaultPrevented) {
          return;
        }
      } catch {
      }
    }
    if (!replace) {
      const state = window.history.state ?? {};
      window.history.replaceState({ ...state, __vinext_scrollX: window.scrollX, __vinext_scrollY: window.scrollY }, "");
    }
    const absoluteHref = resolveRelativeHref(resolvedHref);
    const absoluteFullHref = withBasePath(absoluteHref);
    if (typeof window !== "undefined" && isHashOnlyChange(absoluteFullHref)) {
      const hash2 = absoluteFullHref.includes("#") ? absoluteFullHref.slice(absoluteFullHref.indexOf("#")) : "";
      if (replace) {
        window.history.replaceState(null, "", absoluteFullHref);
      } else {
        window.history.pushState(null, "", absoluteFullHref);
      }
      if (scroll) {
        scrollToHash(hash2);
      }
      return;
    }
    const hashIdx = absoluteFullHref.indexOf("#");
    const hash = hashIdx !== -1 ? absoluteFullHref.slice(hashIdx) : "";
    const win = window;
    if (typeof win.__VINEXT_RSC_NAVIGATE__ === "function") {
      if (replace) {
        window.history.replaceState(null, "", absoluteFullHref);
      } else {
        window.history.pushState(null, "", absoluteFullHref);
      }
      setPending(true);
      try {
        await win.__VINEXT_RSC_NAVIGATE__(absoluteFullHref);
      } finally {
        if (mountedRef.current)
          setPending(false);
      }
    } else {
      try {
        const routerModule = await import("./router-Byo2jdDs.js");
        const Router = routerModule.default;
        if (replace) {
          await Router.replace(absoluteHref, void 0, { scroll });
        } else {
          await Router.push(absoluteHref, void 0, { scroll });
        }
      } catch {
        if (replace) {
          window.history.replaceState({}, "", absoluteFullHref);
        } else {
          window.history.pushState({}, "", absoluteFullHref);
        }
        window.dispatchEvent(new PopStateEvent("popstate"));
      }
    }
    if (scroll) {
      if (hash) {
        scrollToHash(hash);
      } else {
        window.scrollTo(0, 0);
      }
    }
  };
  const { passHref: _p, ...anchorProps } = restWithoutLocale;
  const linkStatusValue = React__default.useMemo(() => ({ pending }), [pending]);
  return jsx(LinkStatusContext.Provider, { value: linkStatusValue, children: jsx("a", { ref: setRefs, href: fullHref, onClick: handleClick, ...anchorProps, children }) });
});
const profile = {
  name: "Sabarish Padmakumar",
  email: "sabarishpadmakumar19@gmail.com",
  github: "https://github.com/d3moncore",
  linkedin: "https://www.linkedin.com/in/sabarish-padmakumar/"
};
const projects = [
  {
    title: "insure.ai",
    summary: "A comprehensive training platform for insurance agents to practice pitching to clients.",
    details: "Built as an end-to-end training workflow that combines structured practice flows with modern full-stack architecture.",
    status: "live",
    stack: ["Next.js", "FastAPI", "PostgreSQL", "Python"],
    highlights: ["Training-focused UX", "Full-stack delivery", "Production deployment"],
    links: [
      { label: "Live", href: "https://refreshmint.vercel.app" },
      { label: "Code", href: "https://github.com/d3moncore/rm" }
    ]
  },
  {
    title: "Blend",
    summary: "A people-matching app that prioritizes personality over superficial attributes for meaningful connections.",
    details: "Designed as a matching system with strong emphasis on compatibility quality and intent-driven interactions.",
    status: "in-progress",
    stack: ["React Native", "Golang", "MongoDB", "Pinecone", "Python"],
    highlights: ["Personality-first matching", "Mobile-first product", "Search and recommendation stack"],
    links: [{ label: "Code", href: "https://github.com/blendify-app/mothership" }]
  },
  {
    title: "NBA Game Outcome Prediction",
    summary: "A prediction project that accurately predicted the winner of the 2023 NBA Season.",
    details: "Built as an ML workflow focused on clear data preparation, model iteration, and interpretable result tracking.",
    status: "live",
    stack: ["Python", "Pandas", "NumPy", "Scikit-Learn", "Matplotlib"],
    highlights: ["Data-driven modeling", "Season-level forecasting", "Reproducible analysis flow"],
    links: [{ label: "Code", href: "https://github.com/d3moncore/nba-prediction-2023" }]
  },
  {
    title: "Reddit Clone using Shapes API",
    summary: "A salty Reddit bot powered by the Shapes API. Talks trash, never backs down, and probably needs therapy.",
    details: "A playful API-driven experiment focused on conversational behavior, response generation, and personality tuning.",
    status: "live",
    stack: ["React", "Vite", "TypeScript", "Express"],
    highlights: ["Character-driven responses", "API orchestration", "Fast iteration loop"],
    links: [{ label: "Code", href: "https://github.com/d3moncore/shapes-redditor" }]
  }
];
const notes = [
  {
    slug: "building-in-public-without-overthinking",
    title: "Building in public without overthinking",
    date: "March 2026",
    readTime: "4 min read",
    excerpt: "Short entry on shipping small iterations, not waiting for the perfect idea, and staying honest in the process.",
    content: [
      "Most side projects die quietly because we load too much pressure into version one. I have been forcing myself to ship smaller, even when the output is rough.",
      "The practical shift is simple: reduce the scope until it can be finished this week, then publish what exists. Not a promise. Not a roadmap. Just a working increment.",
      "Building in public works best when it is factual. Show what changed, what broke, and what you are trying next. People trust process more than polish.",
      "For me, this approach keeps momentum alive. I do not need every project to become a company. I need every project to teach me something concrete."
    ]
  },
  {
    slug: "tiny-patterns-clean-react-state",
    title: "Tiny patterns that clean up React state",
    date: "February 2026",
    readTime: "5 min read",
    excerpt: "A notebook-style post: practical patterns I keep reaching for while building product UIs.",
    content: [
      "Complex state usually starts as a clean object and then slowly turns noisy as edge cases grow. The biggest improvement for me has been naming state transitions clearly.",
      "I keep update helpers small and intentional. If an update path starts to feel magical, I split it into an explicit function and make the call sites boring again.",
      "Another useful habit: keep view-only transforms out of state whenever possible. Derived data should stay derived so the source remains trustworthy.",
      "None of this is fancy. It just keeps components readable three weeks later when context is gone."
    ]
  }
];
function PortfolioShell() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") {
      return "light";
    }
    const preset = document.documentElement.dataset.theme;
    if (preset === "light" || preset === "dark") {
      return preset;
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });
  const [sent, setSent] = useState(false);
  const [expandedProject, setExpandedProject] = useState(null);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  const year = useMemo(() => (/* @__PURE__ */ new Date()).getFullYear(), []);
  const updatedMonthYear = useMemo(
    () => new Intl.DateTimeFormat("en-US", {
      month: "long",
      year: "numeric"
    }).format(/* @__PURE__ */ new Date()),
    []
  );
  const toggleTheme = () => setTheme((prev) => prev === "light" ? "dark" : "light");
  const toggleProject = (title) => {
    setExpandedProject((current) => current === title ? null : title);
  };
  const submitContact = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}
Email: ${email}

${message}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    form.reset();
  };
  return /* @__PURE__ */ jsxs("div", { className: "page-shell", children: [
    /* @__PURE__ */ jsxs("header", { className: "site-header", children: [
      /* @__PURE__ */ jsx(Link, { className: "wordmark", href: "/", children: profile.name }),
      /* @__PURE__ */ jsx("div", { className: "header-right", children: /* @__PURE__ */ jsxs("nav", { className: "site-nav", "aria-label": "Primary", children: [
        /* @__PURE__ */ jsx("a", { href: "#projects", children: "Projects" }),
        /* @__PURE__ */ jsx(Link, { href: "/writing", children: "Writing" }),
        /* @__PURE__ */ jsx("a", { href: "#contact", children: "Contact" })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxs("main", { children: [
      /* @__PURE__ */ jsxs("section", { className: "hero", children: [
        /* @__PURE__ */ jsx("p", { className: "eyebrow", children: "Software Engineer" }),
        /* @__PURE__ */ jsx("h1", { children: "Creative work, shipped honestly." }),
        /* @__PURE__ */ jsx("p", { className: "hero-copy", children: "I build software, share what I learn, and keep the work grounded in reliability. This space is where my projects and notes live." }),
        /* @__PURE__ */ jsxs("div", { className: "hero-links", children: [
          /* @__PURE__ */ jsx("a", { href: "#projects", children: "View projects" }),
          /* @__PURE__ */ jsx("a", { href: profile.github, target: "_blank", rel: "noopener noreferrer", children: "GitHub" }),
          /* @__PURE__ */ jsx("a", { href: profile.linkedin, target: "_blank", rel: "noopener noreferrer", children: "LinkedIn" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("section", { id: "projects", className: "content-section", children: [
        /* @__PURE__ */ jsxs("div", { className: "section-head", children: [
          /* @__PURE__ */ jsx("h2", { children: "Projects" }),
          /* @__PURE__ */ jsx("p", { children: "Simple cards, real work, including active builds." })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "grid cards", children: projects.map((project) => {
          const isExpanded = expandedProject === project.title;
          const stackItems = isExpanded ? project.stack : project.stack.slice(0, 3);
          const hiddenStackCount = project.stack.length - stackItems.length;
          const detailId = `project-${project.title.toLowerCase().replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-")}`;
          return /* @__PURE__ */ jsxs("article", { className: `card ${isExpanded ? "open" : ""}`, children: [
            /* @__PURE__ */ jsxs(
              "button",
              {
                type: "button",
                className: "card-trigger",
                onClick: () => toggleProject(project.title),
                "aria-expanded": isExpanded,
                "aria-controls": detailId,
                children: [
                  /* @__PURE__ */ jsxs("div", { className: "card-top", children: [
                    /* @__PURE__ */ jsx("p", { className: `status ${project.status}`, children: project.status === "live" ? "Live" : "In progress" }),
                    /* @__PURE__ */ jsx("span", { className: "card-chevron", "aria-hidden": "true", children: isExpanded ? "−" : "+" })
                  ] }),
                  /* @__PURE__ */ jsx("h3", { children: project.title }),
                  /* @__PURE__ */ jsx("p", { className: "card-summary", children: project.summary }),
                  /* @__PURE__ */ jsxs("ul", { className: "stack-list", children: [
                    stackItems.map((item) => /* @__PURE__ */ jsx("li", { children: item }, item)),
                    !isExpanded && hiddenStackCount > 0 ? /* @__PURE__ */ jsxs("li", { className: "stack-more", children: [
                      "+",
                      hiddenStackCount
                    ] }) : null
                  ] })
                ]
              }
            ),
            isExpanded ? /* @__PURE__ */ jsxs("div", { id: detailId, className: "card-detail", children: [
              /* @__PURE__ */ jsx("p", { children: project.details }),
              /* @__PURE__ */ jsx("ul", { className: "detail-list", children: project.highlights.map((point) => /* @__PURE__ */ jsx("li", { children: point }, point)) }),
              /* @__PURE__ */ jsx("p", { className: "card-meta-links", children: project.links.map((link, index) => /* @__PURE__ */ jsxs("span", { children: [
                /* @__PURE__ */ jsx("a", { href: link.href, target: "_blank", rel: "noopener noreferrer", children: link.label === "Live" ? "Demo" : link.label === "Code" ? "Source" : link.label }),
                index < project.links.length - 1 ? " / " : ""
              ] }, link.label)) })
            ] }) : null
          ] }, project.title);
        }) })
      ] }),
      /* @__PURE__ */ jsxs("section", { id: "notes", className: "content-section", children: [
        /* @__PURE__ */ jsxs("div", { className: "section-head", children: [
          /* @__PURE__ */ jsx("h2", { children: "Writing" }),
          /* @__PURE__ */ jsx("p", { children: "Personal notebook-style entries. No schedule, only useful thoughts." })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "grid notes", children: notes.map((note) => /* @__PURE__ */ jsx("article", { className: "note-card", children: /* @__PURE__ */ jsxs(Link, { className: "note-link", href: `/writing/${note.slug}`, children: [
          /* @__PURE__ */ jsx("p", { className: "note-date", children: note.date }),
          /* @__PURE__ */ jsx("h3", { children: note.title }),
          /* @__PURE__ */ jsx("p", { children: note.excerpt }),
          /* @__PURE__ */ jsx("p", { className: "note-open", children: "Read entry" })
        ] }) }, note.title)) }),
        /* @__PURE__ */ jsx("p", { className: "notes-all-link-wrap", children: /* @__PURE__ */ jsx(Link, { className: "notes-all-link", href: "/writing", children: "View all writing →" }) })
      ] }),
      /* @__PURE__ */ jsx("section", { id: "contact", className: "content-section contact", children: /* @__PURE__ */ jsxs("div", { className: "contact-v5", children: [
        /* @__PURE__ */ jsx("p", { className: "contact-kicker", children: "Contact" }),
        /* @__PURE__ */ jsx("h2", { children: "Say hello." }),
        /* @__PURE__ */ jsx("p", { className: "contact-intro", children: "If there's a role, a collaboration, or an idea worth discussing, send me a note." }),
        /* @__PURE__ */ jsxs("form", { className: "contact-form-v5", onSubmit: submitContact, children: [
          /* @__PURE__ */ jsxs("div", { className: "contact-grid-v5", children: [
            /* @__PURE__ */ jsxs("label", { className: "field-v5", htmlFor: "contact-name", children: [
              /* @__PURE__ */ jsx("span", { children: "Name" }),
              /* @__PURE__ */ jsx("input", { id: "contact-name", name: "name", type: "text", required: true })
            ] }),
            /* @__PURE__ */ jsxs("label", { className: "field-v5", htmlFor: "contact-email", children: [
              /* @__PURE__ */ jsx("span", { children: "Email" }),
              /* @__PURE__ */ jsx("input", { id: "contact-email", name: "email", type: "email", required: true })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("label", { className: "field-v5 field-v5-message", htmlFor: "contact-message", children: [
            /* @__PURE__ */ jsx("span", { children: "Message" }),
            /* @__PURE__ */ jsx("textarea", { id: "contact-message", name: "message", rows: 6, required: true })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "contact-actions-v5", children: [
            /* @__PURE__ */ jsxs("button", { className: "contact-send", type: "submit", children: [
              /* @__PURE__ */ jsx("span", { children: "Send" }),
              /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: /* @__PURE__ */ jsx("svg", { viewBox: "0 0 24 24", role: "img", focusable: "false", children: /* @__PURE__ */ jsx("path", { d: "M3 11.5 20.5 4l-6.1 16-2.8-6-6.6-2.5Z" }) }) })
            ] }),
            /* @__PURE__ */ jsx("a", { href: `mailto:${profile.email}`, children: "Or email directly" })
          ] }),
          sent ? /* @__PURE__ */ jsx("p", { className: "sent-note", children: "Mail app opened with your message draft." }) : null
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsx(
      "button",
      {
        className: "theme-fab",
        type: "button",
        onClick: toggleTheme,
        "aria-label": "Toggle color theme",
        children: theme === "light" ? "Dark" : "Light"
      }
    ),
    /* @__PURE__ */ jsxs("footer", { className: "site-footer", children: [
      /* @__PURE__ */ jsxs("p", { className: "updated-note", children: [
        "Updated ",
        updatedMonthYear
      ] }),
      /* @__PURE__ */ jsxs("p", { children: [
        profile.name,
        " · ",
        year
      ] })
    ] })
  ] });
}
class ErrorBoundary extends React__default.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    if (error && typeof error === "object" && "digest" in error) {
      const digest = String(error.digest);
      if (digest === "NEXT_NOT_FOUND" || // legacy compat
      digest.startsWith("NEXT_HTTP_ERROR_FALLBACK;") || digest.startsWith("NEXT_REDIRECT;")) {
        throw error;
      }
    }
    return { error };
  }
  reset = () => {
    this.setState({ error: null });
  };
  render() {
    if (this.state.error) {
      const FallbackComponent = this.props.fallback;
      return jsx(FallbackComponent, { error: this.state.error, reset: this.reset });
    }
    return this.props.children;
  }
}
class NotFoundBoundaryInner extends React__default.Component {
  constructor(props) {
    super(props);
    this.state = { notFound: false, previousPathname: props.pathname };
  }
  static getDerivedStateFromProps(props, state) {
    if (props.pathname !== state.previousPathname && state.notFound) {
      return { notFound: false, previousPathname: props.pathname };
    }
    return { notFound: state.notFound, previousPathname: props.pathname };
  }
  static getDerivedStateFromError(error) {
    if (error && typeof error === "object" && "digest" in error) {
      const digest = String(error.digest);
      if (digest === "NEXT_NOT_FOUND" || digest.startsWith("NEXT_HTTP_ERROR_FALLBACK;404")) {
        return { notFound: true };
      }
    }
    throw error;
  }
  render() {
    if (this.state.notFound) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}
function NotFoundBoundary({ fallback, children }) {
  const pathname = usePathname();
  return jsx(NotFoundBoundaryInner, { pathname, fallback, children });
}
function LayoutSegmentProvider({ depth, children }) {
  const ctx = getLayoutSegmentContext();
  if (!ctx) {
    return children;
  }
  return createElement(ctx.Provider, { value: depth }, children);
}
const export_a1bf8846930a = {
  PortfolioShell
};
const export_f29e6e234fea = {
  ErrorBoundary,
  NotFoundBoundary
};
const export_0deffcb8ffd7 = {
  LayoutSegmentProvider
};
const export_c2747888630f = {
  default: Link
};
export {
  export_0deffcb8ffd7,
  export_a1bf8846930a,
  export_c2747888630f,
  export_f29e6e234fea
};
