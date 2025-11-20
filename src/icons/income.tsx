import * as React from "react";
import { IIconProps } from "types";

const IncomeSvg = (props: IIconProps) => (
  <svg
    width={props.width || 16}
    height={props.height || 16}
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M2.667 1.994A.667.667 0 0 0 2 2.66v8.667a2.667 2.667 0 0 0 2.667 2.667h8.666a.667.667 0 0 0 0-1.334H4.667a1.333 1.333 0 0 1-1.334-1.333V2.66a.667.667 0 0 0-.666-.666Zm2.666 1.333a.675.675 0 0 0-.479.187.686.686 0 0 0 0 .959l2.333 2.333c.311.311.853.521 1.292.521h1.042c.085 0 .273.085.333.146l1.854 1.854H9.333v1.333h4A.667.667 0 0 0 14 9.994v-4h-1.333v2.374l-1.854-1.854c-.311-.31-.853-.52-1.292-.52H8.479a.685.685 0 0 1-.333-.146L5.813 3.514a.675.675 0 0 0-.48-.187Z"
      fill={props.color || "#000"}
    />
  </svg>
);

export default IncomeSvg;
