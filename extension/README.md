# MeMo Note for Chrome

Adds a MeMo Note button to Chrome. Press it on a post, a restaurant's page or any other page, and the [MeMo Note website](https://theoisreallycool.github.io/Memo-note-App/) opens and saves it with its name, caption and link.

## Install it

1. Download the zip file and unzip it. On Windows, right-click it and choose **Extract All**.
2. Open `chrome://extensions` in Chrome.
3. Turn on **Developer mode** in the top right corner.
4. Press **Load unpacked** and choose the unzipped `memo-note-extension` folder, the one with `manifest.json` in it.
5. Press the puzzle piece next to the address bar, then the pin next to MeMo Note.

Keep the folder where it is. If you move or delete it, the extension stops working.

## Use it

- **Save a page or post:** press the MeMo Note button, or Alt+Shift+M. In an Instagram feed, it saves the post that fills most of the screen.
- **Save some text:** select it, right-click, and choose **Save this text to MeMo Note**.
- **Save a link:** right-click it and choose **Save this link to MeMo Note**.

## What it can see

It can read a page only when you press the button, use the shortcut or choose its right-click option. It then puts the title, caption and link in the address of the MeMo Note website. It stores nothing itself.

## The code

- `manifest.json` tells Chrome the name, icons and permissions.
- `background.js` reads the page and opens the website. If the website moves, change `SITE` at the top.

After changing a file, press the reload arrow on the MeMo Note card in `chrome://extensions`.
