# Changelog of XMoto.io

The [changelog](https://xmoto.io/changelog/) of [XMoto.io](https://xmoto.io)
([source code](https://github.com/MichaelHoste/xmoto.io)): the changes that a player
can see, hear or feel, day by day since 2013, with before/after images and videos
filmed in the versions of the time.

## A change

One `.md` file per change: `<year>/<month>-<day>/<order>-<name>.md`. A name that ends
with `.image` or `.video` has something to show, next to it.

 * **Summary**: the text of the page. Friendly and short.
 * **Commits**: all the commits of the change (title, description, lines). The
   lines don't count `bin/`, `data/` and `lib/`. A change made over several days is
   on its main day; a commit can be in several changes.
 * **Image** or **Video**: what to show, from which versions, and the scenario.
   *Slider*: the two versions on top of each other, with a handle to drag.
   *Side by side*: two videos playing together, when it's the movement that changes.
   **Labels** names the two sides if they aren't "Before / After".

## Working on it

This repository lives in the folder `changelog/` of the game, which ignores it. The
scripts need it there: they read the old versions in the git history of the game.

    git clone https://github.com/MichaelHoste/xmoto.io && cd xmoto.io && yarn install
    git clone https://github.com/MichaelHoste/xmoto-changelog changelog

From the folder of the game:

    node changelog/tools/build.js                 # the page, from the .md files and tools/page.html
    node changelog/tools/record.js grass          # films the changes with this name
    node changelog/tools/record.js --draft grass  # a contact sheet, to prepare a shot
    node changelog/tools/record.js                # films everything (about 20 minutes)
    node changelog/tools/record.js --encode       # only compresses the videos again
    node server.js                                # http://localhost:3001/changelog/

Never edit `index.html`: it's built. What each image or video shows is in
`tools/shots.js`. Both versions of a comparison have the same level, size and keys (or
the same careful driver, `drive`), and the same clock. Filming needs ffmpeg and cwebp,
and the world records (`records/`, see the README of the game) for a few shots.

Each video is there twice: in AV1 (`.av1.mp4`, the lightest) and in H.264 (`.mp4`, for
the browsers that don't read AV1). The page only loads what's looked at (`page.html`),
and each file has its version in its address (`?v=`, from its content: `build.js`).

## Deployment

Apart from the game: its `deploy.sh` keeps this folder on the server.

    rsync -r --checksum --delete --progress --exclude .git --exclude .gitignore --exclude .DS_Store --exclude tools changelog/ deploy@xmoto.io:/home/deploy/apps/xmoto_io/changelog/

The rules of its cache, in the nginx of the server (the files keep their address until
they change):

    location = /changelog/index.html       { expires -1; }
    location ~ ^/changelog/.*\.(mp4|webp)$ { expires max; }
