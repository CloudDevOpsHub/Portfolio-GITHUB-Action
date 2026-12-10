# 🚀 Student Setup Guide: Portfolio + GitHub Profile with GitHub Actions

**CloudDevOpsHub · Multi-Cloud + DevOps with AI**

By the end you will have:

| What | URL |
|------|-----|
| 🌐 Portfolio website | `https://<username>.github.io/<username>/` |
| 👤 GitHub profile README | `https://github.com/<username>` |
| ⚙️ CI/CD pipeline | Every `git push` validates, deploys and updates both |

⏱️ Time: about 20 minutes · You need: a GitHub account, Git, VS Code

---

## How it works (the big picture)

```
You edit data.js ──► git push ──► GitHub Actions runs:
                                   ├─ 1. validate  → checks data.js (CI)
                                   ├─ 2. readme    → rebuilds README.md (your profile page)
                                   └─ 3. deploy    → publishes website to GitHub Pages (CD)
```

This is the same CI/CD pattern companies use: **push code → automated checks → automated deploy.**

---

## Step 1: Create your repo from the template

1. Open the CloudDevOpsHub template repo (link shared in the WhatsApp group).
2. Click the green **Use this template** → **Create a new repository**.
3. **Repository name = your GitHub username, exactly.**
   Example: if your username is `Prachiverma44`, name the repo `Prachiverma44`.
   This special repo is what GitHub shows on your profile page.
4. Visibility: **Public** (GitHub Pages and the profile README need it).
5. Click **Create repository**.

> 💡 If a repo with your username already exists, rename the old one first (Settings → Repository name), or delete it if it's empty.

## Step 2: Turn on GitHub Pages (one time)

1. In your new repo: **Settings → Pages**
2. Under **Build and deployment → Source**, choose **GitHub Actions**.

That's it. Don't pick a branch. Our workflow handles deployment.

## Step 3: Clone the repo to your laptop

```bash
git clone https://github.com/<username>/<username>.git
cd <username>
code .
```

## Step 4: Edit `data.js` (the only file you need to change)

Open `data.js` in VS Code and update, at minimum:

| Field | Example |
|-------|---------|
| `github` | `"Prachiverma44"` (must match your username exactly) |
| `name` | `"Prachi Verma"` |
| `location` | `"Bangalore, India"` |
| `about` | 2–3 lines about you |
| `contact.email` | your email |
| `contact.linkedin` | full link starting with `https://` |
| `modules[].status` | `"completed"`, `"in-progress"` or `"upcoming"` |
| `projects[].code` | your project's GitHub repo link, once done |

**Add your resume (recommended):**
1. Copy your PDF into the `assets` folder as `assets/resume.pdf`
2. In `data.js` set `resume: "assets/resume.pdf"`

**Preview before pushing:** double-click `index.html` to open it in your browser (or use the VS Code *Live Server* extension). Refresh after each save.

> ⚠️ Keep the quotes `" "` and the commas `,`. A missing comma is the #1 reason the pipeline fails, and the error message will tell you the line.

## Step 5: Commit and push

```bash
git add .
git commit -m "feat: personalise my portfolio"
git push origin main
```

## Step 6: Watch the pipeline run

1. Open your repo on GitHub → **Actions** tab.
2. Click the running workflow **Build & Deploy Portfolio**.
3. You'll see 3 jobs: `validate` → `readme` + `deploy`.
4. When all are green ✅, click the URL shown under **deploy**. That's your live website.
5. Open `https://github.com/<username>`. Your profile now shows the generated README.

The first deploy takes 1–2 minutes. After that, every push updates the site automatically.

## Step 7: Turn on the contribution snake 🐍 (optional, 1 minute)

1. **Actions** tab → **Contribution Snake** (left side) → **Run workflow**.
2. After it finishes, refresh your profile page. The snake animation appears at the bottom.
3. It then regenerates daily at 05:30 IST on its own.

---

## 🔁 Keep it updated (every week)

Each time you finish a module or project:

1. Change the `status` in `data.js` (and add the `code` link for projects)
2. Increase `practicalsDone` / `mockInterviewsDone`
3. `git add . && git commit -m "update: module 6 completed" && git push`

Career tracks unlock automatically on your site: complete Module 3 and **Cloud Engineer → ✅ Job-ready** appears.

## ✍️ Want to customise your profile README?

Write anything **below** the line `<!-- ✍️ Anything you write BELOW this line is yours -->` in `README.md`. GitHub Actions only regenerates the block between `CDH:START` and `CDH:END`.

---

## 🛠️ Troubleshooting

| Problem | Cause | Fix |
|---------|-------|-----|
| ❌ `validate` fails: *Set "github" in data.js* | Username not updated | Put your exact GitHub username in `github` |
| ❌ `validate` fails: *syntax error* | Missing comma, quote or bracket | Check the line number in the error, fix, push again |
| ❌ `validate` fails: *must start with https://* | Link pasted without `https://` | Use the full link |
| ❌ `deploy` fails: *Get Pages site failed* / *Not Found* | Pages not enabled | Step 2: Settings → Pages → Source = **GitHub Actions** |
| ❌ `readme` fails: *Permission denied* / *403* | Workflow can't push | Settings → Actions → General → Workflow permissions → **Read and write** → Save, then re-run |
| Profile page doesn't show the README | Repo name ≠ username | Rename the repo to exactly your username |
| Website shows old content | Browser cache | Hard refresh: `Ctrl + Shift + R` |
| Photo not showing | Using GitHub avatar | Upload a GitHub profile picture, or set `photo: "assets/me.jpg"` |
| Snake image broken | Snake workflow never ran | Step 7: run it once manually |

**Re-run a failed workflow:** Actions → click the failed run → **Re-run all jobs**.

---

## 📄 What to write on your resume

> Built and deployed a personal portfolio on GitHub Pages with a GitHub Actions CI/CD pipeline (validation → README generation → automated deployment) using least-privilege workflow permissions and OIDC-based Pages deployment.
