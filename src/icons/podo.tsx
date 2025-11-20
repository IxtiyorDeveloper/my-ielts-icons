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
      stroke={props.color || "#777E90"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.511}
      d="M7.753 8.474V6.059M7.752 10.413a.161.161 0 1 0 .001.323.161.161 0 0 0-.001-.323"
    />
    <path
      stroke={props.color || "#777E90"}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.511}
      d="m9.058 2.673 4.946 8.657a1.51 1.51 0 0 1-1.31 2.258H2.8a1.51 1.51 0 0 1-1.31-2.258l4.946-8.657a1.509 1.509 0 0 1 2.62 0Z"
      clipRule="evenodd"
    />
  </svg>
);
export default SvgComponent;
