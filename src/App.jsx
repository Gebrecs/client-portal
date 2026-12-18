import "./App.css";
import StatCard from "./Components/StatCard";
import ProjectCard from "./Components/ProjectCard";
import {projects,documents,invoices,messages as initialMessages,}from "./data/mockData";

import DocumentCard from "./Components/DocumentCard";
import MessageCard from "./Components/MessageCard";
import InvoiceCard from "./Components/InvoiceCard";

import { useEffect, useState } from "react";
function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [messages, setMessages] = useState(initialMessages);
  const [documentFilter, setDocumentFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

const [allProjects, setAllProjects] = useState(() => {
  const savedProjects = localStorage.getItem("projects");

  if (!savedProjects) {
    return projects;
  }

  const parsedProjects = JSON.parse(savedProjects);

  return projects.map((project) => {
    const savedProject = parsedProjects.find(
      (saved) => saved.id === project.id
    );

    return {
      ...project,
      ...savedProject,
      tasks: savedProject?.tasks ?? project.tasks,
    };
  });
});


useEffect(() => {
  localStorage.setItem("projects", JSON.stringify(allProjects));
}, [allProjects]);
 const completedTasks = selectedProject
  ? selectedProject.tasks.filter((task) => task.completed).length
  : 0;

const taskProgress = selectedProject && selectedProject.tasks.length > 0
  ? Math.round((completedTasks / selectedProject.tasks.length) * 100)
  : 0;


  function handleToggleTask(taskId) {
  // 1. Go through all projects
  const updatedProjects = allProjects.map((project) => {

    // 2. Check whether this is the selected project
    if (project.id === selectedProject.id) {

      // 3. Go through this project's tasks
      const updatedTasks = project.tasks.map((task) => {

        // 4. Find the task the user clicked
        if (task.id === taskId) {
          return {
            ...task,
            completed: !task.completed
          };
        }

        // Keep other tasks unchanged
        return task;
      });

      // 5. Create a new project with updated tasks
      const completedTasks = updatedTasks.filter(
          (task) => task.completed
        ).length;

        const progress = Math.round(
          (completedTasks / updatedTasks.length) * 100
        );

        return {
          ...project,
          tasks: updatedTasks,
          progress: progress
        };
            }

            // Keep other projects unchanged
            return project;
          });

  // 6. Update the projects state
  setAllProjects(updatedProjects);

  // 7. Find the updated selected project
  const updatedSelectedProject = updatedProjects.find(
    (project) => project.id === selectedProject.id
  );

  // 8. Update the details view
  setSelectedProject(updatedSelectedProject);
}

  // Filter documents according to the selected status.
  const filteredDocuments = documents.filter((document) => {
    return (
      documentFilter === "All" ||
      document.status === documentFilter
    );
  });

  // Mark a message as read.
  function handleMarkAsRead(messageID) {
    setMessages(function (previousMessages) {
      return previousMessages.map((message) =>
        message.id === messageID
          ? { ...message, unread: false }
          : message
      );
    });
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="logo">Client Portal</h2>

        <nav>
          {["Dashboard", "Projects", "Documents", "Messages", "Billing"].map(
            (page) => (
              <button
                key={page}
                className={`nav-link ${
                  activePage === page ? "active" : ""
                }`}
                onClick={() => setActivePage(page)}
              >
                {page}
              </button>
            )
          )}
        </nav>
      </aside>

      <main className="main-content">
        <header className="page-header">
          <div>
            <h1>{activePage}</h1>
            <p>
              {activePage === "Dashboard"
                ? "Welcome back! Here's an overview of your workspace."
                : `Explore your ${activePage.toLowerCase()} section.`}
            </p>
          </div>
        </header>

        {activePage === "Dashboard" && (
          <section className="dashboard-content">
            <h2>Your workspace</h2>

            <div className="dashboard-stats">
              <StatCard title="Active Projects" value={3} />
              <StatCard title="Completed Projects" value={5} />
              <StatCard title="Pending Invoices" value={2} />
              <StatCard title="Unread Messages" value={4} />
            </div>

            <div className="recent-projects">
              <h2>Recent Projects</h2>

              <div className="project-list">
                {allProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

       {activePage === "Projects" && (
  <section className="dashboard-content">

    {/* PROJECT LIST VIEW */}
    {!selectedProject && (
      <>
        <h2>All Projects</h2>
        <p>Track the status and progress of your projects.</p>

        <div className="project-list">
          {allProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </>
    )}

    
    {selectedProject && (
      <section className="project-details">

        <h2>{selectedProject.name}</h2>

        {/* Status */}
        <div className="project-detail-row">
          <strong>Status:</strong>

          <span
            className={`status-badge ${
              selectedProject.status === "In Progress"
                ? "in-progress"
                : selectedProject.status.toLowerCase()
            }`}
          >
            {selectedProject.status}
          </span>
        </div>

       
        <div className="project-progress-section">
            <div className="project-progress-info">
              <strong>Project Progress</strong>
              <span>{taskProgress}%</span>
            </div>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${taskProgress}%` }}
              />
            </div>
          </div>

        
            <div className="project-information">


               <div className="project-detail-row">



                <strong>Description:</strong>


                <span>{selectedProject.description}</span>
              </div>


                <div className="project-detail-row">
                  <strong>Deadline:</strong>
                  <span>{selectedProject.deadline}</span>
                </div>

            </div>

            <div className="project-tasks">
              

              <h3>Project Tasks</h3>
              <div className="task-summary">

                <p>

                  {completedTasks} of {selectedProject.tasks.length} tasks completed
                </p>
                {taskProgress === 100 && (
                      <p className="completion-message">
                        All tasks completed! Great work.
                      </p>
                    )}
              </div>

              {selectedProject.tasks.map((task) => (
                <div className="project-task" key={task.id}>
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => handleToggleTask(task.id)}
                  />

                  <span>{task.title}</span>
                </div>
            ))}
            </div>         
           

        {/* Back Button */}
        <button
          type="button"
          onClick={() => setSelectedProject(null)}
        >
          Back to Projects
        </button>

      </section>
    )}

  </section>
)}

        {activePage === "Documents" && (
          <section className="dashboard-content">
            <h2>All Documents</h2>
            <p>View the documents associated with your workspace.</p>

            <div className="document-filters">
              {["All", "Approved", "Pending", "Under Review"].map(
                (status) => (
                  <button
                    key={status}
                    type="button"
                    className={
                      documentFilter === status
                        ? "filter-button active"
                        : "filter-button"
                    }
                    onClick={() => setDocumentFilter(status)}
                  >
                    {status}
                  </button>
                )
              )}
            </div>

            <div className="document-list">
              {filteredDocuments.map((document) => (
                <DocumentCard
                  key={document.id}
                  document={document}
                />
              ))}
            </div>
          </section>
        )}

        {activePage === "Messages" && (
          <section className="dashboard-content">
            <h2>Messages</h2>
            <p>View updates and conversations from your project team.</p>

            <div className="message-list">
              {messages.map((message) => (
                <MessageCard
                  key={message.id}
                  message={message}
                  onMarkAsRead={handleMarkAsRead}
                />
              ))}
            </div>
          </section>
        )}

        {activePage === "Billing" && (
          <section className="dashboard-content">
            <h2>Invoices</h2>
            <p>
              Review your invoice amounts, due dates, and payment statuses.
            </p>

            <div className="invoice-list">
              {invoices.map((invoice) => (
                <InvoiceCard
                  key={invoice.id}
                  invoice={invoice}
                />
              ))}
            </div>
          </section>
        )}

        {activePage !== "Dashboard" &&
          activePage !== "Projects" &&
          activePage !== "Documents" &&
          activePage !== "Messages" &&
          activePage !== "Billing" && (
            <section className="dashboard-content">
              <h2>{activePage}</h2>
              <p>
                The {activePage.toLowerCase()} section is ready for us to build.
              </p>
            </section>
          )}
      </main>
    </div>
  );
}

export default App;