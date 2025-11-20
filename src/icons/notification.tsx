import * as React from "react"
import { IIconProps } from "../types";
const SvgComponent = (props: IIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 18}
    height={props.height || 18}
    viewBox="0 0 18 18"
    fill="none"
    {...props}
  >
    <path
      fill={props?.color || "#fff"}
      fillRule="evenodd"
      d="M1.5 12.447c0-.286.116-.56.321-.757l.772-.746a1.5 1.5 0 0 0 .458-1.083l-.007-2.365A5.978 5.978 0 1 1 15 7.478v2.4c0 .399.158.78.44 1.061l.75.75a1.06 1.06 0 0 1-.75 1.811H12a3 3 0 1 1-6 0H2.553A1.053 1.053 0 0 1 1.5 12.447Zm6 1.053a1.5 1.5 0 0 0 3 0h-3Zm6-3.621A3 3 0 0 0 14.379 12H3.659a3 3 0 0 0 .892-2.144l-.007-2.365a4.478 4.478 0 1 1 8.956-.013v2.4Z"
      clipRule="evenodd"
    />
  </svg>
)
export default SvgComponent
