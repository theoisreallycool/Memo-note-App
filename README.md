# MeMo Note

MeMo Note keeps the places you find on social media in one spot, so you can use them when you travel. It is a web app for now. A phone app comes later.

## Open it

- **In Claude:** open [MeMo Note on claude.ai](https://claude.ai/artifact/6oftvGYRVeFpYgw4pHHY94) while signed in. This version has AI, syncing and group sharing.
- **As its own website:** see the steps below. This version has the real map and can receive shares from other apps.

| Feature | In Claude | Own website |
| --- | --- | --- |
| Save, edit, folders, search, ratings, quick trip plan, end-time warnings | Yes | Yes |
| Directions, with a route line and turn-by-turn steps | Opens Google Maps | Yes, on the map in the app |
| Search for places near you | Opens Google Maps | Yes, on the map in the app |
| Street map that shows where you are | No, Claude blocks location | Yes |
| Share to MeMo Note from Instagram and other apps | No | Yes, saved in one tap: Android and Windows after installing it, iPhone with a small shortcut |
| Name and summarize a post from its caption | With AI | Yes, with simple rules. Instagram does not let websites read a caption from the link alone |
| Vote with friends | Yes, live | Yes, by link: friends need no account, and send their votes back as a link |
| AI, same saves on all devices | Yes | No |

Saves do not move between the two versions.

## Put it on its own website

GitHub Pages hosts it for free. On a free GitHub account the repository must be public, which means anyone can read the code. Your saves are never in the code.

The website sends the area you search in to OpenStreetMap, and your exact start and end points when you ask for directions.

1. In the repository, open **Settings**, scroll to **Danger Zone**, and change the visibility to public.
2. Open **Settings > Pages**. Under **Branch**, choose `main` and `/docs`, then press **Save**.
3. Wait a few minutes. The address appears at the top of that page.

On your phone, open that address and tap **Share to MeMo Note from Instagram and other apps** for the last steps.

## The code

The app is `docs/index.html`: styles at the top, then the page, then the script. The other files in `docs` are only used by the website version: the icons, `manifest.webmanifest` (installing and sharing), `sw.js` (opening without internet) and `vendor` (the [Leaflet](https://leafletjs.com) map library).

The saved-data names that start with `stash-` come from the first prototype. Leave them as they are, or older saves will not load.

Maps, place search and directions come from OpenStreetMap's free servers, which are meant for small projects. Read the [search rules](https://operations.osmfoundation.org/policies/nominatim/), [map rules](https://operations.osmfoundation.org/policies/tiles/) and [directions rules](https://routing.openstreetmap.de/about.html) before many people use the app: at most one search and one route a second for all users together, no search-as-you-type, and the OpenStreetMap credit must stay on the map. A bigger launch needs a paid map service.
