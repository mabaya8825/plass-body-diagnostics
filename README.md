# PLASS Body Diagnostics
An educational fictional simulation by Michelle Abaya, not a medical device.
## Workflow
Virtual calibration (11 sensors), adult example body profile (US or metric), body mapping, animated scan, dashboard and session-only report history. The seven-tab PLASS Body Diagnostics Google Sheet is the design reference; the six module names and arbitrary event weights are transcribed into simulation.js. There is no live spreadsheet connection or upload of measurements. Each of the six modules now has four synthetic sample readings (24 total); demo readings are independently generated, not determined by BMI. Individual module scans and full scans save the exact generated panel in session history. Neurological has synthetic example readings but no weighted event in the source matrix. Generator limits are not reference intervals.
## PWA
Served by GitHub Pages, with relative start URL/scope, 192px and 512px icons, maskable icon, and a service worker for offline app-shell use. External QR images require internet.
