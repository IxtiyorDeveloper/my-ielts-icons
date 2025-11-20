import * as React from "react"

const SvgComponent = (props: JSX.IntrinsicAttributes & React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width ?? 18}
    height={props.height ?? 15}
    viewBox="0 0 18 15"
    fill="none"
    {...props}
  >
    <path
      fill={props.color ?? "#44B26B"}
      fillRule="evenodd"
      d="M6.5 2.167a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Zm-4.167 2.5a4.167 4.167 0 1 1 8.334 0 4.167 4.167 0 0 1-8.334 0Zm.17 6.116c1.059-.706 2.475-1.116 3.997-1.116 1.523 0 2.938.41 3.998 1.116 1.054.703 1.835 1.764 1.835 3.05a.833.833 0 0 1-1.666 0c0-.555-.338-1.16-1.094-1.663-.75-.5-1.834-.837-3.073-.837-1.24 0-2.323.337-3.073.837-.756.503-1.094 1.108-1.094 1.663a.833.833 0 0 1-1.666 0c0-1.286.781-2.347 1.836-3.05ZM17.308 6.914a.75.75 0 0 1 0 1.06l-3.055 3.056a.75.75 0 0 1-1.06 0l-1.39-1.389a.75.75 0 0 1 1.06-1.06l.86.858 2.525-2.525a.75.75 0 0 1 1.06 0Z"
      clipRule="evenodd"
    />
  </svg>
)
export default SvgComponent
