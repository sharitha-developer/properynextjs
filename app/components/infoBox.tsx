import Link from "next/link";
type buttonInfo = {
    text: string,
    Link: string,
    backgroundColor: string
}
export default function infoBox({ heading, buttonInfo, backgroundColor = "bg-gray-100", textColor = "text-gray-800", children }: { heading: string, buttonInfo: buttonInfo, backgroundColor: string, textColor: string, children: string }) {
    return (
        <div className={`${backgroundColor} p-6 rounded-lg shadow-md`}>
            <h2 className={`${textColor} text-2xl font-bold`}>{heading}</h2>
            <p className={`${textColor} mt-2 mb-4`}>
                {children}
            </p>
            <Link
                href={buttonInfo.Link}
                className={`${buttonInfo.backgroundColor} inline-block text-white rounded-lg px-4 py-2 hover:bg-gray-700`}
            >
                {buttonInfo.text}
            </Link>
        </div>
    );
}