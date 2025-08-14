import { PrimaryButton } from "@/Components/ReUseAbleComponents/Buttons/Buttons";
import Link from "next/link";
import { FaExclamationTriangle } from "react-icons/fa";

export default function NotFoundPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-[var(--gray-background)] px-6 py-16 text-center">
            <div className="bg-[var(--white)] shadow-lg p-10 rounded-2xl max-w-xl w-full">
                <div className="flex justify-center mb-6">
                    <FaExclamationTriangle className="text-[var(--yellow)] text-5xl" />
                </div>
                <h1 className="text-5xl font-bold text-[var(--blue)] mb-4">
                    404
                </h1>
                <h2 className="text-2xl font-semibold text-[var(--dark-gray)] mb-2">
                    Page Not Found
                </h2>
                <p className="text-[var(--gray)] mb-6">
                    Oops! The page you're looking for doesn’t exist or has been moved.
                </p>
                <Link href="/">
                    <PrimaryButton buttonName={"Go to Homepage"} />
                </Link>
            </div>
        </div>
    );
}
