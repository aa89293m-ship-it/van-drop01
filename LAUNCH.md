# Live orders switch

The shop is taking real orders right now. `window.VAN_LIVE_ORDERS` in index.html is `true`.

## Flip between test mode and real orders (one line)

1. Open `index.html` in the GitHub web editor (pencil icon).
2. Search the file for `VAN_LIVE_ORDERS` (Ctrl+F).
3. `true` = real orders, `false` = preview/test mode.
4. Commit changes.

That is the whole switch. `true` sends real orders to Anas's inbox through Web3Forms and hides the yellow preview bar. `false` stops all sending, shows the bar `نسخة تجريبية — الأسعار والمنتجات مش نهائية`, and ends the checkout in a test confirmation.

## What preview mode does (switch `false`)

- Yellow bar across the top: `نسخة تجريبية — الأسعار والمنتجات مش نهائية`
- The order button reads `اطلب (تجريبي)`
- Nothing is sent anywhere. The form is still validated, then a test confirmation appears: `طلب تجريبي` plus a `TEST-XXXXXX` code. The cart is kept so the shop can be tested again.
- A test order is recorded only on that phone, in localStorage key `van_test` (last 20 kept), so a stranger tapping the button never reaches Anas.

## If the page is rebuilt

The page is built from `build.py`, which has `LIVE_ORDERS = False` at the top. Change it there as well, or the next build puts the preview flag back.
