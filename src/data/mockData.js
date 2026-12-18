
export const projects = [
    {
      id: 1,
      name: "Website Redesign",
      status: "In Progress",
      progress: 65,
      description: "Redesign the website to improve its appearance and usability.",
      deadline: "2026-12-15",
      tasks: [
  {
    id: 1,
    title: "Design homepage",
    completed: true
  },
  {
    id: 2,
    title: "Create navigation",
    completed: true
  },
  {
    id: 3,
    title: "Build contact page",
    completed: false
  },
  {
    id: 4,
    title: "Test responsiveness",
    completed: false
  }
]
    },
    {
      id: 2,
      name: "Client Dashboard",
      status: "Planning",
      progress: 25,
      description: "Develop a dashboard for clients to track their projects and invoices.",
      deadline: "2026-11-30",
      tasks: [
        { id: 1, title: "Design dashboard layout", completed: false },
        { id: 2, title: "Create statistics cards", completed: false },
        { id: 3, title: "Build project overview", completed: false },
        { id: 4, title: "Test dashboard responsiveness", completed: false }
      ]
    },
    {
      id: 3,
      name: "Appointment Booking Site",
      status: "Completed",
      progress: 100,
      description: "Create a website that allows users to book appointments online.",
      deadline: "2026-10-20",
      tasks: [
        { id: 1, title: "Design booking interface", completed: true },
        { id: 2, title: "Create booking form", completed: true },
        { id: 3, title: "Add availability calendar", completed: true },
        { id: 4, title: "Test booking functionality", completed: true }
      ]
    },
    {
        id: 4,
        name: "Travel Journal",
        status: "In Progress",
        progress: 40,
        description: "Develop a travel journal application for users to document their trips.",
        deadline: "2026-12-01",
        tasks: [
        { id: 1, title: "Design travel journal layout", completed: true },
        { id: 2, title: "Create destination cards", completed: false },
        { id: 3, title: "Add travel details page", completed: false },
        { id: 4, title: "Test responsiveness", completed: false }
      ]
    }
  ];


  export const documents = [
    {
      id: 1,
      name: "Website Requirements.pdf",
      type: "PDF",
      date: "Oct 10, 2026",
      status: "Approved",
    },
    {
      id: 2,
      name: "Project Budget.xlsx",
      type: "Excel",
      date: "Oct 12, 2026",
      status: "Pending",
    },
    {
      id: 3,
      name: "Design Proposal.docx",
      type: "Word",
      date: "Oct 15, 2026",
      status: "Under Review",
    },
  ];

  
export const messages = [
  {
    id: 1,
    sender: "Abebe Tadesse",
    subject: "Website redesign update",
    preview: "The latest design is ready for your review.",
    date: "Oct 15, 2026",
    unread: true,
  },
  {
    id: 2,
    sender: "Sara Bekele",
    subject: "Project meeting",
    preview: "Can we schedule a meeting for next week?",
    date: "Oct 14, 2026",
    unread: true,
  },
  {
    id: 3,
    sender: "Project Team",
    subject: "Requirements document",
    preview: "We have uploaded the updated requirements.",
    date: "Oct 12, 2026",
    unread: false,
  },
];



export const invoices = [
  {
    id: 1,
    invoiceNumber: "INV-001",
    description: "Website redesign",
    amount: 1200,
    dueDate: "Oct 25, 2026",
    status: "Pending",
  },
  {
    id: 2,
    invoiceNumber: "INV-002",
    description: "Client dashboard",
    amount: 800,
    dueDate: "Oct 10, 2026",
    status: "Paid",
  },
  {
    id: 3,
    invoiceNumber: "INV-003",
    description: "Appointment booking site",
    amount: 500,
    dueDate: "Oct 30, 2026",
    status: "Overdue",
  },
];
