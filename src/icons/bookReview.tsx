import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const BookReviewSvg: FC<IIconProps> = (props) => (
    <svg
        width={props.width || 22}
        height={props.height || 22}
        fill="none"
        viewBox='0 0 22 22'
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            d="M10.999 7.663V5.05"
            stroke={props.color || "#353945"}
            strokeWidth={1.25}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            clipRule="evenodd"
            d="M17.297 18.502h-3.833a1.667 1.667 0 0 1-1.388-.742l-1.694-2.543a1.296 1.296 0 0 1 .3-1.755 1.36 1.36 0 0 1 1.758.185l.687.687V9.749a1.25 1.25 0 0 1 2.501 0v2.102l2.308.376a1.667 1.667 0 0 1 1.386 1.853l-.37 2.962a1.667 1.667 0 0 1-1.655 1.46Z"
            stroke={props.color || "#353945"}
            strokeWidth={1.25}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M7.665 13.645a5.247 5.247 0 0 0-2.912.582.838.838 0 0 1-1.257-.716V5.826a1.653 1.653 0 0 1 .677-1.348A5.306 5.306 0 0 1 11 5.05a5.306 5.306 0 0 1 6.827-.572c.43.314.681.815.677 1.348v3.506"
            stroke={props.color || "#353945"}
            strokeWidth={1.25}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

export default BookReviewSvg;
