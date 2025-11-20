import * as React from "react";
import { IIconProps } from "types";

function BackSpaceSvg(props: IIconProps) {
  return (
    <svg
      width={props.width ?? 32}
      height={props.height ?? 24}
      viewBox="0 0 32 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M5.936 1.964A4 4 0 019.38 0H28a4 4 0 014 4v16a4 4 0 01-4 4H9.38a4 4 0 01-3.444-1.964l-4.732-8a4 4 0 010-4.072l4.732-8z"
        fill="#777E91"
      />
      <path
        d="M16.668 8.664l6.667 6.667M23.335 8.664l-6.667 6.667"
        stroke="#fff"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default BackSpaceSvg;
