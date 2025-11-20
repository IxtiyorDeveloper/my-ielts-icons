import * as React from "react";
import { IIconProps } from "types";

const BanUserSvg = (props: IIconProps) => (
  <svg
    width={props.width || 20}
    height={props.height || 20}
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M8.332 10.001V2.918c0-.69.56-1.25 1.25-1.25v0c.69 0 1.25.56 1.25 1.25v7.083M8.332 4.582c0-.69-.56-1.25-1.25-1.25v0c-.69 0-1.25.56-1.25 1.25v5.417"
      stroke={props.color || "#777E91"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M10.832 4.582c0-.69.56-1.25 1.25-1.25v0c.69 0 1.25.56 1.25 1.25v7.083l1.584-1.584a1.295 1.295 0 0 1 1.832 0v0c.436.437.504 1.121.162 1.634l-2.927 4.39a5 5 0 0 1-4.16 2.227H8.332a5 5 0 0 1-5-5V6.249c0-.69.56-1.25 1.25-1.25v0c.69 0 1.25.56 1.25 1.25"
      stroke={props.color || "#777E91"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default BanUserSvg;
