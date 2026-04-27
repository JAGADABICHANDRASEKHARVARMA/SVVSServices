# SVVS Deliverence Website

A Next.js 15 website for `SVVS Deliverence`, showcasing services such as pooja mandir orders, shopping assistance, traditional snacks and pickles, clothing orders, and parcel delivery between India and the USA.

## Tech Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS

## Local Development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Production Build

Build the app:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

## Push To GitHub Manually

This project already has a local git repository initialized.

Check the current remote:

```bash
git remote -v
```

If you want to use the existing GitHub repository:

```bash
git remote set-url origin git@github.com:JAGADABICHANDRASEKHARVARMA/SVVSServices.git
```

### Option 1: Push Using HTTPS

Set the remote to HTTPS:

```bash
git remote set-url origin https://github.com/JAGADABICHANDRASEKHARVARMA/SVVSServices.git
```

Push the code:

```bash
git push -u origin main
```

When prompted:

- Username: `JAGADABICHANDRASEKHARVARMA`
- Password: use a GitHub Personal Access Token, not your GitHub password

If needed, create a token from:

`GitHub > Settings > Developer settings > Personal access tokens`

### Option 2: Push Using SSH

Set the remote to SSH:

```bash
git remote set-url origin git@github.com:JAGADABICHANDRASEKHARVARMA/SVVSServices.git
```

Check whether you already have an SSH key:

```bash
ls ~/.ssh
```

If you do not have an `id_ed25519` key, create one:

```bash
ssh-keygen -t ed25519 -C "cgowtham1508@gmail.com"
```

Print the public key:

```bash
cat ~/.ssh/id_ed25519.pub
```

Copy that key and add it in:

`GitHub > Settings > SSH and GPG keys > New SSH key`

Test the connection:

```bash
ssh -T git@github.com
```

Push the code:

```bash
git push -u origin main
```

## Useful Git Commands

Check status:

```bash
git status
```

Stage all changes:

```bash
git add .
```

Create a commit:

```bash
git commit -m "Update website content"
```

Push new changes:

```bash
git push
```

## Deploy

This project can be deployed easily on Vercel.

Basic deploy flow:

1. Push the code to GitHub.
2. Import the repository into Vercel.
3. Let Vercel detect `Next.js`.
4. Deploy.

## Notes

- The current Next.js config ignores TypeScript and ESLint errors during builds.
- Images are configured as unoptimized in `next.config.mjs`.
