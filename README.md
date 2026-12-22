# QuickHire

A job board for Bangladesh. Pick a kind of work and a place, see the pay and the closing date before you open anything, and apply on the same page.

**Live: [quickhire-jobs.vercel.app](https://quickhire-jobs.vercel.app)**

## What it does

- **Find:** the home page is a sentence, "Find me _design_ work _in Dhaka_". Change either part and the list under it changes too.
- **Search:** `/jobs` searches titles and companies as you type, with filters for kind of work, place and hours, and sorting by newest or closing date. The search is kept in the address, so it can be shared.
- **Apply:** every job has its application form beside it. The API checks each field and the message shows up next to the one that needs fixing.
- **My applications:** the jobs you applied to from this browser, with dates.
- **For employers:** `/admin` posts a job, takes one down and shows who applied.

## How it's built

| Part     | Made with                                           |
| -------- | --------------------------------------------------- |
| Website  | Next.js 16, React 19, TypeScript, Tailwind CSS 4    |
| API      | Node.js, Express 5, express-validator               |
| Database | MongoDB with Mongoose                               |
| Tests    | Node's own test runner                              |

```
app/          pages
components/   jobs, forms, layout and small UI parts
lib/          API client, formatting, and what's saved in the browser
pages/api/    mounts the Express app inside Next.js
server/       the API: routes, controllers, validation, models, storage
```

The Express app runs inside the Next.js project, so the site and its API are one deployment on one address. `node server/index.js` runs the API alone.

Search, filtering and sorting happen on the server. Their rules live in `server/utils/filterJobs.js`.

## Run it

You need Node.js 20 or newer.

```bash
git clone https://github.com/himelpaul/QuickHire.git
cd QuickHire
npm install
npm run dev
```

Open http://localhost:3000. Without a database the board shows sample jobs, so nothing else is needed.

```bash
npm test        # API tests
npm run lint
npm run build
```

## Two ways to store jobs

**MongoDB (what the live site uses).** Copy `.env.example` to `.env.local` and set both values:

| Variable      | What it's for                                                            |
| ------------- | ------------------------------------------------------------------------ |
| `MONGODB_URI` | Connection string. Jobs and applications are then saved for good         |
| `ADMIN_KEY`   | Opens `/admin`. Without it, nobody can post, delete or read applications |

An empty database fills itself with the sample jobs from `server/data/sampleJobs.js`. `npm run seed` puts back any you took down. Vercel previews use a database of their own. Visitors without the key see the employer page with example applicants and can't change anything.

If the database can't be reached, the board shows the sample jobs and applications are refused with a clear message, never lost silently. `vercel.json` asks for the job list once a day, because a free Atlas cluster is paused after 30 days without connections.

**Sample board (when no database is set).** The API checks everything it receives but keeps nothing. Jobs you post and applications you send stay in your own browser.

The companies and jobs are made up.

## API

| Method   | Address             | What it does                                                                  |
| -------- | ------------------- | ----------------------------------------------------------------------------- |
| `GET`    | `/api/jobs`         | Lists jobs. Takes `search`, `category`, `location`, `type`, `sort=closing`    |
| `GET`    | `/api/jobs/:id`     | One job                                                                       |
| `POST`   | `/api/jobs`         | Publishes a job (admin)                                                       |
| `DELETE` | `/api/jobs/:id`     | Takes a job down (admin)                                                      |
| `POST`   | `/api/applications` | Sends an application                                                          |
| `GET`    | `/api/applications` | Lists applications (admin)                                                    |

With MongoDB, admin requests need the key in an `x-admin-key` header. Every answer has the same shape: `{ success, message, data }`, plus `errors` by field when something needs fixing.
