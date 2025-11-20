import * as React from "react";
import {FC} from "react";
import {IIconProps} from "types";

const OpenBoxSvg: FC<IIconProps> = (props) => (
    <svg
        width={props.width || 20}
        height={props.height || 20}
        fill="none"
        viewBox='0 0 20 20'
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            d="M9.978 2.493c-.596.006-1.172.126-1.615.338-.766.367-5.026 2.474-5.026 2.474.629.314 1.45.728 2.5 1.25l6.64-3.333c-.288-.144-.594-.3-.78-.391-.507-.248-1.124-.345-1.72-.338Zm4.297 1.615L7.608 7.44c.398.197 1.295.673 1.406.728.519.26 1.461.26 1.98 0l5.65-2.864s-1.34-.684-2.37-1.197ZM2.504 6.659v5.782c0 1.007.683 2.101 1.588 2.551l5.079 2.5V9.915a3.62 3.62 0 0 1-.912-.286l-5.286-2.63a1.612 1.612 0 0 1-.47-.339Zm15 0s-.16.185-.469.339l-5.286 2.63c-.258.128-.68.255-.912.286v7.579l5.078-2.5c.906-.45 1.589-1.545 1.589-2.552V6.659Z"
            fill={props.color || "#777E91"}
        />
    </svg>
);

export default OpenBoxSvg;
