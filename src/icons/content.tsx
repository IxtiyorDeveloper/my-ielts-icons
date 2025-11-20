import * as React from "react"
import { IIconProps } from "../types";

const SvgComponent = (props: IIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width ?? 16}
    height={props.height ?? 16}
    viewBox="0 0 16 16"
    fill="none"
    {...props}
  >
    <path
      fill={props.color || "#fff"}
      fillRule="evenodd"
      d="M8.95.721a2.156 2.156 0 0 0-1.902 0L1.081 3.66a1.037 1.037 0 0 0 0 1.863L7.048 8.46a2.155 2.155 0 0 0 1.902 0l5.967-2.939a1.037 1.037 0 0 0 0-1.863L8.95.72ZM1.115 7.052a.34.34 0 0 1 .302 0l5.631 2.773a2.156 2.156 0 0 0 1.902 0l5.632-2.773a.34.34 0 0 1 .301 0l.034.016a1.037 1.037 0 0 1 0 1.864L8.95 11.87a2.156 2.156 0 0 1-1.902 0L1.081 8.932a1.037 1.037 0 0 1 0-1.864l.034-.016Zm.302 3.409a.34.34 0 0 0-.302 0l-.034.017a1.037 1.037 0 0 0 0 1.863l5.967 2.938a2.157 2.157 0 0 0 1.902 0l5.967-2.938a1.037 1.037 0 0 0 0-1.864l-.034-.016a.34.34 0 0 0-.301 0L8.95 13.234a2.155 2.155 0 0 1-1.902 0L1.417 10.46Z"
      clipRule="evenodd"
    />
  </svg>
)
export default SvgComponent
