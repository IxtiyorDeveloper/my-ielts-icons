import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const CalendarAmazonSvg: FC<IIconProps> = (props) => (
    <svg
        width={props.width || 20}
        height={props.height || 20}
        fill="none"
        viewBox='0 0 20 20'
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            d="M6.249 2.5V5M13.749 2.5V5"
            stroke={props.color || "#323232"}
            strokeWidth={1.25}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <rect
            x={2.5}
            y={3.75}
            width={15}
            height={13.75}
            rx={2.5}
            stroke={props.color || "#323232"}
            strokeWidth={1.25}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M13.79 8.333a.042.042 0 1 0-.083 0 .042.042 0 0 0 .083 0M10.04 8.333a.042.042 0 1 0-.083 0 .042.042 0 0 0 .083 0M13.335 13.01v-1.666h-1.667"
            stroke={props.color || "#323232"}
            strokeWidth={1.25}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M6.668 12a4.104 4.104 0 0 0 4.984.837 3.675 3.675 0 0 0 1.47-1.47M6.29 8.333a.042.042 0 1 0-.083 0 .042.042 0 0 0 .083 0"
            stroke={props.color || "#323232"}
            strokeWidth={1.25}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

export default CalendarAmazonSvg;
