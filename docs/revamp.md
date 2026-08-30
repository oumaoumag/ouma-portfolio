Today 9:46 AM
portfolioimage.md
File
help me come up with viual mockups for my portfolio, create a moodboard, visual guide board for the entire design

Absolutely. And after looking at the actual portfolio code, I would strongly recommend improving the CMS rather than continuing to edit the React components manually.

The good news is: you already have the beginnings of a CMS. It can authenticate, update/delete records, reorder content, and upload images. The problem is that the CMS doesn't yet control enough of the actual portfolio.

Right now, for example, the About content is still rendered from a JavaScript AboutContent object, while the projects page is fetching repositories from GitHub.

What I would turn your CMS into

Instead of an admin page that basically manages "projects/events", make it a Portfolio Control Center.

Something like:

┌─────────────────────────────────────────────────────────┐
│ OUMA²  /  PORTFOLIO CMS                         Logout  │
├──────────────┬──────────────────────────────────────────┤
│              │                                          │
│  Dashboard   │  Portfolio Overview                      │
│              │                                          │
│  ◉ Homepage  │  ┌────────┐ ┌────────┐ ┌────────┐       │
│  ◉ About     │  │Projects│ │ Photos │ │ Articles│      │
│  ◉ Work      │  │  12    │ │  48    │ │   7    │       │
│  ◉ Film      │  └────────┘ └────────┘ └────────┘       │
│  ◉ Photo     │                                          │
│  ◉ Design    │  Drafts        Published                 │
│  ◉ Writing   │     3              24                    │
│  ◉ Speaking  │                                          │
│  ◉ Ventures  │  Recent Activity                         │
│  ◉ Contact   │  • Updated GreenLedger                   │
│              │  • Added Paradigm of Liberation           │
│  ─────────   │  • Changed hero headline                 │
│              │                                          │
│  Media       │                                          │
│  Settings    │                                          │
└──────────────┴──────────────────────────────────────────┘

And then every major part of the public website becomes editable.

1. Homepage CMS

This should be the first thing you build.

Hero editor
HOMEPAGE
────────────────────────────────────

Eyebrow
[KISUMU, KENYA · WORKING ACROSS AFRICA]

Name
[Ouma Godwin]

Primary Title
[Pan-African Founder]

Secondary Title
[Creative Technologist · Filmmaker]

Description
[I build technology, stories, and institutions
at the intersection of African culture and
creative innovation.]

Location
[Kisumu, Kenya · Working across Africa]

CTA 1
[View My Work]

CTA 1 Link
[#projects]

CTA 2
[Download CV]

Hero Image
[ Upload Image ]

Identity Tags

[Founder] [Creative Technologist] [Filmmaker]
[Art Director] [Web3] [Photographer]
[Writer] [Builder]

        [+ Add Tag]

             [ SAVE CHANGES ]

That means you will never again need to open HeroSection.jsx just to change your headline.

Your current hero already has the portrait, metrics and social links hardcoded into the component, so these should become CMS fields.

2. About CMS

This is particularly important because your new positioning requires a substantial rewrite.

I'd make it:

ABOUT
──────────────────────────────

Section Label
[ABOUT ME]

Headline
[Who I Am]

Introduction
[I'm a creative technologist working across...]

Philosophy
[My practice sits at the intersection...]

Long Description
[...]

Download CV
[ /Ouma_Godwin_Resume.pdf ]

──────────────────────────────
CAPABILITIES

Creative Practice

[Art Direction]
[Cinematography]
[Photography]
[Visual Storytelling]
[Production Design]

Technology

[Go]
[Rust]
[JavaScript]
[React]
[Blockchain]

Creative Technology

[AI]
[Creative Coding]
[Web3]
[Digital Experiences]

Institutional & Community

[Community Building]
[Event Production]
[Curriculum Development]
[Civic Technology]

              [+ Add Capability]

Your current About component already has tabs and statistics, which makes this a natural evolution rather than a complete rewrite.

3. Work CMS

This is where I'd make the biggest improvement.

Instead of GitHub being the source of truth for everything, you should have your own portfolio database.

Because GreenLedger, Aten Studios, Build Afrika and Paradigm of Liberation aren't simply GitHub repositories.

Your CMS should let you create:

WORK
────────────────────────────────

+ ADD PROJECT

Project
[GreenLedger]

Slug
[greenledger]

Category
[Technology ▼]

Project Type
[Case Study ▼]

Status
[Published ▼]

Featured
[✓]

Year
[2026]

Role
[Founder · Product Architect]

Short Description
[Blockchain AgriTech platform...]

Long Description
[...]

Cover Image
[Upload]

Gallery
[+ Add Images]

Tags
[Blockchain] [AgriTech] [EUDR]

Technology
[Solidity] [Go] [React]

External Links

Website [................]
GitHub  [................]

Order
[01]

                    SAVE

And importantly:

Categories
Film
Photography
Art Direction
Technology
Design
Writing
Community

Those become your public filters.

Your existing project implementation already has tag-based filtering, so the conceptual foundation is there.

4. Case Study Builder

This is something I strongly recommend.

Don't restrict a project to:

title + description + image + URL.

Give projects a flexible case-study structure.

For example:

GREENLEDGER
────────────────────────

Hero

Project Overview

The Problem

The Idea

My Role

The System

Architecture
[image]

Technology

Impact

Process

Gallery

Results

Links

Related Projects

Then GreenLedger can have a serious editorial case study instead of looking like another GitHub project.

The same CMS can create a completely different case study for a film.

5. Film CMS

Your portfolio is becoming multidisciplinary, so don't force film into the same schema as software.

FILM
────────────────────

Title
[Paradigm of Liberation]

Type
[Street Documentary]

Status
[In Production]

Year
[2026]

Role
[Cinematographer · Director]

Logline
[...]

Synopsis
[...]

Credits
Director
Cinematography
Production
Art Direction
Editing

Hero Still
[Upload]

Film / Video
[URL]

Gallery
[Upload multiple]

Behind The Scenes
[Upload multiple]

Now you can manage actual productions from the CMS.

6. Photography CMS

This should essentially become a visual library.

PHOTOGRAPHY

+ NEW SERIES

Series
[Portraits — Kisumu]

Description
[...]

Cover
[Upload]

Images

┌────┐ ┌────┐ ┌────┐
│ IMG│ │ IMG│ │ IMG│
└────┘ └────┘ └────┘

Drag to reorder

This works beautifully with the visual direction you're moving toward.

7. Art Direction / Design CMS

Same principle:

DESIGN PROJECT

Title
[Project]

Discipline
[Art Direction]

Client / Production
[...]

Role
[...]

Description
[...]

Visual References
[Upload]

Final Work
[Upload]

Process
[Upload]

Year
[...]

Tags
[Production Design]
[Set Design]
[Visual Identity]
8. Writing CMS

Your existing blog is currently essentially static data in BlogsSection.jsx, including the articles and dates.

That's exactly the sort of thing that should move into the CMS.

You should have:

WRITING

+ NEW ARTICLE

Title
[Building Technology for Africa]

Slug
[building-technology-for-africa]

Category
[Africa]

Excerpt
[...]

Content
┌───────────────────────────────┐
│ Markdown / Rich Text Editor   │
│                               │
│                               │
└───────────────────────────────┘

Cover Image
[Upload]

Tags
[...]

Published
[✓]

Featured
[ ]

Publish Date
[...]

SEO Title
[...]

SEO Description
[...]

              SAVE DRAFT
              PUBLISH

Then you can finally update your writing without touching code.

9. Speaking / Community CMS

Instead of hardcoded events:

SPEAKING & COMMUNITY

+ ADD ENTRY

Title
[Kenya National AI Strategy Townhall]

Type
[Moderator ▼]

Role
[Group Session Moderator]

Date
[...]

Location
[...]

Topic
[...]

Description
[...]

Image
[...]

Link
[...]

Featured
[✓]

Your existing event API already supports fields such as role, title, date, location, topic and description.

So this is relatively straightforward.

10. Ventures / Institutions

This is a new CMS entity I would definitely add.

VENTURES & INSTITUTIONS

+ ADD

Name
[Build Afrika Initiative]

Type
[Institution]

Role
[Founder & Executive Director]

Description
[...]

Founded
[...]

Location
[Kisumu, Kenya]

Scope
[Pan-African]

Website
[...]

Logo
[...]

Hero Image
[...]

Featured
[✓]

Then:

Your three pillars

GreenLedger

Technology / AgriTech

Aten Studios KE

Creative Technology / Media

Build Afrika Initiative

Community / Institution

That becomes a major part of the portfolio's identity.

11. Global Site Settings

This is the piece people often forget.

You should be able to edit:

SITE SETTINGS

Identity

Name
Ouma Godwin

Logo
Ouma²

Location
Kisumu, Kenya

Pronouns
He/Him

Email
[...]

Social Links

GitHub
[...]

LinkedIn
[...]

X
[...]

SEO

Site Title
[...]

Meta Description
[...]

OG Image
[Upload]

Footer

Footer Text
[...]

Copyright
[...]

CV

Current CV
[Upload New CV]

So changing your LinkedIn URL doesn't require touching React code.

12. Media Library

Your existing CMS already has an upload endpoint that saves images under:

/public/images/{section}/

I'd take that much further.

Build:

MEDIA LIBRARY

Search images...

All | Photos | Film | Design | Projects

┌────────┐ ┌────────┐ ┌────────┐
│        │ │        │ │        │
│ image  │ │ image  │ │ image  │
│        │ │        │ │        │
└────────┘ └────────┘ └────────┘

Upload
Drag & Drop

Then every content editor can select an existing image instead of repeatedly uploading it.

13. Draft / Publish system

This is another major upgrade.

Every piece of content should have:

DRAFT
PUBLISHED
ARCHIVED

And ideally:

Save Draft
Preview
Publish
Unpublish
Delete

So you can redesign the entire About page without immediately changing the public website.

14. Preview before publishing

This would be extremely useful for your portfolio.

Inside the CMS:

┌──────────────────────────────────────┐
│ EDIT GREENLEDGER                     │
│                                      │
│ [Content editor]                     │
│                                      │
│             [Preview] [Save] [Publish]
└──────────────────────────────────────┘

Preview opens the actual portfolio styling with your new content.

That means your CMS becomes a genuine publishing system rather than a database editor.

The architecture I'd use

You don't need to over-engineer this.

You already have a filesystem JSON CMS:

data/
├── projects.json
├── events.json
└── ...

and API routes that read/write those files.

For a personal portfolio, I'd initially keep it simple:

data/
│
├── site.json
├── homepage.json
├── about.json
│
├── projects.json
├── case-studies.json
│
├── films.json
├── photography.json
├── design.json
│
├── articles.json
├── events.json
├── ventures.json
│
└── navigation.json

Then:

             ┌─────────────────┐
             │    ADMIN CMS    │
             └────────┬────────┘
                      │
              Authentication
                      │
              ┌───────▼───────┐
              │   CMS API     │
              └───────┬───────┘
                      │
        ┌─────────────▼─────────────┐
        │        Content Store      │
        │                           │
        │ JSON / SQLite / Postgres  │
        └─────────────┬─────────────┘
                      │
               Public Portfolio
But there's one important architectural decision

I would move toward SQLite rather than keep expanding the JSON-file system.

You already have SQLite infrastructure in the project (projects.db), so you don't need to introduce some enormous CMS stack.

For a portfolio, SQLite is more than enough.

The final CMS navigation

I'd make the admin sidebar:

OUMA² CMS

MAIN
────────────────
Dashboard

CONTENT
────────────────
Homepage
About
Work
Film
Photography
Art Direction
Writing
Speaking
Ventures

MEDIA
────────────────
Media Library

SITE
────────────────
Navigation
Site Settings
SEO

SYSTEM
────────────────
Preview Site
Activity
Admin Account

And this is what I'd build toward, rather than merely adding a few more input fields to the current admin page.

Your existing CMS already has the fundamental CRUD machinery—authenticated API routes, update/delete, reorder and uploads.

The missing layer is content modeling + a good editorial interface + connecting the public components to that content.

The result

You should eventually be able to sit at:

localhost:3000/admin

and change almost the entire portfolio without opening VS Code:

Hero → About → capabilities → metrics → projects → case studies → film → photography → design → writing → speaking → ventures → images → navigation → social links → SEO → CV.

That's the right direction for this portfolio.

And I would not build this as a generic WordPress-like CMS. Your portfolio has a very specific visual and editorial identity, so the admin interface should feel like a creative director's control room, while the underlying data model remains clean and developer-friendly.

now speak code and which file to adjust and how lets move in a sysematic manner

Yes. Let's do this systematically and code-first, not by randomly modifying components.

I inspected the current portfolio source. The important thing is that you already have a CMS foundation: section APIs, CRUD, reordering, uploads, and a SQLite database.

The problem is that the public site and CMS are not yet using one unified content model.

We're going to fix that in stages.

Phase 0 — Our target architecture

I want us to get to:

                    ┌──────────────────┐
                    │   /admin         │
                    │  Portfolio CMS   │
                    └────────┬─────────┘
                             │
                             ▼
                    ┌──────────────────┐
                    │    CMS API       │
                    │ /api/cms/*      │
                    └────────┬─────────┘
                             │
             ┌───────────────┼────────────────┐
             ▼               ▼                ▼
        site.json       content DB       media files
             │               │                │
             └───────────────┼────────────────┘
                             ▼
                    ┌──────────────────┐
                    │  PUBLIC WEBSITE  │
                    │                  │
                    │ Hero             │
                    │ About            │
                    │ Work             │
                    │ Film             │
                    │ Photography      │
                    │ Design           │
                    │ Writing          │
                    │ Speaking         │
                    │ Ventures         │
                    │ Contact          │
                    └──────────────────┘

But we should not build all of that at once.

We'll build one vertical slice first:

Homepage → CMS → API → stored content → Homepage

Once that works, we replicate the pattern.

Phase 1 — Fix the content architecture
Step 1: Create data/site.json

Create:

data/
└── site.json

Put this in it:

{
  "identity": {
    "name": "Ouma Godwin",
    "brand": "Ouma²",
    "location": "Kisumu, Kenya · Working across Africa",
    "pronouns": "he/him"
  },
  "social": {
    "github": "https://github.com/oumaoumag",
    "linkedin": "https://www.linkedin.com/in/ouma-ouma-a01716267/",
    "twitter": "https://x.com/ouma_godwin1"
  },
  "contact": {
    "email": "godwin@atenstudios.co.ke"
  },
  "footer": {
    "text": "Built in Africa."
  }
}

Don't worry about the email yet if that domain isn't live. We can leave your current email there temporarily.

Phase 2 — Homepage content

Create:

data/
├── site.json
└── homepage.json

homepage.json:

{
  "hero": {
    "eyebrow": "KISUMU, KENYA · WORKING ACROSS AFRICA",
    "name": "Ouma Godwin",
    "title": "Pan-African Founder · Creative Technologist · Filmmaker",
    "description": "I build technology, stories, and institutions at the intersection of African culture and creative innovation.",
    "location": "Kisumu, Kenya · Working across Africa",
    "primaryCta": {
      "label": "View My Work",
      "href": "#projects"
    },
    "secondaryCta": {
      "label": "Download CV",
      "href": "/Ouma_Godwin_Resume.pdf"
    },
    "image": "/images/godwin.jpeg",
    "identityTags": [
      "Founder",
      "Creative Technologist",
      "Filmmaker",
      "Art Director",
      "Web3",
      "Photographer",
      "Writer",
      "Builder"
    ]
  },
  "stats": [
    {
      "value": "3",
      "label": "Ventures Founded"
    },
    {
      "value": "500+",
      "label": "Youth Reached"
    },
    {
      "value": "4",
      "label": "Countries Active"
    }
  ]
}
Important

Those numbers are from the positioning document you gave me.

Before publishing them, we should verify that they are actually accurate. Don't put questionable metrics on a serious portfolio.

Phase 3 — Add a CMS API specifically for singleton content

Your current CMS API is designed around arrays such as:

dev-projects
web3-projects
speaking-events
...

The API currently has a whitelist of those sections.

That's not ideal for something like homepage.

We need two types of CMS content:

Collections
projects
films
articles
events
ventures

Multiple records.

Singleton documents
homepage
about
site
navigation
contact

One document.

That distinction is important.

Step 4 — Create
src/app/api/cms/content/[section]/route.js

Code:

import { NextResponse } from "next/server";
import { readFileSync, writeFileSync, existsSync } from "fs";
import { join } from "path";

const DATA_DIR = join(process.cwd(), "data");

const VALID_SECTIONS = [
  "site",
  "homepage",
  "about",
  "navigation"
];

function checkAuth(req) {
  const password = req.headers.get("x-admin-password");

  return (
    password === process.env.ADMIN_PASSWORD ||
    password === "admin123"
  );
}

export async function GET(req, { params }) {
  const { section } = params;

  if (!VALID_SECTIONS.includes(section)) {
    return NextResponse.json(
      { error: "Invalid section" },
      { status: 400 }
    );
  }

  const filePath = join(DATA_DIR, `${section}.json`);

  if (!existsSync(filePath)) {
    return NextResponse.json(
      { error: "Content not found" },
      { status: 404 }
    );
  }

  try {
    const data = JSON.parse(
      readFileSync(filePath, "utf8")
    );

    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to read content" },
      { status: 500 }
    );
  }
}

export async function PUT(req, { params }) {
  if (!checkAuth(req)) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const { section } = params;

  if (!VALID_SECTIONS.includes(section)) {
    return NextResponse.json(
      { error: "Invalid section" },
      { status: 400 }
    );
  }

  try {
    const body = await req.json();

    const filePath = join(
      DATA_DIR,
      `${section}.json`
    );

    writeFileSync(
      filePath,
      JSON.stringify(body, null, 2)
    );

    return NextResponse.json(body);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to save content" },
      { status: 500 }
    );
  }
}

Now we have:

GET /api/cms/content/homepage
PUT /api/cms/content/homepage

That is our first proper content API.

Phase 4 — Connect the homepage to the CMS

This is where the actual transformation happens.

Your current hero contains the text directly in JSX:

"Building elegant systems and interpreters with Go and Rust..."

It also hardcodes:

See My Work
Download 1-Pager

and the identity tags.

We're going to remove those hardcoded content values.

Step 5 — Modify HeroSection.jsx

At the top:

"use client";

import React, { useEffect, useState } from "react";

Then inside:

const HeroSection = () => {

add:

const [content, setContent] = useState(null);
const [loading, setLoading] = useState(true);

useEffect(() => {
  const loadContent = async () => {
    try {
      const response = await fetch(
        "/api/cms/content/homepage"
      );

      if (!response.ok) {
        throw new Error("Failed to load homepage");
      }

      const data = await response.json();

      setContent(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  loadContent();
}, []);

Then:

if (loading) {
  return null;
}

And now instead of:

Building elegant systems and interpreters with Go and Rust...

use:

{content.hero.description}

Instead of:

See My Work

use:

{content.hero.primaryCta.label}

Instead of:

Download 1-Pager

use:

{content.hero.secondaryCta.label}
Step 6 — Identity tags

Currently the component uses:

identityTags.map(...)

Change it to:

content.hero.identityTags.map((tag) => (
  <span
    key={tag}
    className="px-3 py-1 text-[10px] font-mono tracking-wider bg-surface border border-border text-bone rounded-full"
  >
    {tag}
  </span>
))

Now the CMS controls those tags.

Phase 5 — Build the actual Homepage editor

Now we go to:

src/app/admin/page.jsx

This is your existing admin interface.

We're not going to rewrite the entire file yet.

Add a new CMS section:

Homepage

The UI should eventually look like:

┌─────────────────────────────────────────────┐
│ HOMEPAGE                                    │
│                                             │
│ HERO                                        │
│                                             │
│ Eyebrow                                     │
│ ┌─────────────────────────────────────────┐ │
│ │ KISUMU, KENYA · WORKING ACROSS AFRICA │ │
│ └─────────────────────────────────────────┘ │
│                                             │
│ Name                                        │
│ ┌─────────────────────────────────────────┐ │
│ │ Ouma Godwin                             │ │
│ └─────────────────────────────────────────┘ │
│                                             │
│ Title                                       │
│ ┌─────────────────────────────────────────┐ │
│ │ Pan-African Founder · Creative...       │ │
│ └─────────────────────────────────────────┘ │
│                                             │
│ Description                                 │
│ ┌─────────────────────────────────────────┐ │
│ │ I build technology, stories...          │ │
│ │                                         │ │
│ └─────────────────────────────────────────┘ │
│                                             │
│ Primary CTA                                 │
│ [ View My Work                            ] │
│                                             │
│ Secondary CTA                               │
│ [ Download CV                             ] │
│                                             │
│ Identity Tags                               │
│ [Founder] [Creative Technologist] [+]      │
│                                             │
│             [ SAVE CHANGES ]                │
└─────────────────────────────────────────────┘
Phase 6 — Don't create a different form for everything

This is where we need to be smart.

Create reusable components:

src/app/admin/components/

├── AdminInput.jsx
├── AdminTextarea.jsx
├── AdminSelect.jsx
├── AdminToggle.jsx
├── AdminImageUpload.jsx
├── AdminTagInput.jsx
├── AdminSection.jsx
├── SaveBar.jsx
└── ContentEditor.jsx

Then:

<AdminInput
  label="Name"
  value={form.hero.name}
  onChange={(value) =>
    updateField("hero.name", value)
  }
/>

This will make the CMS dramatically easier to expand.

Phase 7 — About comes next

Once Homepage works, create:

data/about.json

Structure:

{
  "section": {
    "eyebrow": "ABOUT ME",
    "title": "Who I Am"
  },
  "introduction": "I am a creative technologist working across software engineering, film production, photography, institutional design, and Pan-African community building.",
  "philosophy": "My practice sits at the intersection of technology and culture.",
  "statement": "I build systems, institutions, and stories designed to last.",
  "capabilities": {
    "creativePractice": [
      "Art Direction",
      "Cinematography",
      "Photography",
      "Visual Storytelling",
      "Production Design"
    ],
    "technology": [
      "Go",
      "Rust",
      "JavaScript",
      "TypeScript",
      "Python",
      "React",
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "Docker",
      "Solidity",
      "Blockchain"
    ],
    "creativeTechnology": [
      "AI Image Generation",
      "AI Video",
      "Creative Coding",
      "Web3",
      "Digital Experiences"
    ],
    "institutionalCommunity": [
      "Organizational Design",
      "Pan-African Community Building",
      "Event Production",
      "Curriculum Development",
      "Civic Technology"
    ]
  }
}

Then modify:

src/app/components/AboutSection.jsx

to fetch:

fetch("/api/cms/content/about")

instead of having the About copy embedded directly inside the component.

Your current About section is already structured around AboutContent tabs, so we can preserve that UI and simply change where the data comes from.

Phase 8 — Then restructure Work

This one is slightly different because you currently have:

dev-projects
web3-projects
activist-campaigns
founder-ventures
photographer-albums
builder-projects
communities
posters
speaking-events

as CMS sections.

I don't want to immediately delete these.

Instead we'll migrate toward:

projects

with:

{
  "id": 123,
  "title": "GreenLedger",
  "slug": "greenledger",
  "category": "Technology",
  "type": "Case Study",
  "year": 2026,
  "role": "Founder · Product Architect",
  "description": "...",
  "featured": true,
  "published": true,
  "coverImage": "...",
  "tags": [
    "Blockchain",
    "AgriTech",
    "EUDR"
  ]
}

Then:

All
Film
Photography
Art Direction
Technology
Design
Writing
Community

becomes a category filter, rather than having eight unrelated database sections.

Phase 9 — Case studies

Then add:

src/app/work/[slug]/page.jsx

and:

data/case-studies/
├── greenledger.json
├── aten-studios.json
├── build-afrika.json
└── paradigm-of-liberation.json

That gives us freedom to have:

Project
   ↓
Case Study
   ↓
Hero
Problem
Idea
Process
Role
Technology
Impact
Gallery
Credits
Links

A software project and a film don't need identical fields.

Phase 10 — Media

Your existing upload endpoint is already doing this:

public/images/{section}/{filename}

We'll eventually change this into:

public/uploads/
├── projects/
├── film/
├── photography/
├── design/
├── profile/
└── general/

and build a proper media picker.

Phase 11 — Security

Do not deploy the CMS in its current authentication state.

Your API currently accepts:

password === process.env.ADMIN_PASSWORD ||
password === "admin123"

That appears in multiple routes.

We'll eventually replace that with:

/admin/login
       ↓
server-side password verification
       ↓
secure HttpOnly session cookie
       ↓
middleware
       ↓
/admin/*
       ↓
CMS API

But don't mix that refactor with the content refactor yet.

One thing at a time.

Our actual implementation order

I want you to follow this exact sequence:

PHASE 1
│
├── 1. data/site.json
├── 2. data/homepage.json
├── 3. /api/cms/content/[section]
│
└── TEST API
        ↓
PHASE 2
│
├── 4. Modify HeroSection.jsx
├── 5. Verify public homepage
│
└── TEST CONTENT FLOW
        ↓
PHASE 3
│
├── 6. Modify admin/page.jsx
├── 7. Homepage editor
├── 8. Save changes
│
└── TEST CMS → API → JSON → WEBSITE
        ↓
PHASE 4
│
├── 9. data/about.json
├── 10. About API
├── 11. AboutSection.jsx
├── 12. About CMS editor
│
└── TEST
        ↓
PHASE 5
│
├── 13. Projects schema
├── 14. Project editor
├── 15. Work page
├── 16. Categories
└── 17. Case studies
        ↓
PHASE 6
│
├── 18. Film
├── 19. Photography
├── 20. Art Direction
├── 21. Writing
├── 22. Speaking
└── 23. Ventures
        ↓
PHASE 7
│
├── 24. Media library
├── 25. Preview
├── 26. Draft/publish
└── 27. Reordering
        ↓
PHASE 8
│
├── 28. Proper authentication
├── 29. Session management
├── 30. Admin password change
└── 31. Production hardening
Most important rule

Don't start modifying 15 files.

For the first implementation, we should touch only:

data/homepage.json

src/app/api/cms/content/[section]/route.js

src/app/components/HeroSection.jsx

src/app/admin/page.jsx

And test the complete loop:

ADMIN FORM
    ↓
PUT /api/cms/content/homepage
    ↓
data/homepage.json
    ↓
GET /api/cms/content/homepage
    ↓
HeroSection
    ↓
PUBLIC WEBSITE

Once that loop works, we've established the CMS architecture. Everything else becomes an extension of the same pattern rather than a pile of custom code.

So Step 1 is not to redesign the admin page yet. Create data/homepage.json first, then we'll wire the API. After that we'll modify HeroSection.jsx, and only then build the Homepage editor in admin/page.jsx.

Yes. You noticed an important difference, and there is also a bug in the second version.

The two snippets are trying to serve different CMS models.

1. First codebase: singleton content

Your first version has:

export async function GET(req, { params }) {

and:

export async function PUT(req, { params }) {

The intended flow is:

GET /api/cms/content/homepage
        ↓
data/homepage.json
        ↓
return entire homepage object

and:

PUT /api/cms/content/homepage
        ↓
receive entire homepage object
        ↓
overwrite data/homepage.json

For example, if homepage.json contains:

{
  "hero": {
    "name": "Ouma Godwin",
    "title": "Pan-African Founder · Creative Technologist · Filmmaker"
  }
}

a PUT can replace/update that whole document.

This is what we want for:
Homepage
About
Site settings
Navigation
Contact

These are singleton documents.

There should only be one:

homepage.json
about.json
site.json
navigation.json
contact.json
2. Second codebase: collection/CRUD content

The second version has:

export async function POST(req, { params }) {

POST means:

Create a new item.

Its logic is:

const body = await req.json();

const filePath = join(DATA_DIR, `${section}.json`);

const data = JSON.parse(
  readFileSync(filePath, "utf8")
);

const newItem = {
  ...body,
  id: Date.now()
};

data.push(newItem);

writeFileSync(
  filePath,
  JSON.stringify(data, null, 2)
);

return NextResponse.json(newItem);

So it expects the JSON file to contain an array.

For example:

[
  {
    "id": 1,
    "title": "GreenLedger"
  },
  {
    "id": 2,
    "title": "MilkNet"
  }
]

Then:

POST /api/cms/content/projects

with:

{
  "title": "Aten Studios"
}

produces:

[
  {
    "id": 1,
    "title": "GreenLedger"
  },
  {
    "id": 2,
    "title": "MilkNet"
  },
  {
    "id": 123456789,
    "title": "Aten Studios"
  }
]

So POST is appropriate for things like:

Projects
Films
Photography collections
Articles
Speaking events
Ventures

These are collections.

3. The biggest difference

Think of it like this:

First API
homepage.json
     ↑
     │
     │ PUT
     │
Admin editor

You're editing the document itself.

Second API
projects.json

[
  project
  project
  project
  project
]

       ↑
       │
      POST
       │
       ↓

   Create new project

You're adding items to a collection.

4. The section you noticed is actually broken

You correctly spotted this:

const filePath = join(
  DATA_DIR,
  `${section}.json`
);

// const data = JSON.parse(readFileSync(filePath, "utf8"));

return NextResponse.json(data);

There is no data variable.

You've commented out:

const data = JSON.parse(
  readFileSync(filePath, "utf8")
);

but then you're doing:

return NextResponse.json(data);

Therefore this will throw:

ReferenceError: data is not defined

and your catch will return:

{
  "error": "Failed to read data"
}

So yes, that code needs fixing.

It should at minimum be:

const filePath = join(
  DATA_DIR,
  `${section}.json`
);

const data = JSON.parse(
  readFileSync(filePath, "utf8")
);

return NextResponse.json(data);
5. There's another mistake

You have:

const VALID_SECTIONS = [
  "site",
  "homepage",
  "about",
  "about",
  "navigation",
  "contact",
];

about appears twice:

"about",
"about",

Remove one:

const VALID_SECTIONS = [
  "site",
  "homepage",
  "about",
  "navigation",
  "contact",
];

It doesn't usually break anything because includes() doesn't care about duplicates, but it is unnecessary and indicates the list was probably being edited manually.

6. More importantly: don't use the second version as-is

Because we're building the CMS we discussed, I would not simply choose between these two files.

We need both behaviors.

Our API needs to understand:

SINGLETONS
──────────────
site
homepage
about
navigation
contact

COLLECTIONS
──────────────
projects
films
photography
design
articles
events
ventures

Then the API can behave correctly depending on the section.

7. I recommend this API design

Eventually:

/api/cms/content/homepage

GET     → retrieve homepage
PUT     → update homepage

But:

/api/cms/content/projects

GET     → retrieve all projects
POST    → create project
PUT     → update project
DELETE  → delete project

That gives us:

Homepage
GET /api/cms/content/homepage
PUT /api/cms/content/homepage
About
GET /api/cms/content/about
PUT /api/cms/content/about
Projects
GET /api/cms/content/projects
POST /api/cms/content/projects
PUT /api/cms/content/projects
DELETE /api/cms/content/projects

This distinction is fundamental to the CMS architecture.

8. One more thing: your current params syntax

Depending on your Next.js version, this:

export async function GET(req, { params }) {
  const { section } = params;
}

may also need to be:

export async function GET(req, { params }) {
  const { section } = await params;
}

if you're on the newer App Router behavior where route params are asynchronous.

So before we blindly rewrite the API, we should establish exactly which Next.js version your project is using.

9. What I want you to do right now

Don't change the second API further yet.

Use the first version as our starting point, because it correctly establishes the singleton model we need for the first vertical slice.

Make sure it is exactly:

import { NextResponse } from "next/server";
import {
  readFileSync,
  writeFileSync,
  existsSync
} from "fs";
import { join } from "path";

const DATA_DIR = join(process.cwd(), "data");

const VALID_SECTIONS = [
  "site",
  "homepage",
  "about",
  "navigation",
  "contact"
];

function checkAuth(req) {
  const password = req.headers.get("x-admin-password");

  return password === process.env.ADMIN_PASSWORD;
}

export async function GET(req, { params }) {
  const { section } = params;

  if (!VALID_SECTIONS.includes(section)) {
    return NextResponse.json(
      { error: "Invalid section" },
      { status: 400 }
    );
  }

  const filePath = join(
    DATA_DIR,
    `${section}.json`
  );

  if (!existsSync(filePath)) {
    return NextResponse.json(
      { error: "Content not found" },
      { status: 404 }
    );
  }

  try {
    const data = JSON.parse(
      readFileSync(filePath, "utf8")
    );

    return NextResponse.json(data);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to read content" },
      { status: 500 }
    );
  }
}

export async function PUT(req, { params }) {
  if (!checkAuth(req)) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const { section } = params;

  if (!VALID_SECTIONS.includes(section)) {
    return NextResponse.json(
      { error: "Invalid section" },
      { status: 400 }
    );
  }

  try {
    const body = await req.json();

    const filePath = join(
      DATA_DIR,
      `${section}.json`
    );

    writeFileSync(
      filePath,
      JSON.stringify(body, null, 2)
    );

    return NextResponse.json(body);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to save content" },
      { status: 500 }
    );
  }
}

Then we'll test:

GET /api/cms/content/homepage

before touching the admin UI.

That's important. We don't want to build an admin form on top of an API we haven't verified.

Once that endpoint returns your homepage.json, our next step is HeroSection.jsx, then we'll build the Homepage editor. After that we tackle About. This keeps the migration controlled rather than turning the whole CMS into a debugging exercise.

how to test the endpoint

Yes. Let's test only the GET endpoint first. Don't touch the admin UI yet.

Assuming your route is:

src/app/api/cms/content/[section]/route.js

and you have:

data/homepage.json
1. Start your Next.js server

From the project root:

npm run dev

You should get something like:

Local: http://localhost:3000
2. Test it directly in the browser

Open:

http://localhost:3000/api/cms/content/homepage

Because GET doesn't require authentication in the code we wrote, the browser can call it directly.

If everything works

You should see the contents of:

data/homepage.json

For example:

{
  "hero": {
    "eyebrow": "KISUMU, KENYA · WORKING ACROSS AFRICA",
    "name": "Ouma Godwin",
    "title": "Pan-African Founder · Creative Technologist · Filmmaker",
    "description": "I build technology, stories, and institutions at the intersection of African culture and creative innovation."
  }
}

That's our first successful test.

3. Test using curl

You can also use your terminal.

Linux / macOS / Git Bash
curl http://localhost:3000/api/cms/content/homepage
Windows PowerShell
Invoke-RestMethod http://localhost:3000/api/cms/content/homepage

You should get the JSON back.

4. If you get Content not found

For example:

{
  "error": "Content not found"
}

check that your project actually has:

your-project/
├── data/
│   ├── homepage.json
│   ├── site.json
│   └── ...
├── src/
│   └── app/
│       └── api/
│           └── cms/
│               └── content/
│                   └── [section]/
│                       └── route.js
└── package.json

The important thing is that:

data/homepage.json

is at the project root, because the API does:

const DATA_DIR = join(process.cwd(), "data");
5. If you get Invalid section

If you see:

{
  "error": "Invalid section"
}

make sure the URL is:

/api/cms/content/homepage

and that your array contains:

const VALID_SECTIONS = [
  "site",
  "homepage",
  "about",
  "navigation",
  "contact"
];

For example, this:

/api/cms/content/Homepage

would not work because Homepage and homepage are different strings.

6. If you get Failed to read content

Look at your terminal where npm run dev is running.

Because we added:

console.error(error);

you should see the actual error.

A common problem would be invalid JSON.

For example, this is invalid:

{
  "name": "Ouma Godwin",
  "title": "Creative Technologist",
}

Notice the comma after "Creative Technologist".

It needs to be:

{
  "name": "Ouma Godwin",
  "title": "Creative Technologist"
}
7. Test the other sections

Once homepage works, test:

http://localhost:3000/api/cms/content/site

then:

http://localhost:3000/api/cms/content/about

then:

http://localhost:3000/api/cms/content/navigation

then:

http://localhost:3000/api/cms/content/contact

Each should return the corresponding JSON file.

8. Then test PUT

Don't do this until GET works.

Once GET works, we'll test whether the CMS can actually save content.

For example:

curl -X PUT http://localhost:3000/api/cms/content/homepage \
  -H "Content-Type: application/json" \
  -H "x-admin-password: YOUR_ADMIN_PASSWORD" \
  -d '{"hero":{"name":"Ouma Godwin"}}'

But don't run that yet, because it would replace your entire homepage.json with only:

{
  "hero": {
    "name": "Ouma Godwin"
  }
}

For now, just test:

GET /api/cms/content/homepage
The checkpoint we're looking for
Browser
   ↓
http://localhost:3000/api/cms/content/homepage
   ↓
route.js
   ↓
data/homepage.json
   ↓
JSON response

Tell me exactly what you get when you open that URL — either the JSON response or the error message — and we'll take the next step from there.

here is the feedbck -{

- Failed to load resource: the server responded with a status of 405 (Method Not Allowed)


> ouma-portfolio@0.1.0 dev
> next dev

   ▲ Next.js 15.5.24
   - Local:        http://localhost:3000
   - Network:      http://192.168.1.165:3000
   - Environments: .env.local

 ✓ Starting...
 ✓ Ready in 4.4s
 ○ Compiling / ...
 ✓ Compiled / in 8.4s (1319 modules)
 ✓ Compiled in 2.7s (588 modules)
 GET / 200 in 11247ms
 ○ Compiling /api/cms/[section] ...
 ✓ Compiled /api/cms/[section] in 2.2s (1350 modules)
Error: Route "/api/cms/[section]" used params.section. params should be awaited before using its properties. Learn more: https://nextjs.org/docs/messages/sync-dynamic-apis
    at GET (src/app/api/cms/[section]/route.js:21:11)
  19 |
  20 | export async function GET(req, { params }) {
> 21 |   const { section } = params;
     |           ^
  22 |   
  23 |   if (!VALID_SECTIONS.includes(section)) {
  24 |     return NextResponse.json({ error: "Invalid section" }, { status: 400 });
 GET /api/cms/speaking-events 400 in 4312ms
 GET /api/github 200 in 5501ms
 ○ Compiling /_not-found ...
 ✓ Compiled /_not-found in 1206ms (1355 modules)
 GET /pi/cms/content/homepage 404 in 1802ms
 ○ Compiling /api/cms/[section]/[id] ...
 ✓ Compiled /api/cms/[section]/[id] in 1438ms (1326 modules)
 GET /api/cms/content/homepage 405 in 3857ms


Good — the logs actually tell us exactly what is happening. There are two separate issues, and neither is difficult.

1. Your request is hitting the wrong route

This is the key line:

GET /api/cms/content/homepage 405

A 405 Method Not Allowed means Next.js found a route at that URL, but that route doesn't have a GET handler.

Your project currently appears to have these routes:

src/app/api/cms/[section]/route.js
src/app/api/cms/[section]/[id]/route.js

Your new route should be:

src/app/api/cms/content/[section]/route.js

But based on the logs, you likely haven't created that route yet, or there is another route structure taking precedence.

2. You also have a Next.js 15 problem

This error is explicit:

Route "/api/cms/[section]" used `params.section`.
`params` should be awaited before using its properties.

You're running:

Next.js 15.5.24

In Next 15, route params are asynchronous.

So this:

export async function GET(req, { params }) {
  const { section } = params;

needs to become:

export async function GET(req, { params }) {
  const { section } = await params;

Same thing for PUT.

Let's fix this systematically

Don't modify the existing:

src/app/api/cms/[section]/route.js

yet.

We're creating the new content API separately.

Your structure should be:

src/
└── app/
    └── api/
        └── cms/
            ├── [section]/
            │   └── route.js
            │
            ├── [section]/
            │   └── [id]/
            │       └── route.js
            │
            └── content/
                └── [section]/
                    └── route.js    ← NEW

The important part is:

/api/cms/content/homepage

maps to:

src/app/api/cms/content/[section]/route.js
Step 1 — Create the directory

Create:

src/app/api/cms/content/[section]/

Inside it create:

route.js

So you have:

src/app/api/cms/content/[section]/route.js
Step 2 — Put this code in it

Because you're on Next.js 15.5.24, I'm deliberately using:

const { section } = await params;

Use this exact version:

import { NextResponse } from "next/server";
import {
  readFileSync,
  writeFileSync,
  existsSync,
} from "fs";
import { join } from "path";

const DATA_DIR = join(process.cwd(), "data");

const VALID_SECTIONS = [
  "site",
  "homepage",
  "about",
  "navigation",
  "contact",
];

function checkAuth(req) {
  const password = req.headers.get("x-admin-password");

  return password === process.env.ADMIN_PASSWORD;
}

export async function GET(req, { params }) {
  const { section } = await params;

  if (!VALID_SECTIONS.includes(section)) {
    return NextResponse.json(
      { error: "Invalid section" },
      { status: 400 }
    );
  }

  const filePath = join(
    DATA_DIR,
    `${section}.json`
  );

  if (!existsSync(filePath)) {
    return NextResponse.json(
      { error: "Content not found" },
      { status: 404 }
    );
  }

  try {
    const data = JSON.parse(
      readFileSync(filePath, "utf8")
    );

    return NextResponse.json(data);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to read content" },
      { status: 500 }
    );
  }
}

export async function PUT(req, { params }) {
  if (!checkAuth(req)) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const { section } = await params;

  if (!VALID_SECTIONS.includes(section)) {
    return NextResponse.json(
      { error: "Invalid section" },
      { status: 400 }
    );
  }

  try {
    const body = await req.json();

    const filePath = join(
      DATA_DIR,
      `${section}.json`
    );

    writeFileSync(
      filePath,
      JSON.stringify(body, null, 2)
    );

    return NextResponse.json(body);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { error: "Failed to save content" },
      { status: 500 }
    );
  }
}
Step 3 — Make sure homepage.json exists

At your project root:

data/homepage.json

For testing, make it extremely simple:

{
  "hero": {
    "name": "Ouma Godwin",
    "title": "Pan-African Founder · Creative Technologist · Filmmaker",
    "description": "I build technology, stories, and institutions at the intersection of African culture and creative innovation."
  }
}

Don't worry about the final content yet.

We're testing the plumbing.

Step 4 — Restart Next.js

Stop the server:

Ctrl + C

Then:

npm run dev

This matters because we're adding a new route.

Step 5 — Test the exact URL

Open:

http://localhost:3000/api/cms/content/homepage

Notice carefully:

/api/cms/content/homepage

not

/pi/cms/content/homepage

Your log shows this typo at one point:

GET /pi/cms/content/homepage 404

That's simply the wrong path.

What we expect now

You should get:

{
  "hero": {
    "name": "Ouma Godwin",
    "title": "Pan-African Founder · Creative Technologist · Filmmaker",
    "description": "I build technology, stories, and institutions at the intersection of African culture and creative innovation."
  }
}

And your terminal should show something like:

GET /api/cms/content/homepage 200
That 200 is what we're looking for.
One thing we should NOT fix yet

You also have:

GET /api/cms/speaking-events 400

and:

Route "/api/cms/[section]" used `params.section`

That's your existing CMS API.

It has the same Next.js 15 problem.

We will fix that after the new content endpoint works.

Don't mix the two problems.

Our immediate architecture is:

OLD CMS
/api/cms/[section]
        │
        └── existing projects/events/etc.
        
NEW CMS
/api/cms/content/[section]
        │
        ├── homepage
        ├── about
        ├── site
        ├── navigation
        └── contact

Once the new endpoint returns 200, we'll move to the next piece:

homepage.json
       ↓
GET /api/cms/content/homepage
       ↓
HeroSection.jsx
       ↓
PUBLIC HOMEPAGE

Do that first and send me the new terminal output, particularly whether you get:

GET /api/cms/content/homepage 200

or another error.

Ch