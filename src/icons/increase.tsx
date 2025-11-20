import * as React from "react"
import { FC } from "react";
import { IIconProps } from "../types";
const SvgComponent : FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 15}
    height={props.height || 9}
    fill="none"
    {...props}
  >
    <path
      fill={props.color || "#44B26B"}
      fillRule="evenodd"
      stroke={props.bgColor || "#44B26B"}
      strokeWidth={0.4}
      d="M13.841 1.159a.542.542 0 0 1 0 .766L8.693 7.073a.542.542 0 0 1-.767 0L5.6 4.747 1.918 8.428a.542.542 0 0 1-.766-.766l4.065-4.065a.542.542 0 0 1 .766 0L8.31 5.924l4.765-4.765a.542.542 0 0 1 .766 0Z"
      clipRule="evenodd"
    />
    <path
      fill={props.color || "#44B26B"}
      fillRule="evenodd"
      stroke={props.bgColor || "#44B26B"}
      strokeWidth={0.4}
      d="M9.664 1.542A.542.542 0 0 1 10.206 1h3.252a.542.542 0 0 1 .542.542v3.252a.542.542 0 0 1-1.084 0v-2.71h-2.71a.542.542 0 0 1-.542-.542Z"
      clipRule="evenodd"
    />
  </svg>
)
export default SvgComponent
