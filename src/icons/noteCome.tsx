import * as React from "react";
import { IIconProps } from "types";

const NotComeSvg = (props: IIconProps) => (
  <svg
    width={props.width ?? 26}
    height={props.height ?? 26}
    fill="none"
    viewBox="0 0 16 16"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <circle cx={8} cy={8} r={8} fill={props.bgColor ?? "#E92857"} />
    <path
      d="m5.332 5.334 5.333 5.333M10.665 5.334l-5.333 5.333"
      stroke={props.color ?? "#FCFCFD"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default NotComeSvg;
