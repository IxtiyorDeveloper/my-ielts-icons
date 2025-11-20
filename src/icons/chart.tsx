import * as React from "react";
import { IIconProps } from "types";

const ChartSvg = (props: IIconProps) => (
    <svg
        width={props.width || 20}
        height={props.height || 20}
        fill="none"
        viewBox="0 0 20 20"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            clipRule="evenodd"
            d="M8.75 5A6.25 6.25 0 1 0 15 11.25H8.75V5Z"
            stroke={props.color || "#353945"}
            strokeWidth={1.25}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            clipRule="evenodd"
            d="M17.501 8.333A5.833 5.833 0 0 0 11.668 2.5v5.833h5.833Z"
            stroke={props.color || "#353945"}
            strokeWidth={1.25}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

export default ChartSvg;
