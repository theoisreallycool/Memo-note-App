# MeMo Note

MeMo Note keeps the places you find on social media in one spot, so you can use them when you travel. It is a web app for now. A phone app comes later.

## Open it

- **In Claude:** open [MeMo Note on claude.ai](https://claude.ai/artifact/6oftvGYRVeFpYgw4pHHY94) while signed in. This version has AI, syncing and group sharing.
- **As its own website:** see the steps below. This version has the real map and can receive shares from other apps.

| Feature | In Claude | Own website |
| --- | --- | --- |
| Save, edit, folders, search, ratings, quick trip plan, end-time warnings | Yes | Yes |
| Directions to a place | Yes, opens Google Maps | Yes, opens Google Maps |
| Search for places near you | Opens Google Maps | Yes, on the map in the app |
| Street map that shows where you are | No, Claude blocks location | Yes |
| Share to MeMo Note from Instagram and other apps | No | Yes: Android after installing it, iPhone with a small shortcut |
| AI, same saves on all devices, group voting | Yes | No |

Saves do not move between the two versions.

## Put it on its own website

GitHub Pages hosts it for free. On a free GitHub account the repository must be public, which means anyone can read the code. Your saves are never in the code.

1. Merge the open pull request.
2. In the repository, open **Settings**, scroll to **Danger Zone**, and change the visibility to public.
3. Open **Settings > Pages**. Under **Branch**, choose `main` and `/docs`, then press **Save**.
4. Wait a few minutes. The address appears at the top of that page.

On your phone, open that address and tap **Share to MeMo Note from Instagram and other apps** for the last steps.

## The code

The app is `docs/index.html`: styles at the top, then the page, then the script. The other files in `docs` are only used by the website version: the icons, `manifest.webmanifest` (installing and sharing), `sw.js` (opening without internet) and `vendor` (the [Leaflet](https://leafletjs.com) map library).

The saved-data names that start with `stash-` come from the first prototype. Leave them as they are, or older saves will not load.

Maps and place search come from OpenStreetMap's free servers, which are meant for small projects. Read the [search rules](https://operations.osmfoundation.org/policies/nominatim/) and [map rules](https://operations.osmfoundation.org/policies/tiles/) before many people use the app: at most one search a second for all users together, no search-as-you-type, and the OpenStreetMap credit must stay on the map. A bigger launch needs a paid map service.
