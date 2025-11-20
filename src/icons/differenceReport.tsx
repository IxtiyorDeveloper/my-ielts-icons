import * as React from "react";
import {FC} from "react";
import {IIconProps} from "types";

const DifferenceSvg: FC<IIconProps> = (props) => (
    <svg
        width={props.width || 18}
        height={props.height || 18}
        fill="none"
        viewBox='0 0 18 18'
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            d="M14.334 7.665V4.33c0-.737-.597-1.334-1.334-1.334H4.33c-.737 0-1.334.597-1.334 1.334v9.337c0 .737.597 1.334 1.334 1.334h3.335M7 11h.667M7 8.332h3.335"
            stroke={props.color || "#777E91"}
            strokeWidth={1.2}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M5.08 11.083a.083.083 0 1 0 0-.167.083.083 0 0 0 0 .167M5.08 8.415a.083.083 0 1 0 0-.167.083.083 0 0 0 0 .167M12.665 15.669a3.001 3.001 0 1 1 0-6.003 3.001 3.001 0 0 1 0 6.003"
            stroke={props.color || "#777E91"}
            strokeWidth={1.2}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="m14.79 14.79-2.122-2.122V9.672M7 5.665h3.335M5.08 5.749a.083.083 0 1 0 0-.167.083.083 0 0 0 0 .167"
            stroke={props.color || "#777E91"}
            strokeWidth={1.2}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

export default DifferenceSvg;
