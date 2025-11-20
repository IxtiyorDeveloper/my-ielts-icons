import * as React from "react"
import { IIconProps } from "../types";

const SvgComponent = (props: IIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props?.width ?? 21}
    height={props?.height ?? 20}
    viewBox="0 0 21 20"
    fill="none"
    {...props}
  >
    <path
      fill={props.color ?? "#23262F"}
      d="M8.74 15.28H7.073a.557.557 0 0 1-.555-.556v-10c0-.306.25-.556.555-.556H8.74c.306 0 .556.25.556.556v10c0 .305-.25.555-.556.555Zm5.556 0h-1.667a.557.557 0 0 1-.556-.556v-10c0-.306.25-.556.556-.556h1.667c.305 0 .555.25.555.556v10c0 .305-.25.555-.555.555Z"
    />
  </svg>
)
export default SvgComponent
