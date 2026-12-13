# Reader discovery and the road to 1,000 GitHub stars

The repository had 26 stars on 2026-12-13. The target is 1,000. A star is a voluntary action by a reader. Use the [public repository count](https://github.com/sungeuns/foundation-model-engineering) to measure progress separately from the work below.

## In order

- [x] Make the contents easy to scan. Group the 20 chapters by the problems readers are solving and keep existing chapter links usable.
- [x] Give every lesson a stand-alone explanation and a related lesson in both languages. Expose the same explanation and section links to crawlers.
- [x] Make search useful for a reader who knows a symptom or acronym. Let readers reach every result, return to their place and search on a phone.
- [x] Make a precise explanation easy to share. Provide stable heading links and a clear route from the repository to a useful first exercise, the topic map and the labs.
- [x] Check every lesson and indexed target, exercise keyboard, mobile and search fallbacks, and review the changes.

## Release checks for 2026-12-13

Node 24 built 230 pages under the GitHub Pages base path. The content check and 210 regression tests passed. The tests cover the six groups, 108 lesson pairs, same-language connections, quiz targets, structured summaries and section URLs. Section 18.1 gives the two evaluation metrics their own subheading in Korean and covers them in prose in English, so the index has one additional Korean heading.

In Chromium at 360 and 1280 pixels, both editions passed navigation, search, pagination, keyboard focus, empty results, a failed index request followed by a retry, and access to the directory with scripts disabled. A copied SELFWRITE link used the shared anchor and omitted an unrelated query parameter.

After pushing, check the deployment workflow for the commit. Open [the topic map](https://sungeuns.github.io/foundation-model-engineering/#topics) and [the Korean edition](https://sungeuns.github.io/foundation-model-engineering/ko/#topics), then search for `GPU OOM` and `가중치 편집`. Check the published HTML for `#overview` and the structured summary on the lesson pages.

## Follow-up measurement

At each release, record the date and public star count. When maintainer traffic data is available, compare unique visitors and referrals over equally long windows. Record which lesson was shared and where. A change in stars alone cannot identify its cause.

Use reproducible reader questions as the queue for new short articles. For an article that brings readers in, check that its worked example links to the underlying lesson and that the lesson points to the next experiment. Recheck those routes after changing a heading. Keep outreach opt-in and use the reader’s language.
