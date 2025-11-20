import * as React from "react";
import { IIconProps } from "types";

const FilesSvg = (props: IIconProps) => (
  <svg
    width={props.width || 24}
    height={props.height || 24}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      clipRule="evenodd"
      d="M7 21h10.5a2.5 2.5 0 0 0 2.5-2.5V8.372a3 3 0 0 0-.879-2.122L16.75 3.88A3 3 0 0 0 14.628 3H7.5A2.5 2.5 0 0 0 5 5.5V19a2 2 0 0 0 2 2Z"
      stroke={props.color || "#777E91"}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M19.976 8H16.5A1.5 1.5 0 0 1 15 6.5V3.023M16 12h-3.75M16 16h-3.75M9 11.875a.125.125 0 1 0 0 .25.125.125 0 0 0 0-.25M9 15.875a.125.125 0 1 0 0 .25.125.125 0 0 0 0-.25"
      stroke={props.color || "#777E91"}
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default FilesSvg;
