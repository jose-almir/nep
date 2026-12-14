# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Delegated: Vite + Tailwind CSS v4 (`@tailwindcss/vite`), static build. Hosted on GitHub Pages at the custom subdomain `nep.almirdev.com` (repo `jose-almir/nep`, deployed by GitHub Actions; Vite serves from `/`).

## Users

Visitors at an event in Fortaleza and the people behind the NEP project showing it there. Many will open it on a phone; it may also be shown on a laptop or projector. Exact audience (students, community, beekeepers, researchers) not confirmed.

## Product Purpose

Present plant species from the Ubajara (CE) region that feed bees, when each one flowers, and maps of the region marking where those species occur. Success: a visitor can find a species, see its flowering period, and see where it grows in Ubajara.

## Positioning

A local survey: species and maps catalogued by the NEP team for Ubajara specifically, not a generic bee-plant list.

## Capabilities and Constraints

- Species list with popular name, scientific name, flowering months, short description.
- Interactive map of four areas in Ubajara and Ibiapina with the plants marked.
- Search/filter of species.
- Deadline: 2026-12-15.

## Brand Commitments

- Name: NEP, "Núcleo de Estudos e Pesquisa em Polinização" (team's message of 2026-12-14, chosen by the user; the Instagram bio says "Pesquisas"). Slogan: "Até o menor ser faz a diferença." (from the Instagram bio, chosen by the user 2026-12-14). Logo: keep the current bee-in-hexagon.
- Visual identity from the approved concept image: bee-in-hexagon logo, yellow and black, honeycomb motif. The user confirmed this identity is binding.
- Language: Brazilian Portuguese.

## Evidence on Hand

- Delivered by the team on 2026-12-10: flora survey (17 species with flowering months, `src/especies.js`), four property maps as PDF (22 plants, read into `src/areas.js`), project text, members, sources and Instagram.
- The two sets share one species (marmeleiro), so the map does not follow the month filter.
- Property owners' names are not published; the maps cover private land. Owners agreed to showing the plant locations (2026-12-14).
- Still missing (asked on 2026-12-10): flowering months for the mapped plants, what NEP stands for (three versions exist), logo file, photos, some species identifications. Do not invent these.

## Product Principles

- Flowering time is the core fact; it must be visible at a glance for every species.
- Placeholders are honest: anything not yet delivered is shown as a marked empty box, never as invented content.
- Phone first: the page must work fully on a phone at the event.
