---
title: "Formatting Guide"
sidebar_position: 1
description: "An example page showing every kind of formatting you can use on the wiki. Copy what you need."
---

This page is a **cheat sheet for editors**. Each section shows how something looks on the site, followed by a grey box with the text you type to get it. To use one, copy the text from the grey box and paste it into the page you are editing.

::note
This page is only an example. Nothing here is real server information, so the made-up names (such as "Mystic Dagger" and "Britain Bank") are just placeholders.
::

## Headings

Use `##` for main sections and `###` or `####` for smaller parts inside them. Don't use a single `#`, because the page title is already the top heading. Headings automatically appear in the "On this page" list on the right.

### A smaller heading

#### An even smaller heading

````md
## Main section
### Smaller heading
#### Even smaller heading
````

## Text styles

Normal text, **bold text**, *italic text*, ***bold and italic***, ~~crossed out text~~ and `inline code` for commands, item names or skill values. Put two spaces at the end of a line, or leave a blank line, to start a new paragraph.

Press :kbd{value="Ctrl"} + :kbd{value="Shift"} + :kbd{value="A"} to show keyboard keys.

````md
Normal text, **bold text**, *italic text*, ***bold and italic***,
~~crossed out text~~ and `inline code`.

Press :kbd{value="Ctrl"} + :kbd{value="Shift"} + :kbd{value="A"} to show keyboard keys.
````

## Bullet lists

- A bullet point
- Another bullet point
  - A sub-point, indented by two spaces
  - Another sub-point
    - Going even deeper, indented by four spaces
- Back to the top level

````md
- A bullet point
- Another bullet point
  - A sub-point, indented by two spaces
  - Another sub-point
    - Going even deeper, indented by four spaces
- Back to the top level
````

## Numbered lists

1. First step
2. Second step
   1. A sub-step, indented by three spaces
   2. Another sub-step
3. Third step
   - Bullets can sit inside numbered lists too

````md
1. First step
2. Second step
   1. A sub-step, indented by three spaces
   2. Another sub-step
3. Third step
   - Bullets can sit inside numbered lists too
````

## Checklists

- [x] A finished item
- [x] Another finished item
- [ ] Something still to do

````md
- [x] A finished item
- [x] Another finished item
- [ ] Something still to do
````

## Links

- A link to another wiki page: [Rules](/server/rules)
- A link to a specific section of a page: [Rules page, further down](/server/rules#heading-name)
- A link to a website: [Ultima Online](https://uo.com)

Use a path starting with `/` for pages on this wiki. The path is the page's web address, without the `.md`. For example, `skills/anatomy.md` becomes `/skills/anatomy`.

````md
- [Rules](/server/rules)
- [Rules page, further down](/server/rules#heading-name)
- [Ultima Online](https://uo.com)
````

## Notes and warnings

There are four coloured boxes. Pick the one that fits.

::note
**Note.** Extra information that is good to know.
::

::tip
**Tip.** A helpful suggestion or shortcut.
::

::warning
**Warning.** Something that could cause a problem if ignored.
::

::caution
**Caution.** Something dangerous, such as losing items or breaking a rule.
::

````md
::note
**Note.** Extra information that is good to know.
::

::tip
**Tip.** A helpful suggestion or shortcut.
::

::warning
**Warning.** Something that could cause a problem if ignored.
::

::caution
**Caution.** Something dangerous, such as losing items or breaking a rule.
::
````

### A clickable callout

A callout can have its own icon and link to another page. This is handy for pointing readers to the most important thing.

::callout{icon="i-lucide-scroll-text" color="warning" to="/server/rules"}
**Read the Rules first.** Clicking this box opens the Rules page.
::

````md
::callout{icon="i-lucide-scroll-text" color="warning" to="/server/rules"}
**Read the Rules first.** Clicking this box opens the Rules page.
::
````

The `color` can be `primary`, `info`, `success`, `warning` or `error`.

## Quotes

> "A quote, a rule taken word for word, or something an NPC says."
>
> A second paragraph in the same quote.

````md
> "A quote, a rule taken word for word, or something an NPC says."
>
> A second paragraph in the same quote.
````

## Tables

| Skill | Required | Notes |
| --- | :---: | --- |
| Blacksmithing | 60.0 | Needs a forge nearby |
| Tailoring | 45.0 | |
| Magery | 100.0 | Also needs a spellbook |

The `:---:` in the second row centres that column. Use `---:` to align it to the right. The columns don't have to line up in the file; they only need `|` between the cells.

````md
| Skill | Required | Notes |
| --- | :---: | --- |
| Blacksmithing | 60.0 | Needs a forge nearby |
| Tailoring | 45.0 | |
| Magery | 100.0 | Also needs a spellbook |
````

## Images

Upload the picture to `public/images` first (see **Adding images** in the [README](https://github.com/In-Mani-Ylem/wiki#adding-images)), then refer to it like this. The text in the square brackets describes the picture for readers who can't see it.

````md
![Map of Despise, level 1](/images/dungeons-despise-level-1.png)
````

## YouTube videos

Paste a video block where you want it to appear (see **Adding YouTube videos** in the [README](https://github.com/In-Mani-Ylem/wiki#adding-youtube-videos)). The site shows the thumbnail, and the video plays when a reader presses play. The title is shown on the card and read out for readers who can't see it. The sentence underneath is the caption.

::youtube{video-id="35SKawn2SDI" title="Ultima Online Retrospective | The Last Hurrah"}
YouTuber Majuular played on this shard for his popular Ultima Online retrospective.
::

````md
::youtube{video-id="35SKawn2SDI" title="Ultima Online Retrospective | The Last Hurrah"}
YouTuber Majuular played on this shard for his popular Ultima Online retrospective.
::
````

## Code and commands

Use three backticks for a block of text that must be shown exactly as typed, such as a command or a config file.

```txt
[add item mysticdagger
[set hue 1150
```

````md
```txt
[add item mysticdagger
[set hue 1150
```
````

## Tabs

Tabs are useful when the same thing has several variants, for example a different answer for each class.

::tabs
  :::tabs-item{label="Warrior" icon="i-lucide-sword"}
  Warriors want high **Tactics**, **Anatomy** and a good weapon skill.
  :::

  :::tabs-item{label="Mage" icon="i-lucide-wand-sparkles"}
  Mages want high **Magery**, **Evaluating Intelligence** and **Meditation**.
  :::
::

````md
::tabs
  :::tabs-item{label="Warrior" icon="i-lucide-sword"}
  Warriors want high **Tactics**, **Anatomy** and a good weapon skill.
  :::

  :::tabs-item{label="Mage" icon="i-lucide-wand-sparkles"}
  Mages want high **Magery**, **Evaluating Intelligence** and **Meditation**.
  :::
::
````

## Collapsible sections

Use these to hide long or optional detail, such as a FAQ or a big list.

::accordion
  :::accordion-item{label="Where is the bank?" icon="i-lucide-circle-help"}
  In every major town. Say "bank" near a banker to open your box.
  :::

  :::accordion-item{label="Can I trade items?" icon="i-lucide-circle-help"}
  Yes. Drag the item onto another player to open a trade window.
  :::
::

````md
::accordion
  :::accordion-item{label="Where is the bank?" icon="i-lucide-circle-help"}
  In every major town. Say "bank" near a banker to open your box.
  :::

  :::accordion-item{label="Can I trade items?" icon="i-lucide-circle-help"}
  Yes. Drag the item onto another player to open a trade window.
  :::
::
````

For a single hidden block, use `::collapsible`:

::collapsible
This text is hidden until the reader clicks to open it. It can hold **formatting**, lists and anything else.

- Item one
- Item two
::

````md
::collapsible
This text is hidden until the reader clicks to open it.

- Item one
- Item two
::
````

## Step by step guides

Steps number themselves. Each `###` heading becomes a step, and everything under it belongs to that step.

::steps{level="3"}

### Download the client

Get the installer from the Getting Started page.

### Install it

Run the installer and accept the defaults.

### Connect

Open the launcher and log in with your new account.

::

````md
::steps{level="3"}

### Download the client

Get the installer from the Getting Started page.

### Install it

Run the installer and accept the defaults.

### Connect

Open the launcher and log in with your new account.

::
````

## Cards

Cards are good for a menu of links, like the landing page. Put them in a `::card-group` to lay them out in columns.

::card-group

:::card{title="Skills" icon="i-lucide-book-open" to="/skills"}
Every skill and how to train it.
:::

:::card{title="Housing" icon="i-lucide-house" to="/gameplay/housing"}
Plots, decay and how to place a house.
:::

::

````md
::card-group

:::card{title="Skills" icon="i-lucide-book-open" to="/skills"}
Every skill and how to train it.
:::

:::card{title="Housing" icon="i-lucide-house" to="/gameplay/housing"}
Plots, decay and how to place a house.
:::

::
````

## Badges and icons

Small labels such as :badge[New]{color="success"} or :badge[Needs testing]{color="warning"} fit inside a sentence. Icons work the same way: :icon{name="i-lucide-sword"} :icon{name="i-lucide-shield"} :icon{name="i-lucide-skull"}.

Browse the available icons at [icones.js.org](https://icones.js.org/collection/lucide). Use the name with `i-lucide-` in front of it.

````md
Small labels such as :badge[New]{color="success"} or :badge[Needs testing]{color="warning"}.

Icons: :icon{name="i-lucide-sword"} :icon{name="i-lucide-shield"} :icon{name="i-lucide-skull"}.
````

## Horizontal line

Three dashes on their own line draw a dividing line. Leave a blank line above and below.

---

````md
---
````

## Things to avoid

- Don't use a single `#` heading. The page title already does that.
- Don't paste text from Word or Google Docs without checking it. Fancy quotes and odd spacing can sneak in.
- Don't use raw HTML. It is easy to get wrong, and everything above has a simpler Markdown form.
- Don't change the lines between the `---` marks at the very top of a page, except to flip `status` to `current` once you've checked a page.
