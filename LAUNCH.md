# Preview mode and the live-orders switch

The shop is in preview/test mode right now: prices and products are placeholders and no real order can be sent.

## Flip to real orders (one line)

1. Open `index.html` in the GitHub web editor (pencil icon).
2. Search the file for `VAN_LIVE_ORDERS` (Ctrl+F).
3. Change `false` to `true`.
4. Commit changes.

That is the whole switch. With `true` the shop sends real orders to Anas's inbox through Web3Forms and the yellow preview bar disappears.

## What preview mode does while the switch is `false`

- Yellow bar across the top: `نسخة تجريبية — الأسعار والمنتجات مش نهائية`
- The order button reads `اطلب (تجريبي)`
- Nothing is sent anywhere. The form is still validated, then a test confirmation appears: `طلب تجريبي` plus a `TEST-XXXXXX` code. The cart is kept so the shop can be tested again.
- A test order is recorded only on that phone, in localStorage key `van_test` (last 20 kept), so a stranger tapping the button never reaches Anas.

## If the page is rebuilt

The page is built from `build.py`, which has `LIVE_ORDERS = False` at the top. Change it there as well, or the next build puts the preview flag back.
