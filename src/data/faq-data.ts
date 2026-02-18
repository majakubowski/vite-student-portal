export interface FAQArticle {
    id: number;
    category: string;
    title: string;
    snippet: string;
    date: string;
    views: string;
    author: string;
    image?: string;
    content?: string;
}

export const FAQ_ARTICLES: FAQArticle[] = [
    // APPLICATIONS
    {
        id: 1,
        category: "Applications",
        title: "Writing your personal statement",
        snippet: "Your personal statement is your chance to show us who you are and why you're a great fit for MyUni...",
        date: "2 days ago",
        views: "170 Views",
        author: "Admissions Team",
        image: "/images/faq1.jpg",
        content: `
            <p>Your personal statement is a crucial part of your application. It's your opportunity to tell us about yourself, your motivations, and why you're a good fit for MyUni.</p>
            <h3>What to include</h3>
            <ul>
                <li><strong>Why you want to study the course:</strong> Explain your interest in the subject and what you hope to achieve.</li>
                <li><strong>Your skills and experience:</strong> Highlight relevant achievements, work experience, or volunteering.</li>
            </ul>
        `
    },
    {
        id: 3,
        category: "Applications",
        title: "Selecting your references",
        snippet: "Choose people who can speak to your academic ability and personal character, such as teachers or employers...",
        date: "3 days ago",
        views: "92 Views",
        author: "Admissions Team",
        image: "/images/faq3.jpg",
        content: "<p>Most courses require at least one academic reference. Choose someone who knows your work ethic well.</p>"
    },
    {
        id: 5,
        category: "Applications",
        title: "Do I need to provide a CV?",
        snippet: "A CV is generally required for postgraduate courses and some professional undergraduate programs...",
        date: "2 weeks ago",
        views: "70 Views",
        author: "Admissions Team",
        image: "/images/faq5.jpg",
        content: "<p>Standard UG applications don't usually need a CV, but PG and MBA courses almost always do.</p>"
    },

    // ADMISSIONS
    {
        id: 2,
        category: "Admissions",
        title: "When should I apply?",
        snippet: "We recommend applying as early as possible to ensure you have enough time to arrange accommodation and finance...",
        date: "1 week ago",
        views: "109 Views",
        author: "Sarah Jenkins",
        image: "/images/faq2.jpg",
        content: "<p>The UCAS deadline is typically January, but international students can often apply later.</p>"
    },
    {
        id: 4,
        category: "Admissions",
        title: "Late application consideration",
        snippet: "Late applications are sometimes considered through Clearing or if spaces remain on specific courses...",
        date: "5 days ago",
        views: "78 Views",
        author: "Course Support",
        image: "/images/faq4.jpg",
        content: "<p>If you missed the deadline, check our 'Available Courses' list for the current intake.</p>"
    },
    {
        id: 6,
        category: "Admissions",
        title: "When do applications open?",
        snippet: "Applications usually open in September for the following year's intake...",
        date: "1 month ago",
        views: "60 Views",
        author: "System",
        image: "/images/faq6.jpg",
        content: "<p>Portal doors open mid-September. Get your documents ready in August!</p>"
    },

    // STUDENT LIFE
    {
        id: 7,
        category: "Student Life",
        title: "Accommodation options on campus",
        snippet: "From ensuite rooms to shared flats, we offer a range of housing to suit every budget...",
        date: "12 hours ago",
        views: "245 Views",
        author: "Housing Office",
        content: "<p>We guarantee housing for all first-year students who apply by the June deadline.</p>"
    },
    {
        id: 8,
        category: "Student Life",
        title: "Sports and Societies",
        snippet: "Join over 200 student-led clubs ranging from Football to Robotics...",
        date: "3 days ago",
        views: "112 Views",
        author: "Student Union",
        content: "<p>Getting involved in societies is the best way to make friends and learn new skills.</p>"
    },
    {
        id: 9,
        category: "Student Life",
        title: "Working while studying",
        snippet: "Many students work part-time. Our career center helps find flexible roles on and off campus...",
        date: "1 week ago",
        views: "88 Views",
        author: "Careers Team",
        content: "<p>We recommend no more than 15-20 hours per week during term time.</p>"
    },

    // FINANCE & FEES
    {
        id: 10,
        category: "Finance & Fees",
        title: "Tuition fee payment plans",
        snippet: "We offer flexible installments to help manage your educational costs...",
        date: "4 days ago",
        views: "302 Views",
        author: "Finance Dept",
        content: "<p>You can pay in full upfront for a small discount or opt for our 3-part termly plan.</p>"
    },
    {
        id: 11,
        category: "Finance & Fees",
        title: "Scholarships and Bursaries",
        snippet: "Financial support is available based on academic merit and personal circumstances...",
        date: "1 week ago",
        views: "415 Views",
        author: "Finance Dept",
        content: "<p>Check the 'Apply for Funding' section in your portal after receiving an offer.</p>"
    },

    // SUPPORT SERVICES
    {
        id: 12,
        category: "Support Services",
        title: "Mental Health Support",
        snippet: "Our counseling service provides confidential support for all registered students...",
        date: "2 days ago",
        views: "156 Views",
        author: "Wellbeing Team",
        content: "<p>You can book a 1-to-1 session via the portall or visit our walk-in center in the library.</p>"
    },
    {
        id: 13,
        category: "Support Services",
        title: "Disability and Neurodiversity",
        snippet: "We provide tailored adjustments for students with specific learning requirements...",
        date: "1 month ago",
        views: "94 Views",
        author: "Inclusion Team",
        content: "<p>Register with the disability team early to ensure exam adjustments are in place.</p>"
    }
];