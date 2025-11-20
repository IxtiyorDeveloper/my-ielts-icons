import * as React from "react"
import { FC } from "react";
import { IIconProps } from "../types";
const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 18}
    height={props.height || 18}
    viewBox="0 0 18 18"
    fill="none"
    {...props}
  >
    <path
      fill={props.color || "#353945"}
      stroke={props.secondColor || "#353945"}
      strokeWidth={0.27}
      d="M8.986 1.102a7.87 7.87 0 0 0-7.875 7.875 7.87 7.87 0 0 0 7.875 7.875 7.87 7.87 0 0 0 7.875-7.875 7.87 7.87 0 0 0-7.875-7.875Zm0 14.52a6.64 6.64 0 0 1-6.644-6.645 6.64 6.64 0 0 1 6.644-6.645 6.64 6.64 0 0 1 6.645 6.645 6.64 6.64 0 0 1-6.645 6.644Z"
    />
    <path
      fill={props.color || "#353945"}
      stroke={props.secondColor || "#353945"}
      strokeWidth={0.27}
      d="M8.986 5.063a.615.615 0 0 0-.615.615V9.64a.615.615 0 1 0 1.23 0V5.678a.615.615 0 0 0-.615-.615ZM8.983 12.669a.83.83 0 1 0 0-1.661.83.83 0 0 0 0 1.66Z"
    />
  </svg>
)
export default SvgComponent
