import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const SvgComponent: FC<IIconProps> = (props) => (
  <svg
    width={props.width ?? 14}
    height={props.height ?? 14}
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M5.543 1.746a.875.875 0 1 0 0 1.75.875.875 0 0 0 0-1.75Zm2.917 0a.875.875 0 1 0 0 1.75.875.875 0 0 0 0-1.75ZM5.543 4.663a.875.875 0 1 0 0 1.75.875.875 0 0 0 0-1.75Zm2.917 0a.875.875 0 1 0 0 1.75.875.875 0 0 0 0-1.75ZM5.543 7.579a.875.875 0 1 0 0 1.751.875.875 0 0 0 0-1.75Zm2.917 0a.875.875 0 1 0 0 1.751.875.875 0 0 0 0-1.75Zm-2.917 2.917a.875.875 0 1 0 0 1.75.875.875 0 0 0 0-1.75Zm2.917 0a.875.875 0 1 0 0 1.75.875.875 0 0 0 0-1.75Z"
      fill="#000"
    />
  </svg>
);

export default SvgComponent;
