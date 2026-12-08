# Advanced Task Manager & Team Collaboration

A static task manager built for the Vistula University Practical Assignment – Advanced Task Manager & Team Collaboration. It uses HTML, CSS, vanilla JavaScript, the Supabase PostgreSQL database and the Supabase REST API. No separate backend server or frontend framework is required.

**Student ID:** 73495

## Technologies

- HTML5 and CSS3
- Vanilla JavaScript (`fetch`, `async`/`await`)
- Supabase PostgreSQL and PostgREST REST API
- GitHub Pages

## Project files

All website files are located directly in the repository root:

```text
.
├── index.html       # Main task manager
├── app.js           # Task/category CRUD and combined filters
├── statistics.html  # Live statistics dashboard
├── statistics.js    # Statistics retrieval and calculations
├── style.css        # Shared responsive styles
├── config.json      # Supabase URL, public key and task table name
├── info.json        # Assignment metadata
├── database.sql     # Independent demo database schema and RLS policies
└── README.md
```

## Database structure

**Important: use a NEW, separate Supabase project for this assignment.** Do not run `database.sql` in the Supabase project used by your previous Task Manager assignment. The script creates the two tables required by this extended project and does not alter or delete the previous project's data.

### `categories`

| Column | Type | Purpose |
| --- | --- | --- |
| `id` | `BIGINT` identity, primary key | Unique category identifier |
| `name` | `TEXT NOT NULL UNIQUE` | Category name |

### `tasks`

| Column | Type | Purpose |
| --- | --- | --- |
| `id` | `BIGINT` identity, primary key | Unique task identifier |
| `title` | `TEXT NOT NULL` | Task title |
| `description` | `TEXT` | Optional task description |
| `completed` | `BOOLEAN NOT NULL DEFAULT FALSE` | Completion state |
| `category_id` | `BIGINT NOT NULL`, foreign key | References `categories.id` |

### Relationship

This is a one-to-many relationship. One category can be assigned to many tasks. Each task must belong to exactly one category. The `category_id` foreign key connects each task to the primary key `categories.id`. `ON DELETE RESTRICT` prevents deleting a category while tasks still reference it.

The SQL inserts three initial categories: `University`, `Work`, and `Personal`.

## Supabase setup

1. Create a **new Supabase project** dedicated to this extended assignment. Do not select your old Practical Assignment 1 project.
2. Open the new project's **SQL Editor**.
3. Open this repository's `database.sql`, copy its complete contents into the SQL Editor, and run it.
4. In the new Supabase project's API settings, copy the Project URL and the public **Publishable key** (or legacy `anon` key).
5. Open `config.json` and replace the two placeholders:

```json
{
  "supabaseUrl": "https://YOUR_NEW_PROJECT_REF.supabase.co",
  "supabasePublishableKey": "YOUR_PUBLIC_PUBLISHABLE_KEY",
  "tableName": "tasks"
}
```

6. Save the file and test the app through a local HTTP server or GitHub Pages. Do not open the HTML file directly using a `file://` URL because the application loads `config.json` with `fetch()`.

Never put a `service_role` key, database password, or other secret in this repository. A publishable/anon key is intended for browser use, but access is controlled by grants and RLS policies.

### Row Level Security note

RLS is enabled on both tables. The SQL grants the `anon` role the operations required by this public classroom demo. The policies allow visitors with the public key to read and modify demo tasks and to read/create categories. This intentionally open access is only suitable for non-sensitive demonstration data. Do not use this policy design for private or production tasks; production use should add authentication and user-specific policies.

## Supabase REST API examples

The application sends requests to the Supabase REST API using the URL and public key from `config.json`.

| Method | REST path | Purpose |
| --- | --- | --- |
| `GET` | `/rest/v1/categories?select=*` | Retrieve categories |
| `POST` | `/rest/v1/categories` | Create a category |
| `GET` | `/rest/v1/tasks?select=*,categories(name)` | Retrieve tasks and category names |
| `GET` | `/rest/v1/tasks?category_id=eq.1&select=*,categories(name)` | Filter by category (example ID) |
| `GET` | `/rest/v1/tasks?completed=eq.false&select=*,categories(name)` | Retrieve incomplete tasks |
| `POST` | `/rest/v1/tasks` | Create a task |
| `PATCH` | `/rest/v1/tasks?id=eq.1` | Update a task (example ID) |
| `DELETE` | `/rest/v1/tasks?id=eq.1` | Delete a task (example ID) |

Category and completion filters can be combined:

```text
/rest/v1/tasks?category_id=eq.1&completed=eq.false&select=*,categories(name)
```

The numeric IDs above are examples only. The application uses IDs returned by the database; it does not assume that IDs start at 1.

## Application functionality

- Display, create, edit, complete/incomplete, and delete tasks.
- Create and display categories.
- Assign a required category to each task and change the category when editing.
- Display the category name next to each task.
- Filter tasks by category and completion status; both filters can be combined.
- Display loading, empty, success, and error messages.
- Persist task and category data in Supabase across page refreshes.

## Statistics page

Open `statistics.html` from the main page. The statistics dashboard retrieves tasks and categories from Supabase and calculates:

- Total tasks.
- Completed tasks.
- Incomplete tasks.
- Percentage of completed tasks.
- Number of tasks in each category.

The **Refresh Statistics** button retrieves fresh data and updates the dashboard. Values are not hardcoded. The page currently identifies student `73495` as the implementer and contains a placeholder for the partner's student ID; replace that placeholder with the partner's actual ID after confirming it.

## `info.json`

The metadata file is available at `/info.json` after deployment and contains `studentId`, `applicationName`, and `version`.

## Run locally

Serve the repository root over HTTP. For example, if Python is installed:

```bash
py -m http.server 8000
```

Then open `http://localhost:8000/` in a browser. Configure the new Supabase project first, then test task CRUD, category creation and assignment, both filters together, statistics, and the refresh button.

## GitHub Pages deployment

1. Create a new **public** repository named `vistula-task-manager-extended`.
2. Put the contents of this project directory directly in the repository root (so `index.html` is at the top level, not inside another `task_manager/` folder).
3. Commit and push the files.
4. In GitHub, open **Settings → Pages** and configure deployment from the required branch and the `/ (root)` folder.
5. After GitHub Pages finishes deploying, verify these URLs:
   - Main application: `https://USERNAME.github.io/vistula-task-manager-extended/`
   - Statistics: `https://USERNAME.github.io/vistula-task-manager-extended/statistics.html`
   - Metadata: `https://USERNAME.github.io/vistula-task-manager-extended/info.json`

**Deployed application URL:** `[Add the actual GitHub Pages URL after deployment]`

## Team collaboration – Pull Requests

- Pull Request implemented by partner and merged into this repository: `[Add actual merged PR URL]`
- Equivalent contribution merged into partner's repository: `[Add actual merged PR URL]`

Replace these placeholders only with real merged Pull Request URLs. The partner should implement the statistics page through a Pull Request, and both repositories should show the required merged collaboration history.

## Before submission

- [ ] A separate new Supabase project is used.
- [ ] `database.sql` has been executed in that new project.
- [ ] `config.json` contains the new project's URL and public key.
- [ ] The public GitHub repository contains files directly in its root.
- [ ] Main task operations and category filters work.
- [ ] Statistics and Refresh Statistics work with live database data.
- [ ] `info.json` is publicly accessible.
- [ ] Partner's Pull Request and the reciprocal Pull Request are merged.
- [ ] README contains the actual deployment and Pull Request URLs.

- [ ] 

## API Testing

The application communicates with Supabase through its REST API.

The following operations are supported:

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/categories?select=*` | Retrieve all categories |
| POST | `/categories` | Create a new category |
| GET | `/tasks?select=*,categories(name)` | Retrieve tasks with category names |
| GET | `/tasks?category_id=eq.1` | Filter tasks by category |
| GET | `/tasks?completed=eq.false` | Retrieve incomplete tasks |
| PATCH | `/tasks?id=eq.1` | Update task information |

All task and category data is stored in Supabase PostgreSQL.


