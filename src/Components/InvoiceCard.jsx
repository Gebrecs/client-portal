
function InvoiceCard({ invoice }) {
    const statusClass = invoice.status.toLowerCase();
  
    return (
      <article className="invoice-card">
        <div className="invoice-info">
          <div>
            <h3>{invoice.invoiceNumber}</h3>
            <p>{invoice.description}</p>
            <p className="invoice-due-date">
              Due {invoice.dueDate}
            </p>
          </div>
  
          <div className="invoice-payment">
            <strong>${invoice.amount.toLocaleString()}</strong>
            <span className={`invoice-status status-${statusClass}`}>
              {invoice.status}
            </span>
          </div>
        </div>
      </article>
    );
  }
  
  export default InvoiceCard;
  