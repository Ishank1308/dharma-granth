# Security Policy

## Supported versions

Dharma Granth is a continuously deployed website. Only the live site at [dharmagranth.dev](https://dharmagranth.dev), built from the `master` branch, and the latest release of the Android app receive security fixes. There are no older versions to patch.

## Reporting a vulnerability

Please do not open a public issue for security problems.

Report privately through GitHub: open the repository's **Security** tab and choose **Report a vulnerability** ([direct link](https://github.com/Ishank1308/dharma-granth/security/advisories/new)).

Include:

- what you found and where (URL, file or app screen)
- steps to reproduce it
- the impact you expect

You can expect an acknowledgement within 7 days. If the report is confirmed, we will fix it, deploy the fix and credit you in the advisory unless you prefer not to be named.

## Scope

In scope:

- the website and its response headers (CSP, HSTS, caching)
- the Android app in `mobile/`
- this repository, including GitHub Actions workflows and any committed credentials

Out of scope:

- the content of the scriptures and translations (please open a normal issue for corrections)
- denial-of-service or load testing against the live site
- third-party services such as Cloudflare and GitHub themselves

## Privacy

The site has no accounts and stores reading and practice data only in your browser. If you find any way that data leaves the device, please report it as a vulnerability.
