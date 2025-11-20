import * as React from "react";
import { IIconProps } from "types";

const SvgComponent = (props: IIconProps) => (
  <svg
    width={props.width ?? 20}
    height={props.height ?? 20}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 20 20"
    {...props}
  >
    <path
      d="M13.332 7.5h1.076c.389 0 .771.09 1.119.264l.545.272c.389.195.72.488.962.85l1.298 1.947"
      stroke={props.color ?? "#777E91"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M13.335 15.69v.143c0 .69-.56 1.25-1.25 1.25H2.918c-.69 0-1.25-.56-1.25-1.25V3.75c0-.69.56-1.25 1.25-1.25h9.167c.69 0 1.25.56 1.25 1.25v7.5"
      stroke={props.color ?? "#777E91"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="m16.668 17.5-3.903-2.12a3.334 3.334 0 0 1-1.144-1.022l-2.224-3.191a1.273 1.273 0 0 1 .144-1.628v0a1.273 1.273 0 0 1 1.8 0l1.711 1.71h1.116M4.168 11.667h1.667M4.168 14.167h3.333M4.402 7.667h2.854M7.501 8.333 6.301 5h-.933l-1.2 3.333"
      stroke={props.color ?? "#777E91"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default SvgComponent;
