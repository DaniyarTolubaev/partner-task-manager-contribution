
const refreshButton = document.getElementById("refresh-statistics");
const statisticsStatus = document.getElementById("statistics-status");
const categoryBreakdown = document.getElementById("category-breakdown");
const totalTasksElement = document.getElementById("total-tasks");
const completedTasksElement = document.getElementById("completed-tasks");
const incompleteTasksElement = document.getElementById("incomplete-tasks");
const completionPercentageElement = document.getElementById("completion-percentage");
const categoryTotalElement = document.getElementById("category-total");
const overallProgress = document.getElementById("overall-progress");
const overallProgressTrack = document.querySelector(".progress-track");

function setStatisticsMessage(message, type = "") {
  statisticsStatus.textContent = message;
  statisticsStatus.className = type
    ? `status-message ${type}`
    : "status-message";
}

function getEndpoint(config, tableName, query) {
  const baseUrl = config.supabaseUrl.replace(/\/+$/, "");
  return `${baseUrl}/rest/v1/${encodeURIComponent(tableName)}${query}`;
}

async function getRows(config, tableName, query) {
  let response;

  try {
    response = await fetch(getEndpoint(config, tableName, query), {
      headers: {
        apikey: config.supabasePublishableKey
      }
    });
  } catch (error) {
    throw new Error(
      "Could not reach Supabase. Check your internet connection and try again."
    );
  }

  if (!response.ok) {
    const details = await response.text();
    throw new Error(
      `Supabase request failed (${response.status})${details ? `: ${details}` : "."}`
    );
  }

  const rows = await response.json();

  if (!Array.isArray(rows)) {
    throw new Error(`Unexpected response from ${tableName}.`);
  }

  return rows;
}

function renderStatistics(tasks, categories) {
  const total = tasks.length;
  const completed = tasks.filter(task => task.completed === true).length;
  const incomplete = total - completed;
  const percentage = total === 0
    ? 0
    : Math.round((completed / total) * 100);

  totalTasksElement.textContent = String(total);
  completedTasksElement.textContent = String(completed);
  incompleteTasksElement.textContent = String(incomplete);
  completionPercentageElement.textContent = `${percentage}%`;

  overallProgress.style.width = `${percentage}%`;
  overallProgressTrack.setAttribute("aria-valuenow", String(percentage));

  const counts = new Map(
    categories.map(category => [String(category.id), 0])
  );

  tasks.forEach(task => {
    if (task.category_id != null) {
      const key = String(task.category_id);

      if (counts.has(key)) {
        counts.set(key, counts.get(key) + 1);
      }
    }
  });

  categoryTotalElement.textContent =
    `${categories.length} ${categories.length === 1 ? "category" : "categories"}`;

  categoryBreakdown.replaceChildren();

  if (categories.length === 0) {
    const empty = document.createElement("p");
    empty.className = "list-note";
    empty.textContent = "No categories have been created yet.";
    categoryBreakdown.append(empty);
    return;
  }

  categories.forEach(category => {
    const count = counts.get(String(category.id)) || 0;
    const share = total === 0
      ? 0
      : Math.round((count / total) * 100);

    const row = document.createElement("div");
    row.className = "category-stat-row";

    const labels = document.createElement("div");
    labels.className = "category-stat-labels";

    const name = document.createElement("span");
    name.className = "category-stat-name";
    name.textContent = category.name;

    const countLabel = document.createElement("span");
    countLabel.className = "category-stat-count";
    countLabel.textContent =
      `${count} ${count === 1 ? "task" : "tasks"}`;

    labels.append(name, countLabel);

    const track = document.createElement("div");
    track.className = "progress-track category-progress-track";
    track.setAttribute("role", "progressbar");
    track.setAttribute(
      "aria-label",
      `${category.name}: ${count} of ${total} tasks`
    );
    track.setAttribute("aria-valuemin", "0");
    track.setAttribute("aria-valuemax", "100");
    track.setAttribute("aria-valuenow", String(share));

    const fill = document.createElement("div");
    fill.className = "progress-fill";
    fill.style.width = `${share}%`;

    track.append(fill);
    row.append(labels, track);
    categoryBreakdown.append(row);
  });
}

async function refreshStatistics() {
  refreshButton.disabled = true;
  setStatisticsMessage("Loading fresh statistics…");

  categoryBreakdown.replaceChildren();

  const loading = document.createElement("p");
  loading.className = "list-note";
  loading.textContent = "Loading category breakdown…";
  categoryBreakdown.append(loading);

  try {
    const configResponse = await fetch("./config.json");

    if (!configResponse.ok) {
      throw new Error(
        `Could not load config.json (${configResponse.status}).`
      );
    }

    const config = await configResponse.json();

    if (
      !config.supabaseUrl ||
      !config.supabasePublishableKey ||
      !config.tableName
    ) {
      throw new Error(
        "Check the Supabase URL, publishable key and table name in config.json."
      );
    }

    const [tasks, categories] = await Promise.all([
      getRows(config, config.tableName, "?select=id,completed,category_id"),
      getRows(config, "categories", "?select=*")
    ]);

    renderStatistics(tasks, categories);

    setStatisticsMessage(
      `Statistics refreshed successfully at ${new Date().toLocaleTimeString()}.`,
      "success"
    );

  } catch (error) {
    totalTasksElement.textContent = "—";
    completedTasksElement.textContent = "—";
    incompleteTasksElement.textContent = "—";
    completionPercentageElement.textContent = "—";
    categoryTotalElement.textContent = "—";

    overallProgress.style.width = "0%";
    overallProgressTrack.setAttribute("aria-valuenow", "0");

    setStatisticsMessage(error.message, "error");

    categoryBreakdown.replaceChildren();

    const failed = document.createElement("p");
    failed.className = "list-note";
    failed.textContent = "Could not load category statistics.";

    categoryBreakdown.append(failed);

  } finally {
    refreshButton.disabled = false;
  }
}

refreshButton.addEventListener("click", refreshStatistics);
refreshStatistics();
