import * as React from "react"
import {IIconProps} from "types";

const UserHashSvg = (props: IIconProps) => (
    <svg
        width={props.width ?? 17}
        height={props.height ?? 17}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <ellipse
            cx={7.885}
            cy={4.873}
            rx={3.502}
            ry={3.543}
            stroke={props.color ?? "#DDFADC"}
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M1.293 14.67c0-2.072 1.66-3.752 3.708-3.752h2.13M11.596 10.5v5.002M14.068 10.5v5.002M10.36 14.253h4.944M10.36 11.75h4.944"
            stroke={props.color ?? "#DDFADC"}
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

export default UserHashSvg;
