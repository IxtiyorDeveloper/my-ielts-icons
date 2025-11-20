import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={16}
    height={16}
    viewBox="0 0 16 16"
    fill="none"
    {...props}
  >
    <path
      stroke={props.color || "#B1B5C4"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M13.333 5.336H2.667A.667.667 0 0 0 2 6.003v1.333c0 .368.299.667.667.667h10.666A.667.667 0 0 0 14 7.336V6.003a.667.667 0 0 0-.667-.667Z"
      clipRule="evenodd"
    />
    <path
      stroke={props.color || "#B1B5C4"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M8 14.003V5.336M10.464 4.406c-.718.748-1.85.926-2.398.926"
    />
    <path
      stroke={props.color || "#B1B5C4"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M8.068 5.334s-.33-2.077.48-2.92M10.466 4.408c.529-.551.529-1.444 0-1.995a1.318 1.318 0 0 0-1.917 0M5.537 4.406c.719.748 1.85.926 2.398.926"
    />
    <path
      stroke={props.color || "#B1B5C4"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M7.935 5.334s.33-2.077-.48-2.92M5.538 4.408a1.451 1.451 0 0 1 0-1.995c.529-.55 1.387-.55 1.916 0M12.667 8v5.333a.667.667 0 0 1-.666.667H4a.667.667 0 0 1-.667-.667V8"
    />
  </svg>
);
export default SvgComponent;
