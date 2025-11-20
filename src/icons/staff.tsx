import * as React from "react";
import {IIconProps} from "types";

const Staff = (props: IIconProps) => (
    <svg
        width={props.width ?? 16}
        height={props.height ?? 16}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        viewBox={`0 0 16 16`}
        {...props}
    >
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M9.878 2.778a2.656 2.656 0 1 1-3.756 3.756 2.656 2.656 0 0 1 3.756-3.756M8 9.34c3.036 0 6 1.311 6 3.328v.667a.667.667 0 0 1-.667.666H2.667A.667.667 0 0 1 2 13.335v-.667C2 10.65 4.964 9.34 8 9.34"
            fill={props.color ?? "#323232"}
        />
    </svg>
);

export default Staff;
