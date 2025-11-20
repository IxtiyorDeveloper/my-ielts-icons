import * as React from "react"

const SvgComponent = (props: JSX.IntrinsicAttributes & React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width ?? 14}
    height={props.height ?? 14}
    viewBox="0 0 14 14"
    fill="none"
    {...props}
  >
    <path
      fill={props.color || "#44B26B"}
      fillRule="evenodd"
      d="M7 1.5a5.5 5.5 0 1 0 5.257 3.877.5.5 0 0 1 .955-.295A6.5 6.5 0 1 1 8.345.64a.5.5 0 0 1-.206.978A5.525 5.525 0 0 0 7 1.5Zm3.41-.313a.5.5 0 0 1 .518-.48l1.815.07a.5.5 0 0 1 .48.48l.071 1.815a.5.5 0 0 1-1 .039l-.026-.672-1.547 1.548a.5.5 0 0 1-.708-.707l1.548-1.549-.672-.026a.5.5 0 0 1-.48-.518ZM7 2.5a.5.5 0 0 1 .5.5v.848h.018a1.857 1.857 0 0 1 1.857 1.857.5.5 0 1 1-1 0 .858.858 0 0 0-.857-.857H7.5v1.66h.053a1.822 1.822 0 1 1 0 3.644H7.5V11a.5.5 0 0 1-1 0v-.848h-.053A1.82 1.82 0 0 1 4.625 8.33a.5.5 0 0 1 1 0c0 .454.368.822.822.822H6.5V7.509h-.045a1.83 1.83 0 0 1 0-3.66H6.5V3a.5.5 0 0 1 .5-.5Zm-.5 2.348h-.045a.83.83 0 0 0 0 1.66H6.5v-1.66Zm1 2.66v1.644h.053a.822.822 0 0 0 0-1.643H7.5Z"
      clipRule="evenodd"
    />
  </svg>
)
export default SvgComponent
