# Hero scanner handoff

Updated: 2026-11-03
Status: approved assistant-card copy; latest composition for implementation and review

## Local files

These files are in the Codex checkout, not necessarily Claude's checkout or origin. Copy them using the absolute source paths if necessary; do not switch or reset the user's working branch.

- Standalone design reference: `docs/design/hero-scanner-reference.html`.
- Packaging asset: `public/brand/hero-products/zdorovoe-utro-rice-cakes-v1.png`.
- Codex repository root: `/Users/paulhead/.codex/.chatgpt-projects/g-p-691f0fadbd548191a5c8717a313412ce/offgluten-ai-app`.

## Composition

- Continue the existing hero C preview in the working feature branch, preserving A/B for comparison.
- Retain the existing logo, warm cream/yellow palette, headline and two-column desktop hero.
- Main actions: “Проверить продукт” and “Спросить ассистента”. Replace “Изучить продукты”. Keep honest preview routing while the scanner is unavailable.
- Right-hand illustration: a compact, slightly tilted phone, showing the packaging inside a scanning frame. The package must not float outside the phone like a product advertisement.
- Phone title: “Проверка продукта”; subtitle: “Рисовые хлебцы”.
- Keep the phone proportionate to the left column. Reference uses approximately 215 px width on a 1024 px-wide composition; avoid enlarging it to fill the entire hero height.
- One assistant card partially overlaps the lower-right phone edge, without hiding the scan subject or essential marker text. No extra floating ingredient card, long footnote, blue halo or additional dialogue panel.
- A small “Пример работы сервиса” label establishes the illustrative state. No functioning scan is claimed.

## Marker styling

One light neutral panel with three compact rows, subtle separators, dark readable labels, small colored indicator dots and compact status pills. Do not fill entire rows with saturated color.

| Label | Status | Accent |
| --- | --- | --- |
| Глютен в составе | Не указан | Muted green, refers only to declared ingredients |
| Следы пшеницы | Есть предупреждение | Amber |
| Сертификация | Нет данных | Neutral gray |

Color is supplemental to text, not an overall safety verdict. No rating, universal green shield, or “safe for celiac disease” claim. Do not add E150 to this product example.

## Approved assistant card — exact Russian copy

Header: “Ассистент Offgluten”

Title: “Рис и соль — но есть нюанс”

Body: “На упаковке указаны возможные следы пшеницы. Разберём, что это значит с учётом ваших ограничений.”

Button: “Обсудить с ассистентом”

## Implementation and checks

- Rebuild the reference as native reusable Next.js components. Do not embed the standalone file as an iframe or copy its host/runtime wrapper into production.
- Use the original packaging PNG, not the low-resolution embedded thumbnail in the HTML reference.
- The standalone reference is an interactive visual sketch; buttons show local demo explanations, not real app behavior. Wire routes using existing app/preview contracts without adding a scanner backend.
- Current local reference has a typographic logo stand-in: use the repository's actual logo asset when implementing.
- Verify desktop proportions and readable text at common desktop widths, then check narrow-screen reflow and build.
- Do not alter auth, billing, n8n, DNS or production deployment. Update project memory with verified implementation status.
