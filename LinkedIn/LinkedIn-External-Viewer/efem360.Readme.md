# LinkedIn External Viewer

**Script:** `LinkedIn-External-Viewer.js`  
**Platform:** LinkedIn

## Problem addressed

Viewing LinkedIn profiles without signing in is limited by LinkedIn's public-content and access policies.

## What it changes on the platform

Provides a page flow intended to make publicly available LinkedIn profile content easier to view without signing in.

## How it works

Observes page metadata and dynamic content areas, then adapts the viewing flow to the current page state. It does not ask for a username or password.

## How to use

Open a publicly accessible LinkedIn profile URL and follow the viewing flow presented on the page. The script does not define a separate shortcut or settings panel.

## Scope and limitations

LinkedIn sign-in, regional and public-content restrictions still apply. It does not guarantee unlimited or persistent anonymous access.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `LinkedIn-External-Viewer.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./LinkedIn-External-Viewer.js)
