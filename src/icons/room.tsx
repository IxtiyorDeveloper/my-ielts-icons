import * as React from "react";
import {IIconProps} from "types";

const RoomSvg = (props: IIconProps) => (
    <svg
        width={props.width ?? 20}
        height={props.height ?? 20}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        {...props}
    >
        <path
            clipRule="evenodd"
            d="M4.999 2.5h10c.92 0 1.666.746 1.666 1.667v11.666c0 .921-.745 1.667-1.666 1.667h-10c-.921 0-1.667-.746-1.667-1.667V4.167c0-.921.746-1.667 1.667-1.667Z"
            stroke={props.color ?? "#DDFADC"}
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M7.499 9.166v1.667"
            stroke={props.color ?? "#DDFADC"}
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            clipRule="evenodd"
            d="M3.332 4.169v11.663a1.666 1.666 0 0 0 2.412 1.49l3.333-1.666c.565-.284.922-.86.922-1.492V5.836c0-.632-.357-1.209-.922-1.491L5.744 2.678A1.666 1.666 0 0 0 3.332 4.17Z"
            stroke={props.color ?? "#DDFADC"}
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

export default RoomSvg;
