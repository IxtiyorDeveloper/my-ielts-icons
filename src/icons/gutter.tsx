import * as React from "react";
import { IIconProps } from "../types";

const SVGComponent = (props: IIconProps) => (
  <svg
    width={props.width ?? 34}
    height={props.height ?? 32}
    viewBox="0 0 34 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M13.7518 2.27979V15.9996M13.7518 29.7193V15.9996M13.7518 15.9996H2.5376M2.5376 15.9996L7.71135 10.8258M2.5376 15.9996L7.71135 21.1733"
      stroke={props?.color ?? "#B1B5C3"}
      strokeWidth={1.32883}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M20.2516 29.7192V15.9995M20.2516 2.2797V15.9995M20.2516 15.9995H31.4658M31.4658 15.9995L26.2921 21.1732M31.4658 15.9995L26.2921 10.8257"
      stroke={props?.color ?? "#B1B5C3"}
      strokeWidth={1.32883}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
export default SVGComponent;
