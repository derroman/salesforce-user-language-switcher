# <img src="public/icons/icon_48.png" width="45" align="left"> Salesforce User Language Switcher

This little Google Chrome extension helps Salesforce users to switch their current user language with a single click.

**[Install it from the Chrome Web Store](https://chromewebstore.google.com/detail/salesforce-user-language/eibbnodeofbegdecjhomdblocokifman)**

![The extension lists the available languages on top of the current Salesforce page](images/switch-languages.png)

Working with customers who use their orgs in multiple languages is always tricky and time-consuming when it comes to translations and testing them.
In the current version of Salesforce you need 6+ clicks to change your own user language in your personal settings.
And even worse, as the settings page does not open in a separate tab, you might lose your current context. Annoying...

And as we are developers and therefore love to make our lives easier, we've developed this little Google Chrome extension.

## Features

- Lists all languages available in your Salesforce org
- Switch to any of them with a single click
- The page reloads automatically, so you see the result right away

## Screenshots

![The same Salesforce page in French, German and Japanese](images/test-translations.png)

## Remarks

- Switching to some languages might take a moment to refresh the page, e.g. "Chinese (Traditional)"
- This extension only works in Salesforce Lightning (who uses Classic these days, anyway...)

## Run from source

You need Node.js 22.15 or newer.

```bash
npm ci
npm run release
```

Then open `chrome://extensions`, enable Developer mode, choose "Load unpacked" and select the `build` directory.

## Privacy

This extension talks to your own Salesforce instance and to nothing else. It uses the session cookie of your Salesforce login to query the available languages and to change your own language setting, and it stores nothing in your browser. There are no servers of ours, no analytics and no tracking.

The full privacy policy is available in [English](privacy-policy/privacy-policy.en.md) and in [German](privacy-policy/datenschutzerklaerung.de.md).

## Contribution

Suggestions and pull requests are highly welcome.

## License

Copyright (C) Anthelion Impact GmbH

This project is licensed under the GNU General Public License v3.0 only, see [LICENSE](LICENSE).
Third-party components keep their own licenses, see [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

---

This project was bootstrapped with [Chrome Extension CLI](https://github.com/dutiyesh/chrome-extension-cli)
