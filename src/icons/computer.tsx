import * as React from "react"
import { IIconProps } from "types";
const SvgComponent = (props: IIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 24}
    height={props.height || 24}
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      fill={props.color || "#23262F"}
      d="M20.25 1.5H3.75A2.25 2.25 0 0 0 1.5 3.75v10.5a2.25 2.25 0 0 0 2.25 2.25h4.658a4.192 4.192 0 0 1-1.2 3.75l-.15.15-.053.21a1.5 1.5 0 0 0 .8 1.707c.204.1.428.152.655.153h7.08a1.5 1.5 0 0 0 1.455-1.867l-.053-.203-.15-.15a4.191 4.191 0 0 1-1.2-3.75h4.658a2.25 2.25 0 0 0 2.25-2.25V3.75a2.25 2.25 0 0 0-2.25-2.25ZM3.75 3h16.5a.75.75 0 0 1 .75.75v7.5H3v-7.5A.75.75 0 0 1 3.75 3Zm4.838 18a5.692 5.692 0 0 0 1.162-2.025 5.64 5.64 0 0 0 .21-2.475h4.155A5.724 5.724 0 0 0 15.45 21H8.588Zm11.662-6H3.75a.75.75 0 0 1-.75-.75v-1.5h18v1.5a.75.75 0 0 1-.75.75Z"
    />
  </svg>
)
export default SvgComponent
