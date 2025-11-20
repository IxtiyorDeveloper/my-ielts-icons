import * as React from "react";
import { IIconProps } from "types";

function NotAnswerCallSvg(props: IIconProps) {
  return (
    <svg
      width={props.width || 24}
      height={props.height || 24}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M18.365 3.352L12 8.998 5.637 3.352"
        stroke={props.color || "#fff"}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M18.434 21H20a2 2 0 002-2v-1.014c0-1.029-.528-1.986-1.402-2.583C18.441 13.932 15.401 13 12 13c-3.401 0-6.441.932-8.598 2.404C2.528 16.001 2 16.958 2 17.986V19a2 2 0 002 2h1.566a1.5 1.5 0 001.5-1.5v-1.363c0-.307.181-.591.467-.702a12.395 12.395 0 014.467-.81c1.621 0 3.141.296 4.467.81a.749.749 0 01.467.702V19.5a1.5 1.5 0 001.5 1.5z"
        stroke={props.color || "#fff"}
      />
      <path
        d="M9 3.352H5.638v3.364"
        stroke={props.color || "#fff"}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default NotAnswerCallSvg;
