# The Useful Internet

A custom, responsive directory of digital tools and teaching resources for educators everywhere, with a special focus on Caribbean classrooms.

## Stack

- Semantic HTML
- Custom CSS design system (no framework dependency)
- Vanilla JavaScript ES modules
- Structured resource catalogue in `resources.js`
- Cloudflare Workers Static Assets for hosting and delivery
- GitHub-connected Cloudflare Workers Builds for automatic deployments

## Run locally

Because the project uses JavaScript modules, serve the folder with a local static server. For example:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Cloudflare deployment

This repository is configured for **Cloudflare Workers Static Assets** (the current recommended approach for new static sites), not Cloudflare Pages.

The `wrangler.jsonc` file tells Wrangler to deploy only the `public/` directory as static assets and to serve the custom `404.html` page for missing URLs. Keeping public files in this dedicated directory prevents repository metadata, configuration and source-control files from being uploaded as website assets.

When connecting this repository in Cloudflare Workers Builds, use:

- Worker name: `teacherspace` (must match the `name` in `wrangler.jsonc`)
- Git branch: `main`
- Root directory: `/` (repository root; leave default if already root)
- Build command: leave blank (there is no build step)
- Deploy command: `npx wrangler deploy`
- Preview builds: enable if desired; pull-request previews are useful for checking changes

Do not add a separate build output directory in the dashboard. The static asset directory is defined in `wrangler.jsonc` as `./public`.

Every push to `main` triggers a production deployment after the Git integration is connected. Preview branches can be used to review changes before merging.

## Project structure

- `public/index.html` — page structure and content
- `public/styles.css` — responsive design system and visual styling
- `public/app.js` — search, category filters, mobile navigation and resource details
- `public/resources.js` — editable directory content
- `public/favicon.svg` — site icon
- `public/404.html` — branded not-found page
- `public/_headers` — security and content policy headers
- `wrangler.jsonc` — Cloudflare Workers Static Assets configuration

## Editorial notes

Resource descriptions are concise starting points, not endorsements. Providers may change features and pricing; visitors should confirm current details on official websites. Caribbean links currently point to official regional institutions and can be expanded into a dedicated resource collection.

## Next build priorities

1. Add dedicated resource detail routes and richer resource metadata.
2. Add curated Caribbean curriculum, CSEC/CAPE and low-bandwidth collections.
3. Add a submission workflow with moderation.
4. Add analytics only if needed, with an appropriate privacy notice.
5. Add search-engine metadata and social preview artwork before launch.

## Current website experience

The public site now includes:
- **Home and searchable directory** — a growing free-first catalogue of teaching tools and classroom resources.
- **Learn & tutorials** (public/learn.html) — beginner-to-advanced learning pathways, official documentation, video tutorial libraries and professional learning links.
- **Free & open source** (public/open-source.html) — software discovery with licensing and setup caveats, including offline-capable tools.
- **Caribbean educator hub** (public/caribbean.html) — regional learning resources, CXC links, Caribbean primary sources and local teaching materials.
- **Structured catalogue** (public/resources.js) — descriptions, classroom uses, audiences, pricing, licensing, access notes and tutorial links where available.

The directory distinguishes free access from open-source software and openly licensed learning content. Licence, pricing, hosting and reuse terms can vary by product and individual resource; educators should verify current terms with the provider before adopting or redistributing materials.

## Content and editorial standards

- Prefer free and low-cost options, with particular attention to open-source and offline-capable tools.
- Link to official tutorials and provider documentation where possible; clearly identify curated third-party video resources.
- Explain setup requirements: a free software licence does not necessarily mean free hosting, devices, connectivity or technical support.
- Do not describe a product as open source solely because it is free to use.
- Review pricing, licensing, accessibility, privacy and regional relevance before featuring tools.
- Treat Caribbean curriculum and examination materials as changeable; link back to the issuing organisation for current information.


## Full LMS foundation (feature branch)

The `feature/full-lms-foundation` branch contains the first D1-backed LMS foundation:
- Worker API routes for account registration, sign-in, sign-out, current-user lookup, published course listing, enrolments, lesson progress and administrator overview.
- Passwords are derived with PBKDF2-SHA-256; session tokens are stored as SHA-256 hashes and delivered in HttpOnly, SameSite cookies.
- Learner account and dashboard pages.
- D1 migrations for the LMS data model, eight courses, forty lessons and server-graded knowledge checks.
- Expanded five-lesson pathways for Digital Confidence, H5P authoring, OBS video creation and Moodle course design.
- Practical lesson projects, course outcomes, learning objectives and official reference guides.
- Course progress and quiz attempts are designed to persist against the learner account through the Worker API.

### Before testing or deploying this branch

1. Review and apply the D1 migrations to the remote database: `npx wrangler d1 migrations list teacher_hub_d1 --remote`, then `npx wrangler d1 migrations apply teacher_hub_d1 --remote`.
2. Set the Worker variable `ADMIN_EMAILS` to the exact email address(es) that should receive administrator access. Do not leave the example placeholder in production.
3. Test registration, sign-in, sign-out, course enrolment and progress APIs against a preview deployment before merging to `main`.

This is an initial backend foundation, not yet a feature-complete LMS. Password reset, email verification, rate limiting, instructor/course-authoring workflows, certificates, assignment workflows, discussions, moderation, richer analytics and comprehensive security testing remain to be implemented. The course catalogue is still authored as version-controlled content; it is not yet an instructor-facing course builder. The expanded course migrations (`0004_expand_course_curriculum.sql` and `0005_seed_additional_teacher_courses.sql`) must be applied to the remote D1 database before the updated curriculum is released.

### Course capstones and printable toolkit
- Each of the eight courses now includes a capstone project, a four-part self-assessment rubric and a downloadable course-specific planning template.
- Printable templates cover lesson design, H5P storyboarding, video lesson planning, Moodle course mapping, responsible AI classroom agreements, digital assessment, OER attribution and low-bandwidth continuity planning.
- The course player presents the capstone on the final lesson and lets learners review rubric criteria interactively. This self-review is a learning aid; it is not yet a graded submission or a persisted LMS assessment record.
- Curated video embeds have been added to selected H5P, AI literacy and offline-learning lessons. External videos remain credited to their creators and are not presented as original The Useful Internet productions.


### Standard 1 student learning experience
- A separate child-focused experience is available at `public/standard-1.html`, with its own stylesheet, curriculum data and interactive lesson player.
- The initial learning catalogue represents all nine Ministry Standard 1 subject areas and contains 27 starter lessons, three cross-curricular missions, student-facing learning goals, explanations, examples, practice tasks, short checks for understanding, and further-practice suggestions.
- The student portal has subject search, browser text-to-speech, completion stars and progress indicators. In this first iteration, student progress is stored only in the current browser/device.
- The content is informed by the Ministry's published 2013 Standard 1 Curriculum Guides. The official guide distinguishes content, skills, dispositions, outcomes and elaborations. The initial lesson set is a curriculum-aligned starting point, not yet a verified exhaustive mapping of every outcome and elaboration in all nine subject guides.
- The Ministry's stated curriculum approach also calls for integrated thematic learning, cross-curricular literacy and numeracy, ICT infusion, assessment for learning, values including HFLE, and differentiated instruction. These are design requirements for the next content-completion pass.
- Before using the student area with real children at scale, add teacher/guardian-managed learner profiles, privacy controls, age-appropriate access and school safeguarding review. Do not enable independent child self-registration.
- Physical Education tasks require teacher/adult supervision.
- Official source: [Ministry Standard 1 Curriculum Guide (PDF)](https://wpuploadstorageaccount.blob.core.windows.net/corporate/2022/06/3-Curriculum-Guides-Std-1.pdf); [Ministry Primary Curriculum](https://www.moe.gov.tt/primary/); [Curriculum Guides](https://www.moe.gov.tt/curriculum-guides/).
