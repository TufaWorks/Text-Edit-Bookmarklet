# Text Edit Bookmarklet

A lightweight browser text editor implemented as a bookmark URL, developed collaboratively on August 13, 2026. No external dependencies.

## Use

Copy the entire line in [bookmarklet.txt](bookmarklet.txt) into the URL/location field of a browser bookmark. Invoke the bookmark on an ordinary webpage. The historical final implementation opens a small editable window with Save and Clear controls and automatic localStorage persistence.

Browser popup and storage policies vary. The window may inherit the originating site's storage origin; use a consistent, trusted origin and avoid storing sensitive information. This is historical source, not a newly browser-qualified release.

## Recovered development history

The version labels below were assigned for archival purposes; the original conversation did not establish formal releases.

| Tag | Original message time (MDT) | Description |
| --- | --- | --- |
| v1 | 2026-08-13 08:56:17 | User-supplied original data URL, editable body and autofocus |
| v2 | 2026-08-13 08:58:40 | HTML Save/Clear editor, URL-fragment persistence, unload warning; optional autosave snippet also archived |
| v3 | 2026-08-13 09:04:57 | JavaScript bookmarklet opens a dedicated window and uses localStorage, with automatic saving |

Source was recovered from excerpts of the original conversation, not from downloadable source files or original Git objects. The complete implementations were assembled from overlapping retrieved excerpts; whitespace and terminal newlines may differ from the original chat rendering. The optional autosave snippet was delivered alongside v2, not as a separate released version. Conceptual discussion between implementations is not represented as source commits.

Historical commit dates reflect the original message times, not original Git commit times. The archival documentation is a separate contemporary commit. No functional changes were intentionally made.
