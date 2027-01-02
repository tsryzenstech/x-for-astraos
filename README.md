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

On a phone with astraOS it is not the site but an app of its own, drawn by astraOS (`app/phone`): "For you" and "Following"; posts with
pictures, films, quotes, link cards, votes and articles; a post with what it answers and what people say to it; profiles with posts,
replies, pictures and likes; search with trends, people and pictures; notices; bookmarks; liking, reposting, quoting, following,
writing, answering and deleting. Since 1.2.

One signs in on the page of X itself, within the app, which never sees the password. A quiet page of X then asks its own server, in
the way that page does it for itself, when one opens or presses something and not otherwise (`app/phone/start.js` hears the answers,
`app/phone/page.js` reads them). Nothing of what X uses against programs is imitated or got around: where the page does not give an
answer, its own page opens. Messages, posting pictures, films and votes, lists, communities, Spaces, blocking, reporting and the
settings of the account are pages of X within the app. Advertising among the posts is marked and stays.

**Know this before you use it:** the terms of X do not provide for such an app, and X may limit an account that uses one.

## Links

Somebody sends a link to x.com or twitter.com in another app of astraOS: it opens here, at that post, profile or search.

## Building

    bash pack.sh OUT.apkg KEY

makes the package with the tool `apkg` of astraOS. There is nothing to compile.

## Licence

GNU GPL, version 3 or later. The icon belongs to X Corp. and is not covered by it.
