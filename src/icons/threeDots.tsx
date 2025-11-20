import * as React from "react"

const SvgComponent = (props: JSX.IntrinsicAttributes & React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width ?? 14}
    height={props.height ?? 4}
    viewBox="0 0 14 4"
    fill="none"
    {...props}
  >
    <path
      fill={props.color ?? "#23262F"}
      fillRule="evenodd"
      d="M13.168 1.998a1.167 1.167 0 1 0-2.333 0 1.167 1.167 0 0 0 2.333 0ZM8.166 1.998a1.167 1.167 0 1 0-2.333 0 1.167 1.167 0 0 0 2.333 0ZM3.164 1.998a1.167 1.167 0 1 0-2.334 0 1.167 1.167 0 0 0 2.334 0Z"
      clipRule="evenodd"
    />
  </svg>
)
export default SvgComponent
