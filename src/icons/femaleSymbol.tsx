import * as React from "react";
import { IIconProps } from "types";
const SvgComponent = (props: IIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={20}
    height={20}
    viewBox="0 0 20 20"
    fill="none"
    {...props}
  >
    <g clipPath="url(#a)">
      <path
        fill={props.color || "#777E91"}
        fillRule="evenodd"
        d="M10 1.25a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm-6.25 5a6.25 6.25 0 1 1 6.875 6.219v2.53h2.5a.625.625 0 0 1 0 1.25h-2.5v3.126a.625.625 0 1 1-1.25 0V16.25h-2.5a.625.625 0 1 1 0-1.25h2.5v-2.531a6.25 6.25 0 0 1-5.625-6.22Z"
        clipRule="evenodd"
      />
    </g>
    <defs>
      <clipPath id="a">
        <path fill="#fff" d="M0 0h20v20H0z" />
      </clipPath>
    </defs>
  </svg>
);
export default SvgComponent;
