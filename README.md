# Advanced Task Manager & Team Collaboration

A static task management application developed for the Vistula University Practical Assignment – Advanced Task Manager & Team Collaboration.

The application allows users to create, edit, complete, delete, categorize and filter tasks. It also provides a statistics dashboard with live data retrieved from Supabase.

The project is built using HTML, CSS, Vanilla JavaScript, Supabase PostgreSQL and the Supabase REST API. No separate backend server or frontend framework is required.

**Student ID:** 73495

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- JavaScript Fetch API
- Async/Await
- Supabase PostgreSQL
- Supabase REST API (PostgREST)
- Git and GitHub
- GitHub Pages

## Project Structure

All application files are located directly in the repository root.

```text
.
├── index.html          # Main task manager interface
├── app.js              # Task and category CRUD operations
├── statistics.html    # Task statistics dashboard
├── statistics.js      # Statistics retrieval and calculations
├── style.css           # Responsive application styling
├── config.json         # Supabase configuration
├── info.json           # Assignment metadata
├── database.sql        # Database schema and RLS policies
└── README.md           # Project documentation
```

## Database Structure

The application uses a Supabase PostgreSQL database with two main tables.

### Categories

| Column | Type | Description |
|---|---|---|
| id | BIGINT | Primary key |
| name | TEXT | Unique category name |

### Tasks

| Column | Type | Description |
|---|---|---|
| id | BIGINT | Primary key |
| title | TEXT | Task title |
| description | TEXT | Optional task description |
| completed | BOOLEAN | Task completion status |
| category_id | BIGINT | Foreign key referencing categories |

### Relationship

The database uses a one-to-many relationship between categories and tasks.

One category can contain multiple tasks, while each task belongs to one category.

The `category_id` foreign key connects the `tasks` table with the `categories` table.

Three initial categories are provided:

- University
- Work
- Personal

## Supabase Configuration

The application uses Supabase as its database and backend service.

To configure the project:

1. Create a separate Supabase project for this assignment.
2. Open the Supabase SQL Editor.
3. Execute the SQL script from `database.sql`.
4. Open the API Keys section in Supabase settings.
5. Copy the Project URL and Publishable API key.
6. Open `config.json` and enter the project configuration.

Example configuration:

```json
{
  "supabaseUrl": "https://YOUR_PROJECT.supabase.co",
  "supabasePublishableKey": "YOUR_PUBLIC_PUBLISHABLE_KEY",
  "tableName": "tasks",
  "categoryTableName": "categories"
}
```

Never include a Supabase `service_role` key, database password or other secret credentials in the public repository.

The application uses the public Publishable key. Database permissions and Row Level Security policies control access to the data.

### Row Level Security

RLS is enabled on the database tables.

The provided SQL script configures the permissions required for the classroom demonstration application.

These policies are intended for non-sensitive demonstration data only. Production applications should implement authentication and user-specific access policies.

## Application Functionality

### Task Management

- Create new tasks.
- Edit existing tasks.
- Delete tasks.
- Mark tasks as completed.
- Change task completion status.
- Add task descriptions.
- Assign categories to tasks.
- Display tasks retrieved from Supabase.
- Persist changes in the PostgreSQL database.

### Category Management

- Create and display categories.
- Assign categories to tasks.
- Filter tasks by category.
- Display category names alongside tasks.

### Task Filtering

Users can filter tasks using:

- All tasks.
- Completed tasks.
- Incomplete tasks.
- Individual categories.

Category and completion filters can be combined.

## Statistics Dashboard

The application includes a separate statistics page available through `statistics.html`.

The dashboard retrieves current task and category data directly from Supabase using the REST API.

### Statistics Features

- Total number of tasks.
- Number of completed tasks.
- Number of incomplete tasks.
- Task completion percentage.
- Number of tasks in each category.
- Category-based task distribution.
- Visual progress indicators.
- Refresh Statistics button.

All statistics are calculated dynamically using data retrieved from the database. Values are not hardcoded.

The Refresh Statistics functionality allows users to retrieve the latest database information without manually reloading the application.

## Supabase REST API

The application communicates with Supabase using HTTP requests.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/rest/v1/categories?select=*` | Retrieve categories |
| POST | `/rest/v1/categories` | Create categories |
| GET | `/rest/v1/tasks?select=*,categories(name)` | Retrieve tasks |
| POST | `/rest/v1/tasks` | Create tasks |
| PATCH | `/rest/v1/tasks?id=eq.1` | Update tasks |
| DELETE | `/rest/v1/tasks?id=eq.1` | Delete tasks |

The statistics page also retrieves task and category information using GET requests.

## Running the Application Locally

1. Download or clone the repository.
2. Configure the Supabase project.
3. Update `config.json`.
4. Open the project directory in Visual Studio Code.
5. Start a local HTTP server.

For example, using Python:

```bash
py -m http.server 8000
```

Open the following address in your browser:

```text
http://localhost:8000/
```

The statistics dashboard is available at:

```text
http://localhost:8000/statistics.html
```

The application must be served through HTTP because it uses `fetch()` to retrieve configuration and database information.

## GitHub Pages Deployment

The application can be hosted using GitHub Pages.

Deployment steps:

1. Upload the project files to a public GitHub repository.
2. Open repository Settings.
3. Navigate to Pages.
4. Select Deploy from a branch.
5. Select the `main` branch.
6. Select the `/ (root)` directory.
7. Save the configuration.
8. Wait for GitHub Pages to complete deployment.

After deployment, the application should be accessible through the following URLs:

- Main application: `https://USERNAME.github.io/REPOSITORY/`
- Statistics dashboard: `https://USERNAME.github.io/REPOSITORY/statistics.html`
- Assignment metadata: `https://USERNAME.github.io/REPOSITORY/info.json`

**Deployed Application URL:** Add the actual working GitHub Pages URL here.

## Team Collaboration – GitHub Pull Requests

The project uses GitHub for version control and team collaboration.

Development contributions are organized using separate branches and Pull Requests.

### My Contribution – Student ID: 73495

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


My contribution focused on implementing and integrating the task statistics functionality
