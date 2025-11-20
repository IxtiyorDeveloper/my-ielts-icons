import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const MapSvg: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 20}
    height={props.height || 20}
    fill="none"
    viewBox="0 0 20 20"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M7.499 15.834v-12.5M12.499 11.666v5.747M17.5 10.834v4.443a.83.83 0 0 1-.568.79L12.76 17.46a.822.822 0 0 1-.524-.002l-4.472-1.49a.832.832 0 0 0-.528 0l-3.64 1.212a.833.833 0 0 1-1.096-.79V5.51c0-.358.23-.677.57-.79L6.973 3.42a1.667 1.667 0 0 1 1.054 0l1.14.38"
      stroke={props.color || "#777E91"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M11.668 5.416c0 1.365 1.49 2.824 2.34 3.545a.913.913 0 0 0 1.153 0c.85-.721 2.34-2.18 2.34-3.545"
      stroke={props.color || "#777E91"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M14.585 5.208a.208.208 0 1 1-.001.417.208.208 0 0 1 .002-.417"
      stroke={props.color || "#777E91"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M11.668 5.417v0A2.917 2.917 0 0 1 14.585 2.5v0A2.917 2.917 0 0 1 17.5 5.417v0"
      stroke={props.color || "#777E91"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default MapSvg;
