# Content guide

## Projects — `src/data/projects.js`

The archive is grouped by calendar year, newest first. There are no permanent learning phases. When a project is revisited or a new project is added, its year-based entry can be updated without changing any taxonomy.

Add projects to the `projects` array:

```js
{
  slug: 'project-slug',
  title: 'Project title',
  year: 2027,
  month: 'Mar', // optional
  summary: 'One concise, factual sentence.',
  technologies: ['C', 'Linux'],
  repository: 'https://github.com/...',
  featured: false, // set true to show on home page
  featuredOrder: 4, // optional: controls order among featured items
}
```

Use `featured: true` only for a small, manually curated subset. A new project with `featured: false` will appear in the archive only and will not lengthen the homepage.

Year provenance:
- `repository-created` means the year is based on the public GitHub repository's creation date, not necessarily the start/completion of engineering work.
- `owner-confirmed` means the project year was confirmed directly by the owner.
- `year: null` means no year has been established; these entries appear in an Undated group.

## Career — `src/data/experience.js`

Work history and education are stored separately and rendered on `/career`. The homepage does not display a career section. Its small `SYSTEMS SOFTWARE ENGINEER` label above the name links to `/career`.

## Notes

Add notebooks to `src/data/notes.js`:

```js
{
  slug: 'linux-networking',
  title: 'Linux Networking',
  category: 'Kernel',
  description: 'Notes on the Linux networking stack.',
  chapters: [
    {
      slug: 'receive-path',
      title: 'Packet receive path',
      summary: 'A short chapter summary.',
      blocks: [
        { type: 'paragraph', text: 'Paragraph text.' },
        { type: 'heading', text: 'A section heading' },
        { type: 'code', code: 'ip link show' },
        { type: 'list', items: ['First', 'Second'] },
        { type: 'quote', text: 'A quotation.' },
        { type: 'callout', text: 'A note.' }
      ]
    }
  ]
}
```

## Blog

Add posts to `src/data/blog.js` with `slug`, `title`, `date`, `summary`, `readingTime`, `tags`, and `blocks`. The block renderer supports paragraph, heading, subheading, code, quote, list, callout and image.

## Library

Add real books/references to `src/data/library.js` with `title`, `author`, `category`, and optional `status`.

## Home page

The homepage is intentionally bounded. It renders only records whose `featured` field is `true`, plus fixed-size entry points to Notes, Blog and Library. Do not remove the View All links or automatically list every content entry on the home page.


## Homepage previews and footer

The homepage preview rows for Notes, Blog and Library are fixed entry points, not auto-expanding feeds. They stay short as the archives grow. The homepage also has a large contact call-to-action and a minimal footer.

## Career navigation

`/career` is linked from the small `SYSTEMS SOFTWARE ENGINEER` label above the homepage name and is also available as a `Career` item in the top navigation. The homepage does not contain a career timeline preview.
