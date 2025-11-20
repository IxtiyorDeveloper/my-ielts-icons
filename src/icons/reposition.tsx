import * as React from "react";
import { IIconProps } from "../types";
const RepositionSvg = (props: IIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 20}
    height={props.height || 20}
    fill="none"
    viewBox="0 0 20 20"
    {...props}
  >
    <path
      stroke={props.color || '#6084FF'}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M8.889 17.503 10 16.392 8.889 15.28M17.411 11.672c.524.32.868.867.926 1.478 0 1.364-2.167 2.528-5.233 3.008"
    />
    <path
      stroke={props.color || '#6084FF'}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M2.59 11.672a1.946 1.946 0 0 0-.927 1.478c0 1.79 3.732 3.242 8.337 3.242"
    />
    <path
      stroke={props.color || '#6084FF'}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M12.851 11.698h-5.7a.486.486 0 0 1-.485-.484v-.394a2.034 2.034 0 0 1 2.028-2.028h2.614a2.034 2.034 0 0 1 2.027 2.028v.394a.486.486 0 0 1-.484.484v0ZM10 6.371a1.937 1.937 0 1 1-.002-3.875A1.937 1.937 0 0 1 10 6.371v0Z"
      clipRule="evenodd"
    />
  </svg>
);
export default RepositionSvg;
