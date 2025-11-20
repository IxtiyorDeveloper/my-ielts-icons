import * as React from "react"
import { IIconProps } from "../types";
const SvgComponent = (props:IIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 13}
    height={props.height || 8}
    viewBox="0 0 13 8"
    fill="none"
    {...props}
  >
    <path
      fill={props.color || "#6084FF"}
      d="M9.84.268a.81.81 0 0 0-.03 1.149l.487.513H.813a.813.813 0 0 0 0 1.625h9.484l-.487.513a.812.812 0 1 0 1.18 1.118l1.787-1.885a.812.812 0 0 0 0-1.118L10.989.298A.812.812 0 0 0 9.84.268ZM7.79 7.084a.813.813 0 0 1-.813.812H.813a.813.813 0 0 1 0-1.625h6.163c.449 0 .813.364.813.813Z"
    />
  </svg>
)
export default SvgComponent
