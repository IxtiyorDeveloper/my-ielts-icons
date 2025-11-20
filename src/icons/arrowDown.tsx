import * as React from "react";
import {FC} from "react";
import {IIconProps} from "types";

const ArrowDownSvg: FC<IIconProps> = (props) => (
    <svg
        width={props.width || 12}
        height={props.height || 40}
        fill="none"
        viewBox='0 0 12 40'
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path d="m6 40 5.774-10H.226L6 40ZM5 0v31h2V0H5Z" fill={props.color || "#E6E8EC"}/>
    </svg>
);

export default ArrowDownSvg;
