import { useEffect, useMemo, useState } from "react";

const tasks = [
  {
    id: "readme",
    title: "Write a useful README",
    description:
      "Explain the purpose, setup steps, user value, roadmap, and contribution path.",
    lane: "Public readiness",
  },
  {
    id: "license",
    title: "Add an open-source license",
    description:
      "Use a clear license so contributors and users understand reuse rights.",
    lane: "Public readiness",
  },
  {
    id: "contributing",
    title: "Document contribution flow",
    description:
      "Describe how people can open issues, suggest features, and submit pull requests.",
    lane: "Community",
  },
  {
    id: "triage",
    title: "Plan issue triage",
    description:
      "Sort bugs, feature ideas, support questions, and documentation work into priorities.",
    lane: "Maintenance",
  },
  {
    id: "review",
    title: "Prepare pull request review",
    description:
      "Track code quality, security, accessibility, tests, and release impact before merge.",
    lane: "Maintenance",
  },
  {
    id: "release",
    title: "Keep release notes",
    description:
      "Summarize changes so users know what improved and maintainers can audit progress.",
    lane: "Release",
  },
];

const defaultState = {
  projectName: "OSS Maintainer Board",
  repositoryUrl: "",
  maintainerGoal:
    "Help open-source maintainers organize issue triage, pull request review, release planning, and AI-assisted maintenance workflows.",
  completedTasks: ["readme", "license", "contributing"],
};

const storageKey = "oss-maintainer-board-react-state";

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return { ...defaultState, ...saved };
  } catch {
    return defaultState;
  }
}

function App() {
  const [project, setProject] = useState(loadState);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(project));
  }, [project]);

  const completed = useMemo(
    () => new Set(project.completedTasks),
    [project.completedTasks],
  );

  const completionRate = Math.round((completed.size / tasks.length) * 100);

  const applicationDraft = useMemo(() => {
    const projectName = project.projectName || "this open-source project";
    const repositoryUrl =
      project.repositoryUrl || "https://github.com/YOUR_USERNAME/oss-maintainer-board";
    const maintainerGoal =
      project.maintainerGoal ||
      "The project helps maintainers organize open-source maintenance work.";

    return `Project: ${projectName}
Repository: ${repositoryUrl}
Role: Primary maintainer

Why this repository qualifies:
I am the primary maintainer of ${projectName}. The project helps open-source maintainers organize issue triage, pull request review, release planning, and AI-assisted maintenance workflows in a lightweight React web app. ${maintainerGoal} I plan to actively maintain the repository, improve documentation, respond to issues, review contributions, and publish updates.

How I will use API credits:
I will use API credits to improve AI-assisted maintainer workflows, test OpenAI API integrations, generate documentation, support issue triage, and experiment with release automation using Codex.

Anything else:
This project is public, documented, beginner-friendly, and designed to grow through transparent maintenance, issue tracking, documentation, and contribution workflows.`;
  }, [project]);

  function updateField(field, value) {
    setProject((current) => ({ ...current, [field]: value }));
  }

  function toggleTask(taskId) {
    setProject((current) => {
      const nextCompleted = new Set(current.completedTasks);

      if (nextCompleted.has(taskId)) {
        nextCompleted.delete(taskId);
      } else {
        nextCompleted.add(taskId);
      }

      return { ...current, completedTasks: Array.from(nextCompleted) };
    });
  }

  function resetBoard() {
    setProject(defaultState);
  }

  async function copyDraft() {
    await navigator.clipboard.writeText(applicationDraft);
  }

  return (
    <main className="shell">
      <section className="hero" aria-labelledby="page-title">
        <div className="hero-copy">
          <p className="eyebrow">Open-source maintenance planner</p>
          <h1 id="page-title">OSS Maintainer Board</h1>
          <p className="lede">
            A small React app for planning issue triage, pull request review,
            release notes, and AI-assisted maintainer workflows.
          </p>
        </div>

        <aside className="score-panel" aria-label="Project readiness score">
          <span>Readiness</span>
          <strong>{completionRate}%</strong>
          <p>
            {completed.size} of {tasks.length} public maintenance signals are
            ready.
          </p>
        </aside>
      </section>

      <section className="workspace" aria-label="Maintainer workspace">
        <form className="profile-panel">
          <div className="section-heading">
            <div>
              <h2>Project Profile</h2>
              <p>These fields generate the application draft.</p>
            </div>
            <button type="button" className="quiet-button" onClick={resetBoard}>
              Reset
            </button>
          </div>

          <label>
            Project name
            <input
              value={project.projectName}
              onChange={(event) => updateField("projectName", event.target.value)}
              placeholder="OSS Maintainer Board"
            />
          </label>

          <label>
            GitHub repository URL
            <input
              value={project.repositoryUrl}
              onChange={(event) =>
                updateField("repositoryUrl", event.target.value)
              }
              placeholder="https://github.com/username/oss-maintainer-board"
            />
          </label>

          <label>
            Maintainer goal
            <textarea
              value={project.maintainerGoal}
              onChange={(event) =>
                updateField("maintainerGoal", event.target.value)
              }
              rows="5"
              placeholder="Describe who this project helps and how you will maintain it."
            />
          </label>
        </form>

        <section className="board-panel" aria-labelledby="checklist-title">
          <div className="section-heading">
            <div>
              <h2 id="checklist-title">Maintainer Checklist</h2>
              <p>Track the signals that make a public repository easier to review.</p>
            </div>
          </div>

          <div className="task-grid">
            {tasks.map((task) => (
              <article
                className={completed.has(task.id) ? "task done" : "task"}
                key={task.id}
              >
                <header>
                  <input
                    type="checkbox"
                    checked={completed.has(task.id)}
                    onChange={() => toggleTask(task.id)}
                    aria-label={task.title}
                  />
                  <div>
                    <span>{task.lane}</span>
                    <h3>{task.title}</h3>
                  </div>
                </header>
                <p>{task.description}</p>
              </article>
            ))}
          </div>
        </section>
      </section>

      <section className="draft-panel" aria-labelledby="draft-title">
        <div className="section-heading">
          <div>
            <h2 id="draft-title">OpenAI Application Draft</h2>
            <p>
              Copy this into the Codex for Open Source form after replacing the
              repository URL.
            </p>
          </div>
          <button type="button" className="primary-button" onClick={copyDraft}>
            Copy Draft
          </button>
        </div>
        <textarea value={applicationDraft} rows="14" readOnly />
      </section>
    </main>
  );
}

export default App;
