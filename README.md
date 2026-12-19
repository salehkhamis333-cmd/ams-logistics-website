# AMS Logistics LLC

A responsive, two-page portfolio site for a fictional US expedited freight company. Visitors can compare cargo vans and box trucks, review nationwide coverage, and request a quote without leaving the page.

![AMS Logistics homepage with a freight headline, quote and service buttons, and a cargo van and box truck](docs/homepage.jpg)

**Demo only.** The company and contact details are fictional. Use sample shipment and contact information when testing. Live quote delivery has not been verified.

## Explore the site

- **[Home](index.html)** introduces three freight services, compares vehicles through expandable cards, and includes a coverage graphic and quote form.
- **[Contact](contact.html)** pairs example contact information with the same two-step quote workflow.

The form collects contact and route information first, then the pickup date, vehicle type, and freight details. Visitors can go back without losing their entries. The form rejects past pickup dates using the visitor’s local calendar and allows a retry after a failed submission.

## Run locally

The site uses HTML, CSS, and vanilla JavaScript. There is no build step or package installation.

1. Download the repository or clone it with Git.
2. Open the project folder in VS Code.
3. Open `index.html` in a browser and follow the Contact link. Keep JavaScript enabled for the menu and form.

On Windows, you can also launch the site from PowerShell.

```powershell
git clone https://github.com/salehkhamis333-cmd/ams-logistics-website.git
Set-Location ams-logistics-website
Start-Process .\index.html
```

Opening the files locally lets you test the layout, navigation, and validation. Final submission requires a host that accepts form requests.

## Implementation

| File | Responsibility |
| --- | --- |
| [css/style.css](css/style.css) | Shared colors, responsive grids, keyboard focus styles, and reduced-motion support |
| [js/script.js](js/script.js) | Mobile navigation, section reveals, step validation, and asynchronous submission |
| [images/](images/) | SVG branding, responsive WebP hero images, JPEG fallback, and vehicle photos |

Both pages use native HTML controls and share one JavaScript handler. When changing fields, update both forms together. Keep each form’s hidden `form-name` value equal to its HTML `name` so submissions remain distinguishable.

## Verification

The following checks were run locally in Microsoft Edge at viewport widths of 390, 820, and 1366 pixels.

| Check | Expected behavior |
| --- | --- |
| Keyboard navigation | Tab reveals the skip link. Escape closes the mobile menu and returns focus to its button. |
| Vehicle details | Each fleet card opens independently. Both forms offer Cargo Van and Box Truck. |
| Step validation | Empty required fields, malformed email addresses, and past pickup dates block progress. |
| Form navigation | Enter advances from step one. Back preserves the route and contact details. |
| Simulated submission | A failed request allows a retry. A successful response displays confirmation. |

## Hosting and form delivery

The project is prepared for static hosting with Netlify Forms. The publish directory is the repository root. Leave the build command empty.

The forms use `data-netlify="true"`, a honeypot field, and URL-encoded requests to `POST /`. Before treating delivery as operational, verify that the host detects both `quote-request-home` and `quote-request-contact`. Submit one synthetic request from each page and confirm that both entries appear in the hosting dashboard. Check notification delivery separately if notifications are enabled.
