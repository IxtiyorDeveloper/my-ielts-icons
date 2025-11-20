import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const PaymentDSvg: FC<IIconProps> = (props) => (
    <svg
        width={props.width ?? 50}
        height={props.height ?? 50}
        fill="none"
        viewBox='0 0 50 50'
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            d="M38.24 35.6c7.347-7.218 7.347-18.8 0-26.018-7.349-7.219-19.134-7.219-26.48 0s-7.348 18.8 0 26.019"
            stroke={props.color ?? "#44B26B"}
            strokeWidth={4.167}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            clipRule="evenodd"
            d="M8.54 43.753h33.332H8.54Z"
            stroke={props.color ?? "#44B26B"}
            strokeWidth={4.167}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M24.999 12.5v2.604M24.999 33.335V30.73M30.183 18.751c-.136-2.033-1.813-3.646-3.88-3.646H23.45a3.656 3.656 0 0 0-3.656 3.657 3.66 3.66 0 0 0 2.767 3.548l4.88 1.225a3.657 3.657 0 0 1-.889 7.204h-2.854c-2.07 0-3.748-1.617-3.881-3.654"
            stroke={props.color ?? "#44B26B"}
            strokeWidth={4.167}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

export default PaymentDSvg;
