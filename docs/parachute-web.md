# PARACHUTE Web and PWA

The product owner controls new purchases and free Basic gameplay separately. Product 21 holds the master values in Launch/catalog.json. The Web channel of the wings record in registry/products.json is generated. Leave the Apple channel and the top-level native availability unchanged.

| publicSales | publicDemo | Web channel | New purchases | Free Basic |
|---|---|---|---|---|
| false | false | Coming Soon | Off | Off |
| true | false | Available Now | On | Off |
| false | true | Available Now | Off | On |
| true | true | Available Now | On | On |

Existing Web purchasers can use their own GAMA account to restore in every combination. Editing this website alone cannot change Checkout permissions or grant gameplay.

## Publishing an owner change

In an isolated checkout, run the Product 21 projection with the website root as the argument. Confirm that the diff affects the intended Web record only. The product runbook in Launch/ACTIVATION.md describes the paired deployment and rollback.

```sh
node "$P/Website/sync.mjs" "$PWD"
git diff -- registry/products.json
npm ci
npm run build
node --test tests/*.test.mjs
```

Production follows main on GitHub. The project rewrite for /games/parachute/play and its subpaths forwards requests to the game. next.config.ts routes verification and password reset back to the game. The Web offer, installation and recovery links are in app/games/parachute/page.tsx. Verify the corporate page, support and privacy pages and both callback redirects after deployment. The game endpoint /games/parachute/play/config reports the active sales and demo values.
