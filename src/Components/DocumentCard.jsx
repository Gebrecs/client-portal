function getStatusClassName(status) {
  const statusSlug = status.toLowerCase().replaceAll(" ", "-");
  return `document-status status-${statusSlug}`;
}

function DocumentCard({ document }) {
  return (
    <article className="document-card">
      <div className="document-info">
        <div>
          <h3>{document.name}</h3>
          <p>
            {document.type} · {document.date}
          </p>
        </div>

        <span className={getStatusClassName(document.status)}>
          {document.status}
        </span>
      </div>
    </article>
  );
}

export default DocumentCard;
