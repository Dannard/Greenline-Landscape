# PocketBase Schema (Local/Dev)

Create collection: `requests`

Fields:
- `mode` (text)
- `serviceType` (text)
- `propertyType` (text)
- `selectedSlot` (text)
- `budget` (text)
- `notes` (text)
- `timezone` (text)
- `contactName` (text)
- `contactEmail` (email)
- `contactPhone` (text)
- `contactAddress` (text)
- `calendarEventId` (text)
- `status` (text, default `new`)

Optional hardening:
- Require `contactEmail`, `contactName`, `serviceType`, `selectedSlot`
- Add list rule by admin only
- Disable public read access
