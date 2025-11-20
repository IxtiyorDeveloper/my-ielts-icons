import * as React from "react";
import { IIconProps } from "types";
const SvgComponent = (props: IIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 22}
    height={props.height || 21}
    viewBox="0 0 22 21"
    fill="none"
    {...props}
  >
    <path
      stroke={props.color || "#6F767E"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M10.999 3.492v1.25M14.123 5.587 14.75 4.5M16.41 7.871l1.087-.627M17.254 10.995h1.25M3.496 10.995h1.25M5.591 7.871l-1.087-.627M7.875 5.587 7.248 4.5M10.999 17.25v1.25M7.248 17.493l.627-1.087M5.591 14.119l-1.087.627M17.497 14.746l-1.087-.627M14.123 16.406l.627 1.087M9.332 9.34a1.629 1.629 0 0 1 1.654-1.26 1.596 1.596 0 0 1 1.68 1.495c0 1.123-1.605 1.494-1.605 2.24M11.154 13.823a.093.093 0 1 1-.185 0 .093.093 0 0 1 .185 0"
    />
  </svg>
);
export default SvgComponent;
