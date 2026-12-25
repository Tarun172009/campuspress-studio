# CampusPress

CampusPress turns one campus announcement into LinkedIn, Instagram and WhatsApp drafts for Stride School of Business. The marketing team can review each change, edit the copy and decide when to share it.

[Open the live website](https://campuspress-studio.ayushstudy153.chatgpt.site) · [View the 57-second MP4](./CampusPress-demo.mp4)

## Try it in one minute

1. Open **Try a sample** and select **AI workshop**.
2. Select **Generate posts**. The input expands “SSB” to “Stride School of Business”.
3. Switch between the three tabs. Compare the writing style, character count and suggested posting time. Each recommendation includes a reason.
4. Open **View changes** under **Brand checklist** to see the original and revised wording. For example, the studio removes “AWESOME” and changes “DM us” to “Message us”.
5. Use the pencil icon to edit a post. Select **Check & save** to apply the checks again, then **Copy post** to share it manually.

![CampusPress showing an AI workshop announcement, its LinkedIn draft, a suggested posting time and the brand checklist](./preview.jpg)

## Channel settings

| Channel | Writing style | Studio limit | Default posting time in India |
| --- | --- | ---: | --- |
| LinkedIn | Professional opening and context for alumni and professionals | 700 characters | 9:15 AM |
| Instagram | Short hook, emojis and relevant hashtags | 420 characters | 6:30 PM |
| WhatsApp | Brief group message with a clear next step and no hashtags | 300 characters | 12:30 PM |

These are editorial limits chosen for this tool. The time suggestions use audience routines and urgency cues. They do not use account analytics.

## Run locally on a Mac

The app uses HTML, CSS and JavaScript modules. It needs no API key, package install or build step. Serve the files over HTTP so the browser can load the modules.

Open Terminal in the folder containing this README. With Python 3 installed, run the following command.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local app](http://127.0.0.1:8000/) in Safari or Chrome. Press Control-C in Terminal to stop the server.

### Run the tests

With Node.js 18 or later installed, run the following command in the same folder.

```sh
node tests.mjs
```

The tests cover school name variants, channel lengths, long updates, brand corrections and posting suggestions.

## How it works

- `index.html` contains the page layout, illustrations and responsive styles.
- `app.mjs` manages input, previews, the change log, editing, copying and saved drafts.
- `compose.mjs` contains the channel templates, topic matching, name corrections, checks and time suggestions.
- `tests.mjs` runs the automated checks.

Drafting is rule-based and runs in the browser. Saved drafts stay in that browser. The app does not publish to social accounts. Review dates, names and links before posting, especially when a long update has been shortened.
