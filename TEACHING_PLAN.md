# 🎓 Instructor Teaching Plan: Portfolio Deployment with GitHub Actions

**Session length:** 90 minutes · **Fits:** Module 4 (CI/CD) or as a Module 7 bonus session
**Outcome:** every student leaves with a live portfolio URL + a GitHub profile README, and can explain a CI/CD pipeline in an interview.

---

## Part A: One-time setup by the instructor (before class)

1. Create a repo in the CloudDevOpsHub GitHub account, e.g. `cdh-student-portfolio-template`, **Public**.
2. Push this folder to it:
   ```bash
   cd cdh-student-portfolio
   git init && git add . && git commit -m "CDH student portfolio template"
   git branch -M main
   git remote add origin https://github.com/<cdh-account>/cdh-student-portfolio-template.git
   git push -u origin main
   ```
3. Repo **Settings → General → tick "Template repository"**.
   The workflow checks `is_template` and skips itself on this repo, so the template never shows a red ❌.
4. Do a dry run with a test GitHub account (follow SETUP_GUIDE.md end to end). Note the time it takes.
5. Share in the WhatsApp group: template link + "Bring your GitHub login and have Git + VS Code installed."

---

## Part B: Session flow (90 min)

| Time | Block | What you do |
|------|-------|-------------|
| 0–10 | **Why** | Show 2 live student portfolios + a recruiter's view of a GitHub profile. "Resume says DevOps, GitHub proves it." |
| 10–25 | **Concepts** | Whiteboard the pipeline (diagram below). Explain the 8 terms. |
| 25–35 | **Read the YAML** | Open `.github/workflows/deploy.yml` and walk through it top to bottom (talking points below). |
| 35–60 | **Hands-on** | Students do SETUP_GUIDE Steps 1–5. You screen-share yours in parallel. |
| 60–70 | **Break it on purpose** | Live demo: push a bad `data.js` → red ❌ → read the error → fix → green ✅. |
| 70–80 | **Verify** | Everyone posts their live URL in the WhatsApp group. Run the snake workflow together. |
| 80–90 | **Interview Q&A** | Rapid-fire questions (list below) + homework. |

### Pipeline diagram for the whiteboard

```
 Developer            GitHub                     GitHub Actions runner (ubuntu-latest VM)
 ─────────            ──────                     ──────────────────────────────────────────
 edit data.js
 git push ─────────►  push event on main ──────► Job 1: validate  (CI)
                                                   checkout → setup-node → node validate.js
                                                        │ pass
                                            ┌───────────┴────────────┐
                                            ▼                        ▼
                                   Job 2: readme             Job 3: deploy  (CD)
                                   build README.md           package _site → upload artifact
                                   git commit + push         → deploy-pages → live URL
```

### The 8 terms students must be able to explain

| Term | One-line meaning | Where in our file |
|------|------------------|-------------------|
| **Workflow** | Automated process defined in YAML | `.github/workflows/deploy.yml` |
| **Event / trigger** | What starts the workflow | `on: push` + `workflow_dispatch` |
| **Job** | Group of steps on one machine | `validate`, `readme`, `deploy` |
| **Step** | A single command or action | `run: node scripts/validate.js` |
| **Runner** | The VM that runs the job | `runs-on: ubuntu-latest` |
| **Action** | Reusable step from the marketplace | `actions/checkout@v4` |
| **needs** | Job dependency / ordering | `needs: validate` |
| **Artifact** | Files passed out of a job | `upload-pages-artifact` → `_site` |

### Talking points while reading `deploy.yml`

1. **`on:`** push to `main` = continuous deployment; `workflow_dispatch` = manual "Run workflow" button.
2. **`permissions: contents: read`** at the top, then each job asks for more only if needed. That's **least privilege**, a real security interview topic.
3. **`needs: validate`**: nothing deploys if validation fails. This is the "quality gate" idea.
4. **`readme` job commits back to the repo** with the built-in `GITHUB_TOKEN`. Ask: *"Why doesn't this cause an infinite loop?"* (Answer: pushes made with `GITHUB_TOKEN` don't trigger new workflow runs.)
5. **`deploy` uses `id-token: write`**: an OIDC token proves the deployment came from this repo, with no stored passwords. Connect this to AWS OIDC for GitHub Actions (no access keys in secrets).
6. **`environment: github-pages`**: shows deployment history and the live URL in the repo sidebar.
7. **`concurrency`**: two fast pushes don't deploy on top of each other; the older run is cancelled.
8. **`snake.yml` uses `schedule` + `cron`**: the same thing as Linux cron from Module 2, now in CI.

### "Break it on purpose" demo (the most memorable 10 minutes)

| Break | What students see | Lesson |
|-------|-------------------|--------|
| Delete a comma in `data.js` | `validate` ❌ *syntax error*; deploy never runs | Quality gate protects production |
| Set `github` to a friend's username | ❌ *this repo belongs to …* | Validation catches copy-paste mistakes |
| Set `linkedin: "linkedin.com/in/x"` | ❌ *must start with https://* | Input validation |
| Disable Pages (Source = None) | `deploy` ❌, `readme` ✅ | Jobs fail independently; read logs per job |

Then fix each, push, and show the green run. Point out the **annotations** at the top of the run summary. That's how real teams see CI errors.

---

## Part C: Interview questions to close the session

1. What is the difference between CI and CD? Point to them in our pipeline.
2. What is a GitHub Actions runner? GitHub-hosted vs self-hosted?
3. How do you make one job wait for another? (`needs`)
4. How do you run a workflow manually? On a schedule?
5. What is `GITHUB_TOKEN` and how do you limit what it can do?
6. Why is OIDC better than storing cloud access keys as secrets?
7. How would you stop a broken commit from reaching production?
8. Your workflow pushes a commit. Why doesn't that trigger itself again?
9. Where do you see why a job failed?
10. How would you deploy this same site to AWS S3 instead of GitHub Pages? (Answer: replace the deploy job with `aws-actions/configure-aws-credentials` via OIDC + `aws s3 sync _site s3://bucket --delete`.)

---

## Part D: Homework and follow-ups

- **Homework 1:** Add your resume PDF and LinkedIn; post your live URL in the group.
- **Homework 2:** Update `data.js` after every module (each push = a green contribution square).
- **Stretch (Module 3 + 6 link):** Add a second workflow that deploys the same site to an **S3 static website** using OIDC. That makes it a multi-cloud deployment on the resume.
- **Stretch (AI):** Add a step that calls the Gemini API to proofread `about` and print suggestions in the job summary.

### Instructor checklist for review day

- [ ] Repo name = username (profile README visible)
- [ ] Actions tab: latest run green
- [ ] Live URL opens and shows the right name and photo
- [ ] LinkedIn + resume links work
- [ ] At least the completed modules are marked `completed`
- [ ] Completed projects have `code` links
