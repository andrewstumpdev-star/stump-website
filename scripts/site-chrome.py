#!/usr/bin/env python3
"""Rewrite the shared header (nav + mobile menu) and footer on every page so
they stay identical. Run from the repo root after editing any page:
    python3 scripts/site-chrome.py
"""
import re, pathlib

NAV = [("work.html", "Work"), ("process.html", "Process"),
       ("studio.html", "Studio"), ("contact.html", "Contact")]


def links(current, indent):
    out = []
    for href, label in NAV:
        cur = ' aria-current="page"' if href == current else ''
        out.append(f'{indent}<li><a href="{href}"{cur}>{label}</a></li>')
    return "\n".join(out)


def header(current):
    return f'''<header class="site-header">
    <nav class="site-nav" role="navigation" aria-label="Main navigation">
      <a href="index.html" class="site-nav__logo" aria-label="Stump Development &mdash; Home">
        <img class="site-nav__logo-image" src="/assets/logos/v10/STUMP-Symbol-Charcoal.svg" alt="" width="298" height="309">
      </a>
      <ul class="site-nav__links">
{links(current, "        ")}
      </ul>
      <button class="site-nav__hamburger" aria-label="Open menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </nav>

    <div class="site-nav__mobile-panel" aria-label="Mobile navigation">
      <ul>
{links(current, "        ")}
      </ul>
    </div>
  </header>'''


def footer(current):
    items = "\n".join(
        f'        <a href="{h}"{" aria-current=\"page\"" if h == current else ""}>{l}</a>'
        for h, l in NAV)
    return f'''<footer class="site-footer">
    <div class="site-footer__inner">
      <div class="site-footer__logo">
        <img class="site-footer__logo-image" src="/assets/logos/v10/STUMP-Primary-Reversed.svg" alt="Stump Development" width="1383" height="476">
      </div>
      <nav class="site-footer__nav" aria-label="Footer navigation">
{items}
      </nav>
      <hr class="site-footer__divider">
      <div class="site-footer__bottom">
        <div class="site-footer__left">
          CSLB #1142485<br>
          officestumpdev@gmail.com
        </div>
        <div class="site-footer__right">
          &copy; 2026 Stump Development LLC<br>
          Santa Cruz, California
        </div>
      </div>
    </div>
  </footer>'''


for page in sorted(pathlib.Path(".").glob("*.html")):
    s = page.read_text(encoding="utf-8-sig")
    if "site-header" not in s:
        continue  # redirect stubs
    cur = page.name
    s2 = re.sub(r"<header class=\"site-header\">.*?</header>", lambda m: header(cur), s, count=1, flags=re.S)
    s2 = re.sub(r"<footer class=\"site-footer\">.*?</footer>", lambda m: footer(cur), s2, count=1, flags=re.S)
    if s2 != s:
        page.write_text(s2, encoding="utf-8")
        print("updated", page)
