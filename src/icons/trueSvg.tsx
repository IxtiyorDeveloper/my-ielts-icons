import * as React from "react"

const SvgComponent = (props: JSX.IntrinsicAttributes & React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width ?? 12}
    height={props.height ?? 9}
    viewBox="0 0 12 9"
    fill="none"
    {...props}
  >
    <path
      fill={props.color ?? "#44B26B"}
      d="M11.243-.003a.764.764 0 0 0-.539.207L4.174 6.65c-.193.19-.387.154-.538-.07L1.389 3.267a.776.776 0 0 0-1.054-.207.747.747 0 0 0-.21 1.035L2.371 7.41c.677.997 1.995 1.124 2.856.276l6.554-6.422a.75.75 0 0 0 0-1.059.765.765 0 0 0-.538-.207Z"
    />
  </svg>
)
export default SvgComponent
