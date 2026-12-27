# Hide YouTube Live Chat by Default

**Script:** `efem360-YouTube-Canli-Sohbeti-Varsayilan-Olarak-Gizle.js`  
**Platform:** YouTube

## Problem addressed

The live-chat panel can take up screen space whenever a live stream is opened.

## What it changes on the platform

Starts YouTube live streams with chat hidden by default and attempts to preserve the hidden state during navigation.

## How it works

Checks the chat component at startup and reapplies the hidden state when YouTube creates the dynamic chat area.

## How to use

Open a live-stream page. Chat is hidden automatically; you can reopen it using YouTube's own controls.

## Scope and limitations

Embedded player pages are excluded. Changes to YouTube's chat component or initialization behavior can affect automatic hiding.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Canli-Sohbeti-Varsayilan-Olarak-Gizle.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./efem360-YouTube-Canli-Sohbeti-Varsayilan-Olarak-Gizle.js)
