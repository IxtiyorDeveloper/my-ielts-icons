import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 18}
    height={props.height || 18}
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      clipRule="evenodd"
      d="M12.62 15.508H5.382c-.8 0-1.447-.648-1.447-1.447V8.994c0-.8.647-1.447 1.447-1.447h7.238c.8 0 1.447.648 1.447 1.447v5.067c0 .8-.648 1.447-1.447 1.447Z"
      stroke={props.color || "#fff"}
      strokeWidth={1.32}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M11.896 5.38a2.89 2.89 0 0 0-5.693-.707M11.896 7.554V5.383"
      stroke={props.color || "#fff"}
      strokeWidth={1.32}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default SvgComponent;
