import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const CalendarHateSvg: FC<IIconProps> = (props) => (
    <svg
        width={props.width ?? 32}
        height={props.height ?? 32}
        viewBox='0 0 32 32'
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            d="M15.966 3.989c-.953.01-1.875.202-2.583.541-1.227.588-8.042 4-8.042 4l9.083 4.542c.83.414 2.337.416 3.168 0l9.165-4.5c.002 0-6.125-3.106-8.041-4.042-.81-.396-1.797-.552-2.75-.541ZM4.008 10.656v9.25c0 1.612 1.092 3.363 2.541 4.083l8.125 4V15.863a5.791 5.791 0 0 1-1.458-.458l-8.458-4.208c-.494-.245-.75-.541-.75-.541Zm24 0s-.256.295-.75.54L18.8 15.406a5.797 5.797 0 0 1-1.459.459v12.125l8.125-4c1.448-.72 2.542-2.47 2.542-4.083v-9.25Z"
            fill={props.color ?? "#777E91"}
        />
    </svg>
);

export default CalendarHateSvg;
