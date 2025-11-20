import * as React from "react"
import { IIconProps } from "../types";

const SvgComponent = (props: IIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width ?? 16}
    height={props.height ?? 13}
    fill="none"
    {...props}
    viewBox="0 0 16 13"
  >
    <path
      fill={props.color ?? "#777E91"}
      fillRule="evenodd"
      d="M5.75 1.75a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5ZM2 4a3.75 3.75 0 1 1 7.5 0A3.75 3.75 0 0 1 2 4Zm9.22.97a.75.75 0 0 1 1.06 0l.97.97.97-.97a.75.75 0 1 1 1.06 1.06l-.97.97.97.97a.75.75 0 0 1-1.06 1.06l-.97-.97-.97.97a.75.75 0 0 1-1.06-1.06l.97-.97-.97-.97a.75.75 0 0 1 0-1.06ZM2.152 9.505C3.106 8.869 4.38 8.5 5.75 8.5c1.37 0 2.645.369 3.598 1.005.948.632 1.652 1.588 1.652 2.745a.75.75 0 1 1-1.5 0c0-.5-.304-1.044-.984-1.497-.675-.45-1.65-.753-2.766-.753-1.115 0-2.091.303-2.766.753-.68.453-.984.998-.984 1.497a.75.75 0 1 1-1.5 0c0-1.157.704-2.113 1.652-2.745Z"
      clipRule="evenodd"
    />
  </svg>
)
export default SvgComponent
