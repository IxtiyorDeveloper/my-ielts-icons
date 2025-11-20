import * as React from "react";
import { IIconProps } from "types";

function MicrophoneSvg(props: IIconProps) {
  return (
    <svg
      width={props.width || 20}
      height={props.height || 20}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M10.003 15.836v2.5M7.5 18.335h5M6.969 3.635A3.328 3.328 0 0113.335 5v5M3.543 3.543L16.46 16.46M6.668 6.668v3.333a3.333 3.333 0 005.69 2.357M15.917 9.168v.75c0 .79-.158 1.54-.438 2.228"
        stroke={props.color || "#777E91"}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.086 9.168v.75a5.917 5.917 0 005.917 5.917 5.894 5.894 0 004.14-1.694"
        stroke={props.color || "#777E91"}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default MicrophoneSvg;
