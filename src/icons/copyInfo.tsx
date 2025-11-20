import * as React from "react"

const SvgComponent = (props: JSX.IntrinsicAttributes & React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width ?? 15}
    height={props.height ?? 18}
    viewBox="0 0 15 18"
    fill="none"
    {...props}
  >
    <path
      fill={props.color ?? "#777E90"}
      d="M8.82 17.333H2.604A2.607 2.607 0 0 1 0 14.73V5.907a2.607 2.607 0 0 1 2.604-2.604h6.218a2.607 2.607 0 0 1 2.604 2.604v8.822a2.607 2.607 0 0 1-2.604 2.604ZM2.604 4.605c-.718 0-1.302.584-1.302 1.302v8.822c0 .718.584 1.302 1.302 1.302h6.218c.718 0 1.302-.584 1.302-1.302V5.907c0-.718-.584-1.302-1.302-1.302H2.603Zm11.426 8.496v-9.83A2.607 2.607 0 0 0 11.425.667H4.198a.651.651 0 1 0 0 1.302h7.227c.718 0 1.302.584 1.302 1.302v9.83a.65.65 0 1 0 1.302 0Z"
    />
  </svg>
)
export default SvgComponent
