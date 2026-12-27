# 42 Days Fasting and Prayer

Open `pages/event.html` from the Event link on the home page or navigation.
The programme is included in `Jscript/prayer-data.js` in English and Yoruba.
The language choice is saved on the visitor's device when storage is available.

## Schedule

Day 1 starts at 12:00 a.m. Lagos time on 28 December 2026.
Day 42 is 7 February 2027. The page selects the current day automatically,
including when it stays open across midnight. Visitors can browse any day using
the selector or previous and next buttons. Go to today resumes the current day.
Before the start, Day 1 is available as a preview. After the end, Day 42 remains
available and the programme is marked completed.

The clock uses the visitor's device time and the Africa/Lagos time zone.
No server or daily update is required.

## Publish with GitHub Pages

Put the contents of this folder, including all assets and JavaScript files, at
the root of your GitHub Pages publishing branch or publishing folder. In the
repository's Settings, open Pages, select deployment from a branch, and choose
the branch and folder containing `index.html`. Save and wait for Pages to publish.
The event is available at the site's `pages/event.html` path.

Publish once for the full programme. A new push is only needed when you change
the content or design. Keep the `Jscript` and `css` folders alongside
`index.html` and `pages`. The prayer text was extracted from the supplied PDFs, so review
Yoruba accents and line breaks against the originals before publishing.

## Contact messages on GitHub Pages

The contact form submits to FormSubmit at `christthetruth2010@gmail.com`.
GitHub Pages hosts static files and cannot send email directly. FormSubmit
processes the form and forwards messages after the recipient activates it.

Publish the site, submit the contact form once, then open the activation email
in the church inbox and follow its link. After activation, submit a second
test message and check the inbox and spam folder. The site returns visitors
to `pages/contact-success.html` after the service accepts the submission.
The form sends the visitor's name, email and message to FormSubmit for delivery.
No email delivery has been tested from this workspace.

## Gallery photos

The gallery and home media cards use photos from `Images`. Optimized copies
and the gallery list live in `Images/optimized` and `Jscript/gallery-data.js`.
When adding photos, run `work/build_gallery.py` from the project workspace
before publishing, or add optimized images and update the gallery list manually.

## Folder layout

```text
index.html
css/                 Stylesheets
Jscript/             JavaScript and programme/gallery data
pages/               Event, gallery and contact confirmation pages
Images/              Church photos and optimized copies
assets/              Logo, banners and other site assets
```
