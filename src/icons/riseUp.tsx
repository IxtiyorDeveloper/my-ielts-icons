import * as React from "react"
import { FC } from "react";
import { IIconProps } from "../types";
const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 12}
    height={props.height || 13}
    viewBox="0 0 12 13"
    fill="none"
    {...props}
  >
    <path
      fill={props.color || "#B1B5C4"}
      d="M10.725 9.875a.525.525 0 0 1 0 1.05h-9.45a.525.525 0 0 1 0-1.05h9.45ZM10.2 2c.29 0 .525.235.525.525V5.15a.525.525 0 0 1-1.05 0V3.792L6.371 7.096a.525.525 0 0 1-.693.044l-.05-.044-1.203-1.204-2.254 2.254a.525.525 0 1 1-.742-.742l2.625-2.625a.525.525 0 0 1 .742 0L6 5.983 8.932 3.05H7.575a.525.525 0 0 1-.521-.464l-.004-.061c0-.29.235-.525.525-.525H10.2Z"
    />
  </svg>
)
export default SvgComponent
