export const IconsSvg = ({option}:{option:string}) => {

 switch (option) {
        case 'CAJA': return (
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="64"
                height="64"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <rect x="3" y="5" width="18" height="14" rx="2"></rect>
                <path d="M3 10h18"></path>
                <circle cx="12" cy="14.5" r="2"></circle>
            </svg>
        )
        case 'ASESOR': return (

            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="64"
                height="64"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <circle cx="12" cy="8" r="4"></circle>
                <path d="M5 20c1.5-3 4-5 7-5s5.5 2 7 5"></path>
                <path d="M16 11l2 2 4-4"></path>
            </svg>
        )

        default: null

    }

}