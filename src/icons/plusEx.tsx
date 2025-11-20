import * as React from "react";
import {FC} from "react";
import {IIconProps} from "types";

const PlusEx: FC<IIconProps> = (props) => (
    <svg
        {...props}
        width={props.width || 12}
        height={props.height || 12}
        viewBox={`0 0 12 12`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M11.0013 6.83464H6.83464V11.0013C6.83464 11.4596 6.45964 11.8346 6.0013 11.8346C5.54297 11.8346 5.16797 11.4596 5.16797 11.0013V6.83464H1.0013C0.542969 6.83464 0.167969 6.45964 0.167969 6.0013C0.167969 5.54297 0.542969 5.16797 1.0013 5.16797H5.16797V1.0013C5.16797 0.542969 5.54297 0.167969 6.0013 0.167969C6.45964 0.167969 6.83464 0.542969 6.83464 1.0013V5.16797H11.0013C11.4596 5.16797 11.8346 5.54297 11.8346 6.0013C11.8346 6.45964 11.4596 6.83464 11.0013 6.83464Z"
            fill={props?.color ?? "#23262F"}/>
    </svg>
);

export default PlusEx;
