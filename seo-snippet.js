// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.destinationdevelopment.org",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.destinationdevelopment.org/","title_tag":"Community & Economic Development | Destination Development","meta_description":"Essential resources for community development, economic development, downtowns, tourism and destination development to build vibrant destinations."},{"page_url":"https://www.destinationdevelopment.org/about","title_tag":"Destination Development & Economic Development | DDA","meta_description":"Learn how Destination Development Association unites community and economic development, tourism and downtown organizations to create vibrant destinations."},{"page_url":"https://www.destinationdevelopment.org/join-us","title_tag":"PlaceMaking & Downtown Revitalization | Join Destination Development","meta_description":"Join Destination Development Association for placemaking strategies, destination marketing, downtown revitalization, economic and community development resources."},{"page_url":"https://www.destinationdevelopment.org/the-vault","title_tag":"Destination Marketing & Downtown Development | DDA Vault","meta_description":"Access videos on destination marketing, downtown revitalization, tourism development and economic development in The Vault by Destination Development Association."},{"page_url":"https://www.destinationdevelopment.org/we-can-help","title_tag":"Tourism & Downtown Revitalization Consulting | Destination Development","meta_description":"Speaking and consulting on tourism development, placemaking strategies, downtown revitalization and destination development to create vibrant destinations."},{"page_url":"https://www.destinationdevelopment.org/blog","title_tag":"Tourism & Destination Development Insights | DDA Blog","meta_description":"Explore tourism development, destination marketing, community and economic development tips, plus downtown revitalization ideas on the Destination Development blog."},{"page_url":"https://www.destinationdevelopment.org/memberslp","title_tag":"Destination Development Member Resources | Destination Development","meta_description":"Member access to destination development how-to videos, guides and tools for community development, tourism, downtown and economic development success."},{"page_url":"https://www.destinationdevelopment.org/forum","title_tag":"Community & Destination Development Forum | Destination Development","meta_description":"Engage with peers on community development, economic development, destination marketing and downtown revitalization in the Destination Development forum."},{"page_url":"https://www.destinationdevelopment.org/contact","title_tag":"Contact Destination Development Association","meta_description":"Contact Destination Development Association for help with community development, economic development, destination marketing and downtown revitalization."}],"keywords":["community development","economic development","destination marketing","downtown revitalization","tourism development","placemaking strategies","community resources","vibrant destinations","public parking","branding a city or town","downtown beautification","retail signage","downtown business mix","destination development","action plans versus strategic planning","public restrooms washrooms","plaza development","public assembly places","plaza programming","city gateways","downtown gateways","wayfinding system","downtown sidewalk patio dining","best cities to visit"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.destinationdevelopment.org/#organization",
  "name": "Destination Development Association",
  "url": "https://www.destinationdevelopment.org/",
  "logo": {
    "@type": "ImageObject",
    "url": "https://static.wixstatic.com/media/742677_967fb2a8276944caab8ccb5241d99f03~mv2.png/v1/fill/w_346,h_50,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/DDA%20Logo-Horiz-Std.png"
  },
  "image": [
    {
      "@type": "ImageObject",
      "url": "https://static.wixstatic.com/media/742677_d34b2fbbf70f4dcfbbc87b45d4e959caf000.jpg/v1/fill/w_288,h_162,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/742677_d34b2fbbf70f4dcfbbc87b45d4e959caf000.jpg"
    },
    {
      "@type": "ImageObject",
      "url": "https://static.wixstatic.com/media/742677_125c674567d64930a37ea10f06dd3b32~mv2.jpg/v1/fill/w_239,h_161,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/Membership-2.jpg"
    },
    {
      "@type": "ImageObject",
      "url": "https://static.wixstatic.com/media/742677_efc03c6ada4e4f65a152be9dbfe16bb5~mv2.jpg/v1/fill/w_239,h_160,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/WaysWeCanHelp-2.jpg"
    },
    {
      "@type": "ImageObject",
      "url": "https://static.wixstatic.com/media/4267cb_ae760f507f00424f903b7071a682858b~mv2.png/v1/fill/w_239,h_160,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/VideoVaultIcon.png"
    }
  ],
  "description": "The Destination Development Association (DDA) provides essential how-to resources to make communities stronger, vibrant destinations for community development, economic development, downtowns, and tourism through videos, guides, webinars, and consulting.",
  "slogan": "EDUCATE | EMPOWER | ENGAGE | ENTERTAIN",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "5919 Highway 291 Suite 1 #187",
    "addressLocality": "Nine Mile Falls",
    "addressRegion": "WA",
    "postalCode": "99026",
    "addressCountry": "US"
  },
  "telephone": "+1 206-241-4770",
  "email": "team@destinationdevelopment.org",
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer support",
    "telephone": "+1 206-241-4770",
    "email": "team@destinationdevelopment.org"
  },
  "sameAs": [
    "https://www.youtube.com"
  ],
  "knowsAbout": [
    "downtown revitalization",
    "destination development",
    "destination marketing",
    "tourism development",
    "tourism marketing",
    "community development",
    "economic development",
    "placemaking"
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Destination Development Association Membership Plans",
    "itemListElement": [
      {
        "@type": "Offer",
        "name": "Annual Plan",
        "price": "120",
        "priceCurrency": "USD",
        "description": "Annual membership with 24/7 access to all site content including The Vault video library, downloadable guides, idea books, VLOG, community discussion boards, special presentations, and tips.",
        "availability": "https://schema.org/InStock",
        "url": "https://www.destinationdevelopment.org/join-us"
      },
      {
        "@type": "Offer",
        "name": "Quarterly Plan",
        "price": "35",
        "priceCurrency": "USD",
        "description": "Quarterly membership (valid for 3 months) with 24/7 access to all site content including The Vault video library, downloadable guides, idea books, VLOG, community discussion boards, special presentations, and tips.",
        "availability": "https://schema.org/InStock",
        "url": "https://www.destinationdevelopment.org/join-us"
      },
      {
        "@type": "Offer",
        "name": "Monthly Plan",
        "price": "15",
        "priceCurrency": "USD",
        "description": "Monthly recurring membership with 24/7 access to all site content including The Vault video library, downloadable guides, idea books, VLOG, community discussion boards, special presentations, and tips.",
        "availability": "https://schema.org/InStock",
        "url": "https://www.destinationdevelopment.org/join-us"
      },
      {
        "@type": "Offer",
        "name": "Email List Free Plan",
        "price": "0",
        "priceCurrency": "USD",
        "description": "Free email list subscription with updates when new content is posted to YouTube and the DDA website. Access to The Video Vault requires a paid membership.",
        "availability": "https://schema.org/InStock",
        "url": "https://www.destinationdevelopment.org/join-us"
      }
    ]
  },
  "department": [
    {
      "@type": "Organization",
      "name": "The Vault",
      "url": "https://www.destinationdevelopment.org/the-vault",
      "description": "A video vault with dozens of how-to videos on marketing and development of downtowns and tourism, supporting economic and community development."
    },
    {
      "@type": "Organization",
      "name": "Services",
      "url": "https://www.destinationdevelopment.org/we-can-help",
      "description": "Speaking engagements, destination assessments, and consulting services for tourism, downtowns, placemaking, and community development."
    }
  ],
  "subjectOf": {
    "@type": "WebPage",
    "@id": "https://www.destinationdevelopment.org/#webpage",
    "url": "https://www.destinationdevelopment.org/",
    "name": "Downtown Expert | Destination Development Association",
    "description": "Destination Development Association offers how-to resources, video vault, memberships, and consulting to help communities become vibrant destinations for downtowns, tourism, and economic development.",
    "inLanguage": "en",
    "isPartOf": {
      "@type": "WebSite",
      "@id": "https://www.destinationdevelopment.org/#website",
      "url": "https://www.destinationdevelopment.org/",
      "name": "Destination Development Association",
      "description": "The how-to destination development website for downtown revitalization, tourism destination marketing, economic development, and community development.",
      "publisher": {
        "@id": "https://www.destinationdevelopment.org/#organization"
      }
    }
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
