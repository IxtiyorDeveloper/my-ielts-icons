import * as React from "react";
import {FC} from "react";
import {IIconProps} from "types";

const FilterSvg: FC<IIconProps> = (props) => (
    <svg
        width={props.width || 16}
        height={props.height || 16}
        fill="none"
        viewBox='0 0 16 16'
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            d="M3.33 4.66a.667.667 0 0 0 0 1.333h9.334a.667.667 0 0 0 0-1.334H3.331Zm1.334 2.666a.667.667 0 0 0 0 1.333h6.667a.667.667 0 0 0 0-1.333H4.664Zm1.333 2.667a.667.667 0 0 0 0 1.333h4a.667.667 0 0 0 0-1.333h-4Z"
            fill={props.color || "#353945"}
        />
    </svg>
);

export default FilterSvg;
