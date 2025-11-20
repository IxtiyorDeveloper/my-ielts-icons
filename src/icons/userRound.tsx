import * as React from "react"
import {IIconProps} from "types";

const UserRoundSvg = (props: IIconProps) => (
    <svg
        width={props.width || 18}
        height={props.height || 18}
        fill="none"
        viewBox='0 0 18 18'
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            d="M8.951 2.998a6.002 6.002 0 1 1 0 12.005M6.902 14.634a6.001 6.001 0 0 1-1.806-1.038M5.096 4.404c.536-.45 1.148-.801 1.806-1.039M3.045 7.958c.12-.69.361-1.354.712-1.96M3.045 10.041c.12.69.361 1.354.712 1.96"
            stroke={props.color || "#323232"}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M11.668 11.668a1.404 1.404 0 0 0-.353-.512v0a1.406 1.406 0 0 0-.956-.377H7.641c-.355 0-.697.135-.957.377v0a1.417 1.417 0 0 0-.352.512"
            stroke={props.color || "#323232"}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <circle
            cx={8.999}
            cy={7.833}
            r={1.501}
            stroke={props.color || "#323232"}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

export default UserRoundSvg;
