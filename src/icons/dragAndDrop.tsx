import * as React from "react"
import { IIconProps } from "../types";
const SvgComponent = (props: IIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 8}
    height={props.height || 12}
    viewBox="0 0  8 12"
    fill="none"
    {...props}
  >
    <path
      fill={props.color || "#B1B5C4"}
      d="M1.75 3a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM6.25 3a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM1.75 7.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM6.25 7.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM1.75 12a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3ZM6.25 12a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Z"
    />
  </svg>
)
export default SvgComponent
