import * as React from "react"
import { IIconProps } from "../types";

const SvgComponent = (props:IIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={22}
    height={23}
    fill="none"
    viewBox="0 0 22 23"
    {...props}
  >
    <path
      stroke={props.color ?? "#B1B5C3"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M11.002 17.465a.459.459 0 1 1 0-.917.459.459 0 0 1 0 .917M11.002 11.963a.458.458 0 1 1 0-.917.458.458 0 0 1 0 .917M11.002 6.46a.459.459 0 1 1 0-.917.459.459 0 0 1 0 .917"
    />
  </svg>
)
export default SvgComponent
