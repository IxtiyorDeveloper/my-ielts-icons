import * as React from "react"

const SvgComponent = (props: JSX.IntrinsicAttributes & React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width ?? 22}
    height={props.height ?? 28}
    viewBox="0 0 22 28"
    fill="none"
    {...props}
  >
    <path
      fill={props.color ?? "#777E90"}
      fillRule="evenodd"
      d="M10.875 8.453a2.88 2.88 0 1 0 0 5.76 2.88 2.88 0 0 0 0-5.76Zm-5.12 2.88a5.12 5.12 0 1 1 10.24 0 5.12 5.12 0 0 1-10.24 0Z"
      clipRule="evenodd"
    />
    <path
      fill={props.color ?? "#777E90"}
      fillRule="evenodd"
      d="M10.875 3.12a8.213 8.213 0 0 0-8.213 8.213c0 3.072 2.09 6.47 4.406 9.24a39.592 39.592 0 0 0 3.807 3.942 39.582 39.582 0 0 0 3.807-3.942c2.316-2.77 4.406-6.168 4.406-9.24a8.213 8.213 0 0 0-8.213-8.213Zm0 22.88-.711.865-.003-.002-.006-.006-.024-.019-.084-.071a38.11 38.11 0 0 1-1.4-1.261 41.826 41.826 0 0 1-3.298-3.496C3 19.197.422 15.26.422 11.333.422 5.56 5.102.88 10.875.88s10.453 4.68 10.453 10.453c0 3.928-2.576 7.864-4.927 10.677a41.823 41.823 0 0 1-4.697 4.757l-.085.071-.023.02-.007.005-.002.001-.712-.864Zm0 0 .712.864c-.413.34-1.01.34-1.423 0l.711-.864Z"
      clipRule="evenodd"
    />
  </svg>
)
export default SvgComponent
