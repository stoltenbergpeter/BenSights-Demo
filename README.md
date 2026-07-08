# URL Param Viewer

A tiny static web page for GitHub Pages. It reads query parameters from the URL
and displays them on the page.

## Try It Locally

Open `index.html` in a browser, then add query params to the address bar:

```text
index.html?title=Launch%20Status&name=Avery&status=Ready&items=Docs,Design,Deploy&color=teal
```

## Supported Params

- `title` or `heading`: Changes the main heading.
- `subtitle`, `message`, or `description`: Changes the intro text.
- `name`, `user`, or `visitor`: Changes the greeting.
- `status` or `state`: Changes the status card.
- `items`, `list`, or `tags`: Comma-separated list shown in the items card.
- `color` or `theme`: Use `indigo`, `teal`, `rose`, `amber`, `violet`, or `graphite`.
- Any other params are still shown in the table.

## Publish On GitHub Pages

1. Push these files to a GitHub repository.
2. In GitHub, open the repo settings.
3. Go to Pages.
4. Set the source to deploy from the `main` branch and `/root`.
5. Visit the Pages URL and add query params after it.

Example:

```text
https://yourname.github.io/your-repo/?name=Sam&status=Online
```
