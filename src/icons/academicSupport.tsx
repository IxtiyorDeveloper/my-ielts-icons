import * as React from "react";
import { IIconProps } from "../types";
import { bgColors } from "../styles/theme";
const SvgComponent = (props: IIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 20}
    height={props.height || 20}
    fill="none"
    {...props}
  >
    <path
      stroke={props.color || bgColors.yourShadow}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M17.5 11.667V15a2.5 2.5 0 0 1-2.5 2.5h-.833M8.333 2.5H5A2.5 2.5 0 0 0 2.5 5v2.5"
    />
    <circle
      cx={14.166}
      cy={5.833}
      r={3.333}
      stroke={props.color || bgColors.yourShadow}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
    />
    <path
      stroke={props.color || bgColors.yourShadow}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M15.333 6.042h-1.375V4.667"
    />
    <circle
      cx={6.666}
      cy={11.25}
      r={2.083}
      stroke={props.color || bgColors.yourShadow}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
    />
    <path
      stroke={props.color || bgColors.yourShadow}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M10.833 17.5c0-1.15-.932-2.083-2.083-2.083H4.583c-1.15 0-2.083.933-2.083 2.083"
    />
  </svg>
);
export default SvgComponent;
