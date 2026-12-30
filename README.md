# Crypto Data Catalog (public edition)

Where crypto data comes from, explained in five layers, in English and Korean.
Parts marked 🔒 rely on licensed or confidential material and are left out.

The site is plain HTML, CSS and JavaScript in `site/`. It has no database.

| Path | What it is |
|---|---|
| `site/` | The pages (`site/ko/` is the Korean version) |
| `Containerfile` | Recipe for the image: nginx plus `site/` |
| `openshift/web.yaml` | Deployment, Service and Route |

## Run on any browser
https://crypto-catalog-vivek-a-nanda-dev.apps.rm2.thpm.p1.openshiftapps.com/index.html


## Run on your PC

    python -m http.server 8010 --bind 127.0.0.1 --directory site

Then open http://localhost:8010

## Run as a container

    podman build -t crypto-data-catalog:0.1 .
    podman run --rm -p 127.0.0.1:8081:8080 crypto-data-catalog:0.1

Then open http://localhost:8081
