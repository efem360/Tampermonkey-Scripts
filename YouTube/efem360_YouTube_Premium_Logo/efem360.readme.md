# YouTube Premium Logo

**Script:** `efem360-YouTube-Premium-Logo.js`  
**Platform:** YouTube

## Problem addressed

A user may prefer a Premium-style brand appearance instead of the standard YouTube logo.

## What it changes on the platform

Changes the YouTube logo SVG to a Premium-style appearance for signed-in users.

## How it works

After page load, checks the logo SVG and account/avatar state. It replaces the SVG path when signed in and skips the change when a sign-in link is detected.

## How to use

Reload YouTube while signed in. The logo is changed automatically; there is no settings panel or shortcut.

## Scope and limitations

This is a visual logo change only. It does not provide a Premium subscription, ad-free playback or Premium account features; it is skipped when signed out.

## Installation and updates

Make sure a userscript manager such as Tampermonkey is installed and enabled. Open the adjacent `efem360-YouTube-Premium-Logo.js` file and add it to your userscript manager. Updates are retrieved from the update URL in the script metadata.

[Source file](./efem360-YouTube-Premium-Logo.js)
