import * as React from "react";
import {FC} from "react";
import {IIconProps} from "types";

const GroupNSvg: FC<IIconProps> = (props) => (
    <svg
        width={props.width ?? 20}
        height={props.height ?? 20}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            d="M7.5 2.5H5A2.5 2.5 0 0 0 2.5 5v2.5M13.332 17.5h1.667a2.5 2.5 0 0 0 2.5-2.5v-2.5"
            stroke={props.color ?? "#DDFADC"}
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <circle
            cx={13.333}
            cy={4.999}
            stroke={props.color ?? "#DDFADC"}
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            r={3.333}
        />
        <path
            d="m17.501 9.167-1.81-1.81"
            stroke={props.color ?? "#DDFADC"}
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            clipRule="evenodd"
            d="M10 11.67v4.12a.845.845 0 0 1-.792.829 6.103 6.103 0 0 0-2.958.882 6.16 6.16 0 0 0-3.118-.89.671.671 0 0 1-.632-.663v-4.277a.826.826 0 0 1 .893-.834 6.541 6.541 0 0 1 2.857.862 6.541 6.541 0 0 1 2.857-.862.826.826 0 0 1 .893.834Z"
            stroke={props.color ?? "#DDFADC"}
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M6.249 11.697V17.5"
            stroke={props.color ?? "#DDFADC"}
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

export default GroupNSvg;
