export type Task = {
    id: string;
    programme: string;
    subject: string;
    dueDate: string;
    status: string;
};

export type Enquiry = {
    id: string;
    caseNumber: string;
    topic: string;
    enquiryType: string;
    status: string;
    dateCreated: string;
};

export type Appointment = {
    id: string;
    appointmentId: string;
    type: string;
    startDate: string;
    endDate: string;
    status: string;
};

export type Application = {
    id: string;
    programme: string;
    startDate: string;
    status: string;
    createdOn: string;
    links: { label: string; to: string }[];
};

export const TASKS: Task[] = [
    {
        id: "1",
        programme: "BSc Intercalated Degree",
        subject: "Address Declaration",
        dueDate: "20/11/2025",
        status: "Cancelled",
    },
    {
        id: "2",
        programme: "BSc Mathematics",
        subject: "Provide offer evidence",
        dueDate: "11/12/2025",
        status: "Completed",
    },
    {
        id: "3",
        programme: "BSc Intercalated Degree",
        subject: "Review Your Student Visa Data",
        dueDate: "12/12/2025",
        status: "Cancelled",
    },
    {
        id: "4",
        programme: "BSc Mathematics",
        subject: "Provide offer evidence",
        dueDate: "16/12/2025",
        status: "Cancelled",
    }
];

export const ENQUIRIES: Enquiry[] = [
    {
        id: "1",
        caseNumber: "CAS-01416-F8W6N7",
        topic: "test",
        enquiryType: "General Inquiry",
        status: "New enquiry / submitted",
        dateCreated: "21/01/2025 11:43 AM",
    },
    {
        id: "2",
        caseNumber: "CAS-01328-L5F5S7",
        topic: "ghgh",
        enquiryType: "Admissions",
        status: "New enquiry / submitted",
        dateCreated: "27/05/2024 9:38 AM",
    }
];

export const APPOINTMENTS: Appointment[] = [
    {
        id: "1",
        appointmentId: "CA-2023-1222",
        type: "Interview",
        startDate: "26/12/2023 8:00 AM",
        endDate: "26/12/2023 9:00 AM",
        status: "Scheduled",
    }
];

export const APPLICATIONS: Application[] = [
    {
        id: "PA-2025-154383",
        programme: "BSc Mathematics",
        startDate: "2026/27 academic year",
        status: "Draft",
        createdOn: "16/11/2025",
        links: [
            { label: "Continue application", to: "." },
            { label: "Delete application", to: "." }
        ]
    },
    {
        id: "PA-2025-154382",
        programme: "BSc Mathematics",
        startDate: "2026/27 academic year",
        status: "Conditional offer accepted",
        createdOn: "16/11/2025",
        links: [
            { label: "Application details", to: "." }
        ]
    },
    {
        id: "PA-2025-154355",
        programme: "BSc Intercalated Degree",
        startDate: "2025/26 academic year",
        status: "Conditional offer accepted",
        createdOn: "05/11/2025",
        links: [
            { label: "Application details", to: "." }
        ]
    }
];
