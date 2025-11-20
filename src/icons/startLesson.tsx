import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const StartLesson: FC<IIconProps> = (props) => (
    <svg
        width={props.width ?? 22}
        height={props.height ?? 22}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            d="M12.688 15.104v1.938c0 .426.24.816.621 1.006l.436.218a2.25 2.25 0 0 0 2.012 0l.435-.218c.381-.19.622-.58.622-1.006v-1.939"
            stroke={props.color ?? "#777E91"}
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            clipRule="evenodd"
            d="m11.346 14.432 2.574 1.285a1.874 1.874 0 0 0 1.672 0l2.571-1.285a.623.623 0 0 0 0-1.115l-2.576-1.285a1.868 1.868 0 0 0-1.672 0l-2.571 1.285a.623.623 0 0 0 .002 1.115Z"
            stroke={props.color ?? "#777E91"}
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M17.669 10.168V5.165c0-.92-.747-1.667-1.668-1.667H5.163c-.92 0-1.667.747-1.667 1.667V15.17c0 .92.747 1.667 1.667 1.667h5.002M8.707 10.167H11M8.707 6.936h5.627"
            stroke={props.color ?? "#777E91"}
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M6.104 10.271a.104.104 0 1 0 0-.208.104.104 0 0 0 0 .208M6.104 7.04a.104.104 0 1 0 0-.208.104.104 0 0 0 0 .209M18.503 13.873v1.5"
            stroke={props.color ?? "#777E91"}
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

export default StartLesson;
