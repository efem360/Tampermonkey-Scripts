# YouTube Public Commenter Names

Displays channel names instead of handles for visible public comments on desktop YouTube's watch page on request. This is a user-initiated, privacy-focused adaptation of Lumynous's MIT-licensed YouTube Commenter Names userscript.

## How to use

Install in a compatible current Tampermonkey version with GM_xmlhttpRequest and redirect support (build 6180+). Open a public YouTube watch page, scroll to the comments, and choose “Resolve visible public commenter names (on request)” from the Tampermonkey menu. Read and accept the notice and enter your own restricted YouTube Data API v3 key (YouTube Data API v3 enabled in your own Google project). The key is requested every run, not stored or supplied by this project. Do not use an unrestricted or shared key. A failed, unavailable, or unauthorized request leaves the original handle unchanged. Reload to restore all original handles. Up to 10 distinct visible public channel identifiers are looked up per run; repeat only if needed. This variant does not operate in YouTube Studio, Music, live chat, feeds, or private surfaces. No automatic queries or account actions.

## Privacy

With your separate explicit confirmation, this script sends only public channel IDs or handles to Google's official YouTube Data API, via anonymous GET requests. Google receives the request and your API key as a request header, not in the URL; no comment text, cookies, profile credentials or private data are sent. The script does not store keys or usage history, phone home, or run in the background. Your Google API quotas and terms apply. The browser may locally display the result; no analytics are included. No association with YouTube or Google.

## License and credits

MIT. Original work by Lumynous, adapted and maintained by Kemal Kalender (efem360). The full MIT notice is embedded in the userscript. https://gist.github.com/lumynou5/74bcbab54cd9d8fcd3c873fffbac5d3d
