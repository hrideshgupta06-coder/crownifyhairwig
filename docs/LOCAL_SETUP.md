# Local setup guide

How to run the Crownify website on your own computer. Nothing you do here changes the live site.

## 1. Install the tools

| Tool | Version | Check it with |
| --- | --- | --- |
| [Node.js](https://nodejs.org) (includes npm) | 20.9 or newer | `node -v` |
| [Git](https://git-scm.com) | Any recent version | `git --version` |

You also need a code editor, such as [VS Code](https://code.visualstudio.com), and an internet connection.

**On Windows, use Command Prompt or Git Bash.** PowerShell often blocks `npm`. If you prefer PowerShell, type `npm.cmd` instead of `npm`.

## 2. Get the code

Skip this step if you already have the project folder.

```bash
git clone https://github.com/hrideshgupta06-coder/crownifyhairwig.git
cd crownifyhairwig
```

Run every command below from the `crownifyhairwig` folder. If you see a `package.json` file there, you are in the right place.

## 3. Install the packages

```bash
npm install
```

Do this once, and again whenever `package.json` changes. No passwords or keys are needed.

**Optional settings:** the phone number, WhatsApp number, email, social links and Google Analytics ID can be set in a file named `.env.local`. To create it, copy `.env.example` and rename the copy. The site also works without it, using the values in `data/`. Restart the site after changing it.

## 4. Start the site

```bash
npm run dev
```

Open http://localhost:3000. Leave the command running while you work, and press `Ctrl + C` to stop it.

## 5. Try an edit

1. Open `data/home.ts`.
2. Change the text after `badge:` and save the file.
3. Look at the browser. The page updates by itself.
4. Undo your change.

All content is in the `data/` folder. The [README](../README.md#edit-the-content) lists what each file contains.

## 6. Check your work

Before you share a change, stop the site and run these one at a time:

```bash
npm run typecheck
npm run lint
npm run build
npm run check
```

`npm run build` creates the finished site in the `out/` folder, and `npm run check` looks for broken links, missing images and wrong contact details. Run them in this order, because the check reads what the build created.

To view the finished site exactly as it will be published:

```bash
npm run preview
```

Then open http://localhost:4173.

## 7. Save your change safely

> **Pushing to `main` updates the live website.** Always work on a branch.

```bash
git switch -c my-change
git add .
git commit -m "Describe your change"
git push -u origin my-change
```

Then open a pull request on GitHub. The checks run there without publishing anything. The site goes live only when the pull request is merged into `main`.

## If something goes wrong

| Problem | Fix |
| --- | --- |
| "running scripts is disabled on this system" | PowerShell is blocking `npm`. Use Command Prompt, or type `npm.cmd` instead of `npm`. |
| `node` or `npm` is not recognised | Install Node.js, then close and reopen the terminal. |
| "Missing script" or no `package.json` found | You are in the wrong folder, or on a branch without the Next.js site. Check with `git branch`. |
| "NEXT_PUBLIC_... is not valid" | A value in `.env.local` is typed wrongly. The message shows a correct example. |
| A change to the phone, email or a social link in `data/` does not appear | `.env.local` has a value for it, and that value wins. Change it there or clear it. |
| Port 3000 is already in use | Run `npm run dev -- -p 3001` and open http://localhost:3001. |
| The build fails while loading fonts | The build downloads fonts from Google. Check your internet connection and try again. |
| `npm run check` or `npm run preview` finds no pages | Run `npm run build` first. |
| A photo does not appear | Check that the file is in `public/images/` and that its path in `data/` starts with `/images/`. Capital letters must match. |
| The cookie banner does not come back | Your choice is saved. Use **Cookie Settings** in the footer, or open the site in a private window. |
| The site behaves strangely after an update | Stop it, delete the `.next` and `node_modules` folders, then run `npm install` and `npm run dev`. |
