import * as React from "react"

const SvgComponent = (props: JSX.IntrinsicAttributes & React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width ?? 16}
    height={props.height ?? 16}
    viewBox="0 0 16 16"
    fill="none"
    {...props}
  >
    <path
      fill={props.color ?? "#353945"}
      fillRule="evenodd"
      d="M7.7 1.4a3.019 3.019 0 1 0 0 6.037 3.019 3.019 0 0 0 0-6.037ZM3.28 4.419a4.419 4.419 0 1 1 8.837 0 4.419 4.419 0 0 1-8.837 0ZM4.637 11.463A3.238 3.238 0 0 0 1.4 14.7a.7.7 0 1 1-1.4 0 4.638 4.638 0 0 1 4.637-4.637h2.26a.7.7 0 0 1 0 1.4h-2.26Z"
      clipRule="evenodd"
    />
    <path
      fill={props.color ?? "#23262F"}
      fillRule="evenodd"
      d="M9.301 15.074a.6.6 0 0 1 0-.849l4.95-4.95a.6.6 0 0 1 .849.849l-4.95 4.95a.6.6 0 0 1-.849 0Z"
      clipRule="evenodd"
    />
    <path
      fill={props.color ?? "#23262F"}
      fillRule="evenodd"
      d="M13.8 14.679a.6.6 0 0 1-.604.596l-3.475-.025a.6.6 0 0 1-.595-.596L9.1 11.18a.6.6 0 0 1 1.2-.009l.02 2.884 2.884.02a.6.6 0 0 1 .596.605Z"
      clipRule="evenodd"
    />
  </svg>
)
export default SvgComponent
