---
description: Keep the booking service selector in sync with site services, workshops, and upcoming events
---

# Booking Service Selector Rule

Whenever services, yoga classes, workshops, or upcoming events that support booking (`[data-book]`) are added, removed, or renamed anywhere on the site:

1. Update `services` (both `pl` and `en` labels) and `serviceGroups` (`sessions`, `yoga`, `workshops`) in `prototype/app.js` so the `#booking` custom dropdown menu (`#service-menu`) stays in sync.
2. Upcoming events (`events` in `prototype/app.js` where `status !== 'ended'`) are rendered dynamically as a separate **Upcoming events / Najbliższe wydarzenia** category in `#service-menu`. Every upcoming event must include `date` (`YYYY-MM-DD`) and `time` (`HH:MM`); when selected, `#date-btn` and `#time-btn` are automatically populated from the event and disabled so the user cannot override the event's scheduled date/time.
3. Keep `data-book="<id>"` attributes matching an `id` in `services` (or `data-event="<event-id>"` matching an active item in `events`) so pre-selection in `openBooking(id, event)` continues to work.
4. Bump the `?rev=` cache-busting query string across `prototype/*.html` after editing `prototype/app.js`.
