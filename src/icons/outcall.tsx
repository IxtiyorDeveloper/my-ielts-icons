import * as React from "react"
import { IIconProps } from "../types";
const SvgComponent = (props: IIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 66}
    height={props.height || 66}
    fill="none"
    viewBox="0 0 66 66"
    {...props}
  >
    <path
      stroke={props.color || "#fff"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={5}
      d="M26.768 39.23c-3.9-3.9-6.84-8.266-8.793-12.696-.41-.937-.17-2.034.553-2.757l2.73-2.73c2.237-2.237 2.237-5.4.284-7.353l-3.91-3.91a6.665 6.665 0 0 0-9.427 0l-2.173 2.17c-2.47 2.47-3.5 6.033-2.834 9.566 1.647 8.71 6.707 18.247 14.87 26.41 8.164 8.164 17.7 13.224 26.41 14.87 3.534.667 7.097-.363 9.567-2.833l2.17-2.17a6.665 6.665 0 0 0 0-9.427l-3.91-3.91a4.997 4.997 0 0 0-7.07 0l-3.01 3.014c-.723.723-1.82.966-2.757.553-4.43-1.957-8.8-4.9-12.7-8.797Z"
      clipRule="evenodd"
    />
    <path
      stroke={props.color || "#fff"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={5}
      d="M63 23V3H43M43 23 63 3"
    />
  </svg>
)
export default SvgComponent
