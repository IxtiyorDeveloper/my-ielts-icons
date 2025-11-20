import * as React from "react"
import { IIconProps } from "../types";
const SvgComponent = (props:IIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 62}
    height={props.height || 62}
    viewBox="0 0 62 62"
    fill="none"
    {...props}
  >
    <path
      stroke={props.color || "#fff"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={5}
      d="M27.18 34.808c-3.9-3.9-6.84-8.266-8.793-12.696-.413-.937-.17-2.034.554-2.757l2.73-2.727c2.236-2.236 2.236-5.4.283-7.353L18.04 5.362a6.665 6.665 0 0 0-9.427 0L6.44 7.535c-2.47 2.47-3.5 6.033-2.834 9.567 1.647 8.71 6.707 18.246 14.87 26.41 8.164 8.163 17.7 13.223 26.41 14.87 3.534.666 7.097-.364 9.567-2.834l2.17-2.17a6.665 6.665 0 0 0 0-9.426l-3.91-3.91a4.997 4.997 0 0 0-7.07 0l-3.01 3.013c-.723.723-1.82.967-2.757.553-4.43-1.956-8.796-4.9-12.696-8.8Z"
      clipRule="evenodd"
    />
  </svg>
)
export default SvgComponent
