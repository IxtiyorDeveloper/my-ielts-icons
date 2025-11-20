import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 16}
    height={props.height || 16}
    viewBox="0 0 16 16"
    fill="none"
    {...props}
  >
    <path
      stroke={props.color || "#B1B5C4"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M10.71 8.083h-3.1"
    />
    <circle
      cx={8.01}
      cy={7.682}
      r={6.003}
      stroke={props.color || "#B1B5C4"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
    />
    <path
      stroke={props.color || "#B1B5C4"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M7.609 8.08V4.344"
    />
  </svg>
);
export default SvgComponent;
