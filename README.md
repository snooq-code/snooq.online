# Yellu - Go, eat, stay, send.

A tappable, animated front-end prototype of the Yellu super-app (rides, food, hotels, courier, mart, wallet, rewards).
Plain HTML, CSS and JavaScript. No build step, no packages.

## Run it
Open `index.html` in a browser (Chrome, Safari or Edge). It starts at the splash screen.
To work on one screen, open its page from `pages/`, for example `pages/home.html`.
In VS Code you can use the Live Server extension for auto-refresh.

## Structure
- `index.html` starts the full app flow.
- `pages/<screen>.html` is a standalone page for each of the 78 screens.
- `css/styles.css` holds the design system, textures and animations.
- `css/taxi.css` is the yellow and white styles for the taxi screens (menu bar, car cards, cards).
- `js/taxi.js` holds taxi data (car classes, fares) and helpers (car drawing, taxi menu bar).
- `js/core.js` holds icons, app state `S`, navigation `go()`, helpers and shared data.
- `js/screens/<screen>.js` holds one screen each: `V.name` draws it, `A.name` runs its animation.
- `js/main.js` starts the app.

## Add a screen
1. Create `js/screens/myscreen.js` with `V.myscreen=()=>`...html...`;` and optional `A.myscreen=()=>{...}`.
2. Add a script tag for it in `index.html` and the pages.
3. Open it anywhere with `go('myscreen')`.

## Screens
- addm
- addr
- airport
- black
- cancel
- checkout
- chist
- city
- courier
- delacc
- dish
- dlg
- dlg2
- driverp
- editp
- empty
- error
- faq
- fare
- fav
- finding
- food
- frate
- ftrack
- gift
- hbook
- help
- hmy
- home
- hotel
- hres
- kyc
- lang
- loading
- loc
- login
- lost
- mart
- notifs
- nset
- odet
- offline
- onb
- orders
- otp
- outstation
- pass
- pay
- pick
- pkg
- pod
- priv
- profile
- promo
- rate
- redeem
- refer
- rental
- rest
- rewards
- rhist
- ride
- ridepin
- ridepref
- rrec
- safety
- sched
- search
- share
- splash
- taxi
- taxihub
- terms
- tiers
- tip
- tripdet
- txd
- wallet

## Notes
Sample data only. There is no backend. Real logins, payments, maps, ride matching and push notifications need server code and third-party services.

## Yellu Rides
The taxi suite uses the same yellow and white palette as the rest of the app.
