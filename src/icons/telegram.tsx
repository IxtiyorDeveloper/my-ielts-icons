import * as React from "react"
import {IIconProps} from "types";

const TelegramSvg = (props:IIconProps) => (
    <svg
        width={20}
        height={20}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            d="M10 20c5.523 0 10-4.477 10-10S15.523 0 10 0 0 4.477 0 10s4.477 10 10 10Z"
            fill="url(#a)"
        />
        <path
            d="M3.723 10.488c1.17-.644 2.474-1.181 3.694-1.721a192.14 192.14 0 0 1 6.33-2.564c.414-.138 1.158-.273 1.23.34-.04.869-.204 1.732-.316 2.595-.286 1.898-.617 3.79-.939 5.681-.111.63-.9.956-1.405.553-1.214-.82-2.437-1.632-3.636-2.47-.392-.4-.028-.972.322-1.257 1-.985 2.06-1.822 3.008-2.859.255-.617-.5-.097-.749.063-1.369.943-2.704 1.944-4.147 2.773-.737.405-1.596.059-2.333-.168-.66-.273-1.628-.549-1.059-.966Z"
            fill="#fff"
        />
        <defs>
            <linearGradient
                id="a"
                x1={7.501}
                y1={0.834}
                x2={2.501}
                y2={12.5}
                gradientUnits="userSpaceOnUse"
            >
                <stop stopColor="#37AEE2" />
                <stop offset={1} stopColor="#1E96C8" />
            </linearGradient>
        </defs>
    </svg>
)

export default TelegramSvg
