import * as React from "react";
import {FC} from "react";
import {IIconProps} from "types";

const TransferSvg: FC<IIconProps> = (props) => (
    <svg
        width={props.width || 20}
        height={props.height || 20}
        viewBox="0 0 18 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            clipRule="evenodd"
            d="M8.334 6.793a6.998 6.998 0 0 0-6.213 6.95v.444a8.253 8.253 0 0 1 6.213-2.981v2.336a.885.885 0 0 0 1.433.695l5.785-4.568a.854.854 0 0 0 0-1.34L9.767 3.76a.885.885 0 0 0-1.433.694v2.338Z"
            stroke={props.color || "#FCFCFD"}
            strokeWidth={1.324}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

export default TransferSvg;
