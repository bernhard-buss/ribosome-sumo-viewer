# Changelog

The version next to the title is raised with every change of what the viewer can do: the
minor number for new features, the patch number for smaller changes and fixes. The entries
say what changed for the person using the viewer. This file is the only place the history is
written; the Changelog page of the in-page help renders it.

## 0.16.4 — 2026-12-09

- **Atlas SUMO literature links**: linked the Hendriks et al. 2018 catalogue paper (`?c=hendriks2018endogenous&v=papers`) and the SUMO and protein modification field (`?f=sumo&v=papers`) in the Mechano-Genomics Atlas from the footer and Help (`Data and methods`), alongside a cross-link to the Polysome AUC Viewer.

## 0.16.3 — 2026-12-09

- **Top-left Centaeva tools menu & app icon**: added an SVG favicon (`icons/icon.svg`) and moved the Centaeva tools menu launcher on `sumo.centaeva.com` to the top-left position with icons for each tool.

## 0.16.2 — 2026-12-09

- **Reduced motion in 3D view**: camera transitions (`Views`, `Focus`, `Overview`, and double-click zoom) now snap immediately (`0 ms`) when `prefers-reduced-motion: reduce` is enabled.

## 0.16.1 — 2026-12-09

- **Offline 3D fallback & keyboard navigation**: keep the site table, filters, site details, statistics, user-table upload, and CSV export working cleanly with a clear fallback banner when `cdn.jsdelivr.net` (Mol*) is blocked or offline; add full keyboard navigation (`Tab`, `Enter`, `Space`, arrows) across legend swatches, table rows, sortable column headers, and Statistics table links; keep the theme toggle's `aria-label="Dark mode"` paired with `aria-pressed`; add screen-reader status announcements (`#rsv-live`), dialog scroll containment and focus return, `prefers-reduced-motion` support on progress bars, and enlarged coarse-pointer touch targets.

## 0.16.0 — 2026-12-08

- **Filtered CSV export, 3D PNG snapshot, and print styling**: download the currently filtered and sorted site table (including AlphaFold/PDB room fit and custom user columns) via **CSV**; save a **PNG** snapshot of the 3D scene directly from the header; and print cleanly from desktop or paper layout.

## 0.15.2 — 2026-12-08

- **Dark-mode contrast and keyboard focus**: brighten deep-indigo window/category swatches (`#332288` → `#8675F0`) in dark mode for readable contrast against dark surfaces, and add visible keyboard focus rings across controls.

## 0.15.1 — 2026-12-08

- **Security and light-mode polish**: verify Mol* CDN assets with Subresource Integrity, escape all remote protein/PDB fields before rendering, validate AlphaFold model URLs, and prevent a dark flash on reload when light mode is chosen explicitly.

## 0.15.0 — 2026-12-08

- **Light/dark mode and unified header buttons**: toggle dark mode from the header (synced across Centaeva tools when signed in, or following the system preference by default), updating both the interface and the 3D scene background, alongside round `32 × 32` theme and help (`?`) buttons and the version chip placed beside the title.

## 0.14.0 — 2026-12-08

- **Starred sites, saved views and optional Centaeva account sync**: star sites (`☆`/`★`) and filter the table to **starred sites**, save named **Views** (structure, filters, colouring and camera), and optionally sign in on `sumo.centaeva.com` to sync starred sites and saved views across devices via `centaeva.com` while uploaded tables stay strictly in browser memory.

## 0.13.2 — 2026-12-07

- **The Centaeva mark** at the top left leads to centaeva.com, with the other tools, in a new tab. The viewer is also at sumo.centaeva.com.

## 0.13.1 — 2026-10-17
The description of a PDB entry is a summary — how many molecules and chains of which kinds, which
proteins carry catalogue sites, what is unmapped or not human — with the full list of molecules
folded away behind *All molecules*; a ribosome entry listed eighty. In the legend, the switches of
an entry with more than twelve molecules fold away the same way. Entries whose chains PDBe has not
yet mapped to UniProt (recent ones, such as 8GLP) now take the mapping from RCSB and get their sites.

## 0.13 — 2026-10-17
Any entry of the PDB. A PDB code in the box under the *Structure* menu, or a code from the new list
of a protein's experimental structures (from UniProt, with method, resolution and the chain covered),
opens that entry: a protein in its complexes. The catalogue's sites are placed on every chain that
maps to a human protein, so a complex shows the sites of all its members, chain by chain. The room
for SUMO is computed in your browser with the chains kept apart — in the entry as it is and on each
lysine's own chain alone — so a site whose room the other chains take is named as such and a SUMO can
be drawn where it would sit without them. Two colourings (*Room for SUMO*, *Room on the chain alone*),
the molecules of the entry as legend switches, the chain as a filter, `e=` in the link. Under a protein
the note also names the curated complexes it belongs to in the Complex Portal.

## 0.12.1 — 2026-10-17
The threshold of *strong sites* (SUMO at the sites) starts at 70 % of the colour scale instead of
50 %: a log2 fold change of 5.6 among the significant sites for MG132 and heat shock, a Z-score
above 0.6. The slider still goes anywhere, and links with `sumos=strong:…` keep their own value.

## 0.12 — 2026-10-17
Any protein from the AlphaFold DB. A box under the *Structure* menu takes a gene name or a
UniProt accession and shows the predicted model of that human protein alone, with its SUMO2/3
sites from the same catalogue as the ribosome's (Hendriks et al. 2018, 14,868 sites on 3,981
proteins), placed on the model by their sequence context. The room for a SUMO at every lysine of
the model is then computed in your browser — the same placements as in the analysis, in worker
threads, with a progress bar at the top left; the room colouring and *SUMO at the sites* wait for
it. The table shows the room beside each site, the detail card says how a site was placed, and
*Back to the ribosome* returns. The link carries the protein (`p=` and the accession).

## 0.11.1 — 2026-10-16
Fix: with a class colouring (room, window, hotspots, …) *strong sites* drew the same as *all with
room* and showed no slider, because such a colouring has no scale. The threshold now falls back to
the MG132 fold change there, and the slider always names the scale and the cut it makes.

## 0.11 — 2026-10-16
SUMO at the sites. A control under the colouring draws the SUMO2 core at many sites at once —
*selected site* (as before), *strong sites* (above a threshold of the colour scale, 50 % by
default, for the fold-change and Z-score colourings) or *all with room* — each at a placement
that fits, or where it would sit without what takes the room; sites without a placement get
none, so what is drawn is what the structure can physically carry. The filters above the table
restrict the set, the legend entry counts the SUMOs and switches them off and on, the link
carries the mode (`sumos`). At most 250 are drawn.

## 0.10 — 2026-10-16
Heat shock on equal footing. The heat-shock response was in the data from the start (Z-score
colouring, table column, detail card), but the colourings, the filter, the hotspots and the
statistics looked at MG132 alone. Now:

- New site colouring *Heat shock fold change*, the counterpart of the MG132 one: the same scale,
  coloured for sites with q < 0.05 in heat shock.
- The *MG132 q < 0.05* checkbox is a significance switch: MG132, heat shock, either or both
  (`sig=` in the link; old links with `sig=1` still mean MG132).
- Hotspots of heat-shock-responsive sites (HS1, HS2, …) beside the MG132 ones: a colouring
  *Hotspots, heat shock*, filter entries, a second table in the Statistics window with *Show*
  buttons, and the hotspot named in the detail card.
- The Statistics window of the mature 80S compares the heat-shock-responsive sites with the
  others wherever it did so for MG132: modified lysines, subunits and regions (two new columns),
  clustering, room for SUMO, the free protein.
- The legend is a set of switches: a click on an entry hides what it stands for — the sites of
  one class (or the coloured and the grey sites of a fold-change or Z-score colouring), the rRNA,
  the proteins of one subunit, the second ribosome of the disome, the factors, tRNA or mRNA, the
  SUMO, the free protein — and a second click shows it again; hidden entries are struck through
  and travel in the link.
- Shorter colouring buttons: *HS fold change*, *Z-score MG132 / control / HS*, *Hotspots MG132*,
  *Hotspots HS*.
- Fix: a site link or a *Show* button opened the structure cut to a sphere around its target
  (Mol* narrows the clipping when it applies a scene's camera); nothing is cut away now.
- The focus is fast again: with translucent spheres on screen, Mol*'s ambient occlusion and its
  temporal anti-aliasing fell to about one frame a second; both are off while the focus is on and
  back in the overview. The peek hole also updates less often while the camera turns.

## 0.9 — 2026-10-08
When a SUMO fits. For every site the viewer now reads off at which stages of the ribosome's life
there is room for a SUMO — on the free protein, on the assembly intermediates, on the mature subunit
alone, on the mature ribosome, while translating — and classes the site by that window: free
protein only, precursor only, free subunit only (together the window of assembly), translation
state, mature only, throughout, none found, flexible segment.

- New site colouring *When a SUMO fits*; the filter menu offers the classes and the window of
  assembly.
- The detail card shows the class with its reading, one chip per stage with the room there (hover
  for what takes or encloses the lysine, an assembly factor by name), and the stage at which the
  protein is first seen.
- The Statistics window of the mature 80S gains a section *When a SUMO fits*: the classes among the
  sites against the other lysines, the MG132 and heat-shock response by class, the window of
  assembly, and its sites with *Show* buttons.
- New help topic *When a SUMO fits* (the idea, the stages, the classes, how to read them, limits).

## 0.8 — 2026-10-06
The free protein. Beside the ribosome structures, every site now has the AlphaFold DB model of
its protein alone: how much room a SUMO has there, and how confident the model is at the lysine.

- *Show the free protein* in the detail card replaces the ribosome with that model, the sites in
  the current colouring and, if asked for, a SUMO placed at the selected site; the protein can be
  coloured by the confidence of the model; *Back to the ribosome* returns.
- A click on the model names the residue with the confidence of the model there, and for a lysine
  that is not a listed site also its room for SUMO.
- New site colouring *Room on the free protein*, to compare with *Room for SUMO* on the particle.
- The Statistics window of the mature 80S gains a section *On the free protein*, ending with the SUMO
  sites that have no room on any particle and their room on the free protein; *Show* opens the model
  at the site.
- Links carry the free-protein view too.
- The site table gains the column *Z MG132* next to *Z heat*.
- *Focus* and *Overview*, two buttons at the bottom right of the structure. *Focus* is a close-up of
  the marked residue with a peek hole: in a narrow cone around the line of sight, what lies in front
  of the residue fades with its distance until it is not drawn; the hole follows the camera as you
  turn. Nothing is cut, and what is level with the residue, beside the cone or behind stays solid. *Overview* brings the whole structure back. Choosing a site in
  the table focuses on it; a double click still only zooms. The focus is in the link.
- The rRNA, the 40S proteins and the 60S proteins are told apart more clearly: grey, tan and slate
  instead of three shades of grey. The site colours are unchanged.
- Help: *The free protein* under *Room for SUMO*; *Focus and overview* under *The structure view*.

## 0.7.1 — 2026-10-06
Clicking in the structure. A click (or tap) marks the residue and pins its label at the top
left of the structure, where it stays until the next click; a SUMO site is also selected in the
table, with its details below it. A double click (or double tap) zooms to the residue. Hovering
keeps showing the label at the bottom right as before.

- Before, a single click moved the camera onto the residue and cut away everything in front
  of and behind it. This no longer happens, also not when a site is chosen in the table: the
  camera moves closer and nothing is cut away.
- A click on empty space removes the mark.
- Choosing a site no longer scrolls the page on a narrow screen; only the table scrolls.

## 0.7 — 2026-10-05
Shareable links. The address of the page now holds everything that is chosen, and a
*Copy link* button at the top copies it: a link opens the viewer in the same state.

- In the link: the structure, the colouring of the sites, hidden partners, the search text
  and the three filter menus with the MG132 checkbox, the sorting of the table, the selected
  site and a SUMO drawn at it, and the view — a standard view by name, or the camera exactly
  as it was turned and zoomed. An open Help entry or the Statistics window stays in the link
  as before. Defaults are left out, so the opening view has the bare address.
- Not in the link: a table of your own and the protein colouring by it; the file never
  leaves your computer.
- Fix: since 0.5 the opening view of a structure was drawn about a third farther away than
  the same view chosen with its button; both now match.
- Help: *Sharing a view*; the topic *Room for SUMO* explains the measure with a picture and a
  sense of scale.

## 0.6 — 2026-10-05
Room for SUMO. For every site in every structure the viewer now says whether a SUMO fits at
the lysine: the core of SUMO2 is placed on its tether in many ways, and the share of
placements that overlap nothing is the measure (classes room, tight, none).

- New site colouring *Room for SUMO* and matching filters, including *room taken by* the
  partners, the other ribosome or the other subunit.
- The detail card gives the share of placements that fit, also without the partners, on the
  ribosome alone and on the subunit alone, and can draw a SUMO at the site: at a placement
  that fits, or, where the room is taken, where it would sit without what is in its way.
- The Statistics window has a section *Room for SUMO* for every structure: the classes among
  sites and other lysines, the sites by environment, the tests on the mature 80S, and the
  sites whose room something takes.
- New help topic *Room for SUMO* (measure, method with its test on a crystal structure of a
  SUMO2 conjugate, what takes the room, showing a SUMO, limits).

## 0.5 — 2026-10-05
Seven structures. A *Structure* menu offers, beside the mature 80S, a decoding and an idle
80S, a pair of collided ribosomes, two pre-60S particles and a pre-40S particle. Each has its
own picture, site table and Statistics window; the colouring, the selected site and a loaded
table carry over, and the address (`?s=` and the PDB code) can be shared. All single
particles are superposed on the mature 80S, so a view button shows the same face in each.

- The decoding 80S shows the sites of the L1 stalk (RPL10A), RPL10 and RPL12, the pre-60S
  particles those of RPL7L1; these proteins are not part of the mature structure.
- Factors, tRNA and mRNA are drawn in their own colours and can be hidden. In the disome the
  collided ribosome is paler than the stalled one, and every site is listed once per ribosome.
- New site colourings: *Near a partner* (the nearest factor, tRNA, mRNA or other ribosome
  within 10 Å) and *Environment in the mature 80S*. New filters: near a partner, on one
  ribosome of the disome, exposed here and enclosed in the mature 80S, resolved here and not
  in the mature 80S.
- The detail card names the nearest partner and, under *Elsewhere*, gives the environment of
  the same lysine in every other structure; a name there opens that structure at the site.
- The Statistics window of the other structures: what the structure holds and adds, the test
  of SUMO sites against other lysines near each kind of partner with the list of sites, and
  for the assembly intermediates the fate of the lysines that the mature ribosome encloses.
- If the data of a chosen structure cannot be fetched, the structure on screen stays, the
  menu returns to it, and the message names what failed; a click dismisses the message.
- New help topic *Structures*; new entries for the two colourings and the statistics of the
  other structures; the entries on environment, table, details and methods now cover all
  structures.

## 0.4.1 — 2026-10-05
Fixes.

- *Show* on a hotspot in the Statistics window now turns the structure to that hotspot; in
  0.4 it set the colouring and the filter but left the view unchanged.
- Choosing a colouring, a *Show* button or a table while the structure is still loading no
  longer starts a second load on top of the first, which could leave the view empty.

## 0.4 — 2026-10-05
Statistics. A Statistics window (button in the header, or the address `#stats`) shows the
results of the analysis behind the data: the modified lysines against the other lysines of
the same proteins, the two subunits and four regions of the ribosome, spatial clustering
tested by random draws, the hotspots of MG132-responsive sites, and other modifications
recorded at the same lysines. Each table has an ⓘ to its method, and *Show* buttons set
the matching colouring and filter (for a hotspot also the view).

- Three new site colourings: region (40S head, 40S body, 60S central protuberance, 60S
  body), hotspots, and other modifications recorded in UniProt. The colourings are now
  grouped into *Response to stress* and *Position and context*.
- The site table shows the region instead of the subunit and can be filtered by region,
  hotspot, subunit interface and other modification; the detail card adds the region, the
  distance to the other subunit, the hotspot and the other modifications.
- New help topic *Statistics*; new entries for the three colourings.
- Data: `data/stats.json` (the stored results) and new fields in `data/sites.json`
  (`region`, `interface`, `dist_other_subunit`, `hotspot`, `other_mods`).
- Fix: a protein encoded by several genes (RPL9) is listed under its first gene symbol, so
  that a loaded table matches it by gene name.

## 0.3 — 2026-10-04
Help. A Help window (button in the header, or the `?` key) with seven topics and this
changelog; a search box finds entries across all topics. Every ⓘ on the page opens the
help at the entry for the control next to it — the ⓘ beside *Colour the sites by* follows
the active colouring. An open entry has its own address (`#help/topic/entry`) that can be
copied and shared. The version next to the title opens the changelog and shows *new*
after an update until it has been opened.

## 0.2 — 2026-10-04
Your data. *Load a table…* reads a CSV or TSV from the visitor's computer inside the
browser — nothing is uploaded or stored.

- Rows without a position colour whole proteins (*Colour the proteins by*); rows with a
  position colour that lysine if it is a listed site.
- Numeric columns get a colour ramp (two-sided when the values span zero), text columns
  one colour per category. Protein values use green scales to keep them apart from the
  site colours.
- The active column is added to the site table (sortable) and all columns to the detail
  card. The protein list of the structure is part of `data/meta.json` for the matching.
- Selecting a site also outlines it in the structure.

## 0.1 — 2026-10-04
First version. The human 80S ribosome (PDB 8QOI) with the SUMO2/3 sites of its proteins
from Hendriks et al. 2018: 234 sites on 54 proteins, 214 of them modelled.

- Five site colourings: MG132 fold change, Z-score in control, MG132 and heat shock,
  lysine environment (exposed, rRNA contact, buried).
- Six standard views derived from the structure's geometry.
- Site table with search, filters and sorting; selecting a site centres the structure
  on it and shows its details.
