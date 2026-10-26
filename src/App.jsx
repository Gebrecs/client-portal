
import "./App.css";
import StatCard from "./Components/StatCard"; 
import ProjectCard from "./Components/ProjectCard";
import { projects, documents, invoices, messages as initialMessages } from "./data/mockData";
import DocumentCard from "./Components/DocumentCard"; 
import MessageCard from "./Components/MessageCard";
import InvoiceCard from "./Components/InvoiceCard";
import { useState } from "react";

function App() {


  const[activePage,setActivePage]=useState("Dashboard")

  const[messages,setMessages]=useState(initialMessages)

  const [documentFilter, setDocumentFilter] = useState("All");

  // filters documents and show according to your interest
  const filteredDocuments = documents.filter((document) => {
    return (
      documentFilter === "All" ||
      document.status === documentFilter
    );
  });

  // function that handls whether the message is read or not 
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
          (page)=>(
            <button
            
            key={page}
            className={`nav-link ${activePage===page? "active":""}`}
            onClick={()=>setActivePage(page)}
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
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
  </div>
</div>
</section>
      )}

      
  
{activePage === "Projects" && (
  <section className="dashboard-content">
    <h2>All Projects</h2>
    <p>Track the status and progress of your projects.</p>

    <div className="project-list">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
        />
      ))}
    </div>
  </section>
)}


{activePage === "Documents" && (
  <section className="dashboard-content">
    <h2>All Documents</h2>
    <p>View the documents associated with your workspace.</p>
    <div className="document-filters">
    
      {["All", "Approved", "Pending", "Under Review"].map((status) => (
        <button
          key={status}
          type="button"
          onClick={() => setDocumentFilter(status)}
        >
          {status}
        </button>
      ))}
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
    <p>Review your invoice amounts, due dates, and payment statuses.</p>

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