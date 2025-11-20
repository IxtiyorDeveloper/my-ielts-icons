import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const LittleShareOutlineSvg: FC<IIconProps> = (props) => (
    <svg
        width={props.width || 16}
        height={props.height || 16}
        fill="none"
        viewBox='0 0 16 16'
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            clipRule="evenodd"
            d="M8.668 8.731v2.046c0 .578.686.882 1.114.494l4.02-3.644a.666.666 0 0 0-.016-1.002l-4.02-3.412a.666.666 0 0 0-1.098.508v1.624C5.026 5.345 2 7.593 2 11.333v.753C3.232 9.63 5.792 8.731 8.668 8.731Z"
            stroke={props.color || "#323232"}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

export default LittleShareOutlineSvg;
