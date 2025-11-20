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
      d="M3 1c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h5a.5.5 0 0 0 0-1H3c-.563 0-1-.437-1-1V3c0-.563.437-1 1-1h7c.563 0 1 .437 1 1v1a.5.5 0 0 0 1 0V3c0-1.1-.9-2-2-2H3Z"
    />
    <path
      fill={props.color ?? "#353945"}
      d="M11.5 5A3.508 3.508 0 0 0 8 8.5c0 1.186.598 2.237 1.506 2.87v3.13a.5.5 0 0 0 .778.415l1.216-.813 1.216.813a.5.5 0 0 0 .778-.415v-3.13A3.499 3.499 0 0 0 15 8.5C15 6.573 13.427 5 11.5 5Zm0 1C12.887 6 14 7.113 14 8.5S12.887 11 11.5 11A2.492 2.492 0 0 1 9 8.5C9 7.113 10.113 6 11.5 6Zm-.994 5.854a3.479 3.479 0 0 0 1.988 0v1.71l-.716-.479a.5.5 0 0 0-.556 0l-.716.48v-1.711ZM4 3.5a.5.5 0 1 0 0 1h1.5a.5.5 0 1 0 0-1H4Zm0 2a.5.5 0 1 0 0 1h3a.5.5 0 1 0 0-1H4Zm0 2a.5.5 0 1 0 0 1h1.5a.5.5 0 1 0 0-1H4Z"
    />
  </svg>
)
export default SvgComponent
