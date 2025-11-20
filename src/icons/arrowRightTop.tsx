import * as React from "react";
import {FC} from "react";
import {IIconProps} from "types";

const ArrowRightTopSvg: FC<IIconProps> = (props) => (
    <svg
        width={props.width || 10}
        height={props.height || 10}
        fill='none'
        viewBox='0 0 10 10'
        xmlns='http://www.w3.org/2000/svg'
        {...props}
    >
        <path
            d='m9.125.875-8.25 8.25M3.332.833l5.792.04.041 5.793'
            stroke={props.color || "#353945"}
            strokeWidth={1.5}
            strokeLinecap='round'
            strokeLinejoin='round'
        />
    </svg>
);

export default ArrowRightTopSvg;
