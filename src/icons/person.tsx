import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const PersonSvg: FC<IIconProps> = (props) => (
    <svg
        width={props.width ?? 34}
        height={props.height ?? 34}
        fill="none"
        viewBox='0 0 34 34'
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            d="M17.001 24.2v5.553M4.25 29.747v-2.084a4.25 4.25 0 0 1 3.417-4.168l4.031-.806c.334-.067.68.002.962.19v0a7.823 7.823 0 0 0 8.68 0v0c.282-.188.628-.257.962-.19l4.032.806a4.25 4.25 0 0 1 3.416 4.168v2.084M22.665 10.48v3.686A5.667 5.667 0 0 1 17 19.833v0a5.667 5.667 0 0 1-5.667-5.667V10.48M19.977 18.992l1.026 4.104M14.026 18.992 13 23.095"
            stroke={props.color ?? "#777E91"}
            strokeWidth={2.55}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            clipRule="evenodd"
            d="m8.639 9.149 6.31 3.124a4.63 4.63 0 0 0 4.104 0l6.311-3.124a1.508 1.508 0 0 0 0-2.71l-6.31-3.123a4.63 4.63 0 0 0-4.105 0L8.64 6.44a1.508 1.508 0 0 0 0 2.709Z"
            stroke={props.color ?? "#777E91"}
            strokeWidth={2.55}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M26.208 7.844v3.683"
            stroke={props.color ?? "#777E91"}
            strokeWidth={2.55}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

export default PersonSvg;
