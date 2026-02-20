export const Spinner = ({ className = "" }: { className?: string }) => {
    return (
        <div className={`flex items-center justify-center p-12 ${className}`}>
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-myuni-red"></div>
        </div>
    );
};
