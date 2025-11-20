import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const DeleteThree: FC<IIconProps> = (props) => (
    <svg
        width={props.width ?? 50}
        height={props.height ?? 50}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            clipRule="evenodd"
            d="M33.619 43.749h-17.25a4.17 4.17 0 0 1-4.156-3.86l-1.87-25.307h29.238l-1.806 25.296a4.168 4.168 0 0 1-4.156 3.87v0Z"
            stroke={props.color ?? "#E92857"}
            strokeWidth={3.125}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M24.999 22.918v12.5M8.332 14.585h33.333M35.415 14.583l-2.11-5.629a4.167 4.167 0 0 0-3.902-2.704h-8.808a4.167 4.167 0 0 0-3.903 2.704l-2.11 5.63M32.146 22.918l-.896 12.5M17.855 22.918l.896 12.5"
            stroke={props.color ?? "#E92857"}
            strokeWidth={3.125}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

export default DeleteThree;
