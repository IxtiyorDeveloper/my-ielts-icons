import * as React from "react";
import {FC} from "react";
import {IIconProps} from "types";

const PrimaryCheck: FC<IIconProps> = (props) => (
    <svg
        width={props.width ?? 14}
        height={props.height ?? 14}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M2.5.25h9a2.25 2.25 0 0 1 2.25 2.25v9a2.25 2.25 0 0 1-2.25 2.25h-9A2.25 2.25 0 0 1 .25 11.5v-9A2.25 2.25 0 0 1 2.5.25Zm4.298 9.457 3.427-4.5v-.022a.755.755 0 0 0-1.2-.915L6.19 8.02 4.967 6.46a.75.75 0 1 0-1.184.923l1.83 2.332a.75.75 0 0 0 1.184-.008Z"
            fill={props.color ?? "#FFCF00"}
        />
    </svg>
);

export default PrimaryCheck;
