import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const AnalystSvg: FC<IIconProps> = (props) => (
  <svg
    width={props.width || 16}
    height={props.height || 16}
    fill="none"
    viewBox="0 0 16 16"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M8.992 5.371a.333.333 0 0 0-.333.333v7.334c0 .184.15.333.333.333h1.333c.185 0 .334-.15.334-.333V5.704a.333.333 0 0 0-.334-.333H8.992ZM5.66 8.038a.333.333 0 0 0-.333.333v4.667c0 .184.149.333.333.333h1.333c.184 0 .334-.15.334-.333V8.37a.333.333 0 0 0-.334-.333H5.66Zm-3.333 2.666a.333.333 0 0 0-.334.334v2c0 .184.15.333.334.333h1.333c.184 0 .333-.15.333-.333v-2a.333.333 0 0 0-.333-.334H2.326Zm10 1.334a.333.333 0 0 0-.334.333v.667c0 .184.15.333.333.333h1.334c.184 0 .333-.15.333-.333v-.667a.333.333 0 0 0-.333-.333h-1.334Z"
      fill={props.color || "#777E91"}
    />
  </svg>
);

export default AnalystSvg;
