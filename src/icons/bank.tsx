import * as React from "react";
import {IIconProps} from "types";

const BankSvg = (props: IIconProps) => (
    <svg
        width={props.width || 16}
        height={props.height || 16}
        viewBox='0 0 16 16'
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            d="m8 .701 8 3.2v1.067h-1.067c0 .144-.057.27-.17.375a.575.575 0 0 1-.405.158H1.642a.575.575 0 0 1-.404-.158.495.495 0 0 1-.171-.375H0V3.9l8-3.2ZM2.133 6.035h2.134v6.4h1.066v-6.4h2.134v6.4h1.066v-6.4h2.134v6.4h1.066v-6.4h2.134v6.4h.491c.156 0 .29.052.404.158.114.105.171.23.171.375v.533H1.067v-.533c0-.145.057-.27.17-.375a.575.575 0 0 1 .405-.159h.491v-6.4Zm13.292 8c.156 0 .29.052.404.158.114.105.171.23.171.375v1.066H0v-1.066c0-.145.057-.27.17-.375a.575.575 0 0 1 .405-.159h14.85Z"
            fill={props.color || "#23262F"}
        />
    </svg>
);

export default BankSvg;
