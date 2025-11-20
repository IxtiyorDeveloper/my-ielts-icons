import * as React from "react";
import {IIconProps} from "types";

const StarFillSvg = (props: IIconProps) => (
    <svg
        width={props.width ?? 10}
        height={props.height ?? 10}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            d="M4.319.47a.733.733 0 0 1 1.368 0l.953 2.4a.246.246 0 0 0 .208.156l2.393.199c.65.053.916.873.427 1.31L7.852 6.16a.253.253 0 0 0-.077.242l.58 2.683c.145.67-.598 1.17-1.148.772L5.146 8.364a.243.243 0 0 0-.286 0L2.8 9.856c-.55.398-1.293-.102-1.148-.772l.58-2.683a.252.252 0 0 0-.077-.242L.338 4.535c-.49-.437-.222-1.257.427-1.31l2.393-.199a.246.246 0 0 0 .208-.156L4.32.47Z"
            fill={props.color ?? "#E92857"}
        />
    </svg>
);

export default StarFillSvg;
