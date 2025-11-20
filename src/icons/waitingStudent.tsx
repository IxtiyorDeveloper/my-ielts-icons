import * as React from "react"

const SvgComponent = (props: JSX.IntrinsicAttributes & React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width ?? 22}
    height={props.height ?? 21}
    viewBox="0 0 22 21"
    fill="none"
    {...props}
  >
    <path
      fill={props.color ?? "#fff"}
      fillOpacity={0.8}
      fillRule="evenodd"
      d="M11 1.77a1.729 1.729 0 1 0 0 3.457 1.729 1.729 0 0 0 0-3.458ZM7.729 3.497a3.271 3.271 0 1 1 6.542 0 3.271 3.271 0 0 1-6.542 0ZM11 9.27h.772v1.957H10.229V9.269h.77ZM2 12.77h.77v6.457h16.458V12.77h1.542v7.228a.771.771 0 0 1-.771.772h-18a.771.771 0 0 1-.771-.772V12.77H2Z"
      clipRule="evenodd"
    />
    <path
      fill={props.color ?? "#fff"}
      fillOpacity={0.8}
      fillRule="evenodd"
      d="M.229 11.998c0-.426.345-.771.77-.771h20a.771.771 0 1 1 0 1.543H1a.771.771 0 0 1-.771-.772Z"
      clipRule="evenodd"
    />
    <path
      fill={props.color ?? "#fff"}
      fillOpacity={0.8}
      fillRule="evenodd"
      d="M5.229 11.227c0-2.004 1.624-3.5 3.628-3.5h4.286c2.004 0 3.628 1.496 3.628 3.5H15.23c0-1.152-.934-1.958-2.086-1.958H8.857c-1.152 0-2.085.806-2.085 1.958H5.229Z"
      clipRule="evenodd"
    />
  </svg>
)
export default SvgComponent
