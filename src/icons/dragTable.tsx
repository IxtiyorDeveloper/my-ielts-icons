import * as React from "react"

const SvgComponent = (props: JSX.IntrinsicAttributes & React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width ?? 20}
    height={props.height ?? 20}
    fill="none"
    {...props}
  >
    <circle
      cx={1.429}
      cy={1.429}
      r={1.429}
      fill={props.color ?? "#777E90"}
      transform="matrix(1 0 0 -1 5.71 17.129)"
    />
    <circle
      cx={1.429}
      cy={1.429}
      r={1.429}
      fill={props.color ?? "#777E90"}
      transform="matrix(1 0 0 -1 11.429 17.129)"
    />
    <circle
      cx={1.429}
      cy={1.429}
      r={1.429}
      fill={props.color ?? "#777E90"}
      transform="matrix(1 0 0 -1 5.71 11.438)"
    />
    <circle
      cx={1.429}
      cy={1.429}
      r={1.429}
      fill={props.color ?? "#777E90"}
      transform="matrix(1 0 0 -1 11.429 11.438)"
    />
    <circle
      cx={1.429}
      cy={1.429}
      r={1.429}
      fill={props.color ?? "#777E90"}
      transform="matrix(1 0 0 -1 5.71 5.747)"
    />
    <circle
      cx={1.429}
      cy={1.429}
      r={1.429}
      fill={props.color ?? "#777E90"}
      transform="matrix(1 0 0 -1 11.429 5.747)"
    />
  </svg>
)
export default SvgComponent
