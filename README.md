# MeMo Note

MeMo Note keeps the places you find on social media in one spot, so you can use them when you travel. It is a web app for now. A phone app comes later.

## Open it

- **Full version:** open [MeMo Note on claude.ai](https://claude.ai/artifact/6oftvGYRVeFpYgw4pHHY94) while signed in to Claude.
- **Copy on your computer:** download this repository (green **Code** button, then **Download ZIP**), unzip it, and double-click `web/index.html`. There is nothing to install.

| Feature | In Claude | On your computer |
| --- | --- | --- |
| Save, edit, folders, search, ratings | Yes | Yes |
| Map of your saves | Yes | Yes |
| Warnings before something ends (while the app is open) | Yes | Yes |
| Quick trip plan | Yes | Yes |
| AI: fill in from a caption or screenshot, search by meaning, suggest places, plan a trip | Yes | No |
| Same saves on all your devices | Yes | No, they stay in that browser |
| Share spots and vote with friends | Yes | No |

## The code

The whole app is one file, `web/index.html`: styles at the top, then the page, then the script. Comments in the script mark each feature. After changing it, open the file in your browser and refresh.

The saved-data names that start with `stash-` come from the first prototype. Leave them as they are, or older saves will not load.
