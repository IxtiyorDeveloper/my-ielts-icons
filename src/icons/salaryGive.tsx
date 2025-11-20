import * as React from "react"
import { IIconProps } from "../types";
const SvgComponent = (props: IIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 20}
    height={props.height || 20}
    fill="none"
    {...props}
  >
    <mask
      id="a"
      width={16}
      height={16}
      x={2}
      y={2}
      maskUnits="userSpaceOnUse"
      style={{
        maskType: "luminance",
      }}
    >
      <path
        fill={props.color || "#fff"}
        stroke="#fff"
        strokeWidth={1.5}
        d="M17.25 17.25V2.75H2.75v14.5h14.5Z"
      />
    </mask>
    <g
      stroke={props.color || "#fff"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeMiterlimit={10}
      strokeWidth={1.5}
      mask="url(#a)"
    >
      <path d="M2.625 10.502c0-.688.583-1.157 1.188-1.125.208.01.418.081.609.223l3.683 2.76a3.125 3.125 0 0 0 3.79 0l3.683-2.76a1.127 1.127 0 0 1 1.797.902v3.748c0 1.726-1.4 3.125-3.125 3.125h-8.5a3.125 3.125 0 0 1-3.125-3.125v-3.748ZM15.875 6.906V5.75c0-1.726-1.4-3.125-3.125-3.125H7.312A3.125 3.125 0 0 0 4.188 5.75v1.156" />
      <path d="M8.828 9.313c.531.21 1.055.28 1.297.28.518 0 .938-.419.938-.937s-.454-.937-1.047-.937c-.688 0-1.157-.42-1.157-.938s.42-.937.938-.937c.279 0 .625.031 1.187.25M10.047 5.844v-.625M10.047 9.594v.625" />
    </g>
  </svg>
)
export default SvgComponent
