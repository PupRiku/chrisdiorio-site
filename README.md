# chrisdiorio.net

Personal portfolio site for Chris Diorio — Product Manager, UX-trained technologist, and builder of software people actually want to use.

🔗 **Live site:** [chrisdiorio.net](https://chrisdiorio.net)

---

## About

This site serves as my professional home on the web. It includes:

- **Case studies** — deep dives into product work, including the New Student To-Do List (13,000+ users, 98% adoption) and the Madison Audition Hub UX capstone
- **Projects** — technical side projects and open source work
- **About** — background, philosophy, and communities
- **Resume** — embedded and downloadable PDF
- **Contact** — form powered by Formspree

---

## Tech Stack

| Layer        | Technology                                             |
| ------------ | ------------------------------------------------------ |
| Framework    | Next.js 16 (App Router)                                |
| Language     | TypeScript                                             |
| Styling      | Tailwind CSS v4                                        |
| Fonts        | Syne (display) + DM Sans (body) via `next/font/google` |
| Theme        | Dark default with light mode toggle via `next-themes`  |
| Icons        | Lucide React                                           |
| Contact Form | Formspree                                              |
| Deployment   | Vercel                                                 |

---

## Running Locally

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view locally.

---

## Brand

| Token              | Value     |
| ------------------ | --------- |
| Primary (Orange)   | `#C16200` |
| Secondary (Purple) | `#40356F` |
| Accent (Cyan)      | `#69E9F5` |

---

## Project Structure

```
src/
├── app/
│   ├── page.tsx                              # Home
│   ├── about/page.tsx
│   ├── work/
│   │   ├── page.tsx                          # Case studies index
│   │   ├── new-student-todo-list/page.tsx
│   │   └── audition-registration/page.tsx
│   ├── projects/page.tsx
│   ├── resume/page.tsx
│   ├── contact/page.tsx
│   └── globals.css
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── ThemeToggle.tsx
│   ├── CaseStudyCard.tsx
│   └── ProjectCard.tsx
public/
│   ├── headshot.jpg
│   ├── chris_diorio_resume.pdf
│   └── madison-audition-hub-processbook.pdf
```

---

## License

Code is open source under the [MIT License](LICENSE). Case study content, writing, and personal assets are copyright Chris Diorio — please don't reproduce them without permission.
