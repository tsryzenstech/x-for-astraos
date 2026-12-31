<img src="app/icon.png" width="96" alt="">

# X (for astraOS)

X on [astraOS](https://github.com/tnuproject/astraos): the official site, x.com/home, in a window of its
own, with **Bubble Motion**, the springs of astraOS.

> **Not affiliated with X Corp.** This is an unofficial app. X Corp. neither made, approves nor
> supports it. X, Twitter and their logos are trademarks of X Corp; they are used here only to say which service the app shows.

## What it does

- It opens x.com/home in a window that looks and moves like the others of astraOS. What is pressed gives way
  and bounces back, and menus and dialogs grow out like bubbles. With reduced motion all of that is off.
- Sign-in, cookies and history are in the folder of this app, apart from the browser.
- The address is always to be seen, so that nobody has to guess where a password goes.
- The keys for play and pause, and the player in the Control Center of astraOS, work with it.

X gives its interface for other programs only against payment for every post that is read. That is why this app shows the official site.

It adds no blocker, takes no advertising away, downloads nothing and gets around no protection: what one
sees is the site as X serves it, under its terms.

## What it is made with

- **[Firefox](https://www.mozilla.org/firefox/)** by Mozilla (Mozilla Public License 2.0) shows the site. It
  is the one that astraOS brings along; it is not changed and not part of this package. `app/bin/web` starts
  it with settings and a profile of its own. Firefox is a trademark of the Mozilla Foundation.
- `app/bin/dress.cfg`, `window.css`, `page.css` and `DressChild.sys.mjs` are the window and the springs.
- `app/src` is the part in Lyra, which starts it all and has the page "App Info".

## On phones

On a phone with astraOS it shows the official site, dressed for a phone: a bar of its own below, back by the edge, downloads and
sharing with those of the system, and sign-in and history apart from the browser. The common half of such apps is
[mobile/clients/site](https://github.com/tnuproject/astraos/tree/mobile/mobile/clients/site) of astraOS; what is special to
this one is `app/phone/src/site.lyra`.

## Building

    bash pack.sh OUT.apkg KEY

makes the package with the tool `apkg` of astraOS. There is nothing to compile.

## Licence

GNU GPL, version 3 or later. The icon belongs to X Corp. and is not covered by it.
