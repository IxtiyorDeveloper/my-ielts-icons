import * as React from "react";
import { IIconProps } from "types";

function EyeViewSvg(props: IIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={props.width ?? 16}
      height={props.height ?? 16}
      viewBox="0 0 16 16"
      fill="none"
      {...props}
    >
      <path
        clipRule="evenodd"
        d="M2.079 8.312a.658.658 0 010-.624c1.26-2.332 3.59-4.354 5.92-4.354s4.66 2.022 5.922 4.355a.658.658 0 010 .623C12.66 10.645 10.33 12.667 8 12.667s-4.66-2.022-5.921-4.355z"
        stroke={props.color ?? "#353945"}
        strokeWidth={1.11}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        clipRule="evenodd"
        d="M9.414 6.586a2 2 0 11-2.828 2.828 2 2 0 012.828-2.828z"
        stroke={props.color ?? "#353945"}
        strokeWidth={1.11}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default EyeViewSvg;
