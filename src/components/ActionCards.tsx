import { Link } from "@tanstack/react-router";
import { UserPlus, ListTodo, ClipboardList, HelpCircle, MoveRight } from "lucide-react";

const ACTIONS = [
    {
        title: "Apply now",
        description: "Start your application to MyUni here.",
        linkText: "Apply now",
        icon: <UserPlus className="w-8 h-8 text-myuni-red group-hover:text-white transition-colors" />,
        to: "/apply",
    },
    {
        title: "My programme applications",
        description: "View and manage your application(s) to MyUni here.",
        linkText: "Manage here",
        icon: <ClipboardList className="w-8 h-8 text-myuni-red group-hover:text-white transition-colors" />,
        to: "/my-applications",
    },
    {
        title: "My tasks",
        description: "View, access and complete all your tasks here.",
        linkText: "Manage here",
        icon: <ListTodo className="w-8 h-8 text-myuni-red group-hover:text-white transition-colors" />,
        to: "/my-tasks",
    },
    {
        title: "My enquiries",
        description: "Make a new enquiry to the university using our form or webchat. You can view the status of all enquiries here too.",
        linkText: "Manage here",
        icon: <HelpCircle className="w-8 h-8 text-myuni-red group-hover:text-white transition-colors" />,
        to: "/my-enquiries",
    },
];

export default function ActionCards() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6 h-full">
            {ACTIONS.map((action, index) => (
                <Link
                    key={index}
                    to={action.to}
                    className="group bg-white p-4 md:p-8 border-b-4 border-myuni-red rounded-xl shadow-md hover:shadow-lg hover:bg-myuni-red transition-all duration-300 flex flex-col h-[180px] md:h-[300px]"
                >
                    <div className="mb-2 md:mb-6 transition-colors group-hover:text-white">{action.icon}</div>
                    <h3 className="text-base md:text-xl font-bold text-slate-800 group-hover:text-white transition-colors mb-1 md:mb-3 leading-tight md:leading-snug">
                        {action.title}
                    </h3>
                    <p className="text-slate-600 group-hover:text-white transition-colors text-[11px] md:text-sm mb-auto line-clamp-2 md:line-clamp-3">
                        {action.description}
                    </p>
                    <div className="flex items-center gap-2 text-myuni-red group-hover:text-white transition-colors font-bold text-xs md:text-sm mt-2 md:mt-6">
                        {action.linkText} <MoveRight className="w-3 h-3 md:w-4 md:h-4 text-myuni-red group-hover:text-white" />
                    </div>
                </Link>
            ))}
        </div>
    );
}
