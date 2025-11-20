import * as React from "react"
import { IIconProps } from "../types";
const SvgComponent = (props: IIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={14}
    height={14}
    fill="none"
    {...props}
  >
    <path
      fill={props.color || "#777E91"}
      d="M3.51 2.277a.584.584 0 0 0-.584.584v6.416h-1.75l2.333 2.334 2.333-2.334h-1.75V2.861a.584.584 0 0 0-.583-.584Zm4.082.584a.584.584 0 0 0 0 1.166h4.667a.584.584 0 0 0 0-1.166H7.592Zm0 2.333a.584.584 0 0 0 0 1.167h3.5a.584.584 0 0 0 0-1.167h-3.5Zm0 2.333a.584.584 0 0 0 0 1.167h2.334a.584.584 0 0 0 0-1.167H7.592Zm0 2.334a.584.584 0 0 0 0 1.166H8.76a.584.584 0 0 0 0-1.166H7.592Z"
    />
  </svg>
)
export default SvgComponent
