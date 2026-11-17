# Herdr layout recipe

## Purpose

Build a generic native Herdr layout from an empty folder. Keep the screen
quiet, label real data directly, preserve theme colors and leave terminals
primary. This is a starting point, not the owner's personal configuration.

## Files and behavior

`layouts/starter-layout.json` composes shipped Herdr panels. There are no custom runtime mods.

Create `layouts/starter-layout.json`: a row with a 220px resizable sidebar
(minimum 76px), workspace chrome, Spaces and Agents. The work column has the
shipped tabs, active tab/pane cards, a hidden Files/Changes stack and status bar.
Keep IDs `sidebar`, `main`, `panel`, `panel-body`, `files`, `changes` compatible
with shipped navigation. Leave theme/font choices to app settings, use semantic
color names, 8px work gaps, 6px card corners and a visible accent focus border.
Use native shipped mods; no custom JavaScript, decorative animations or timers.

## Development and proof

Keep the runtime independent of Node; Node is only for lint/test/install tools.
Copy the current canonical starter and Charter rules unchanged. Install Git
pre-commit quality gates and run them in CI. Test actual installation into
isolated homes, collision refusal, and the quality rules' positive/negative
fixtures. Never overwrite an existing name, generated app file or personal key.

Read the installed Herdr guide and type declarations for the target version.
Check custom mods with `herdr-app check`, inspect `herdr-app status`, and look
at a real screenshot. A layout must also be switched to and visually inspected.
Capture baseline before editing, record exact SHAs, and publish matched desktop
and mobile comparison pairs on the same PR. Report unavailable targets honestly.
Add a real `preview.png` only after native QA. Publish the finished project with
`herdr-layout` or `herdr-mod` as appropriate; the gallery requires those files.
