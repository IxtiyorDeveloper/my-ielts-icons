import * as React from "react";
import { IIconProps } from "../types";

const SVGComponent = (props: IIconProps) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width ?? 21}
    height={props.height ?? 21}
    viewBox="0 0 21 21"
    fill="none"
    {...props}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M2 10.4486C2 5.8462 5.73096 2.11523 10.3333 2.11523C14.9357 2.11523 18.6667 5.8462 18.6667 10.4486C18.6667 15.0509 14.9357 18.7819 10.3333 18.7819C5.73096 18.7819 2 15.0509 2 10.4486ZM13.4226 9.37116C13.748 9.04572 13.748 8.51808 13.4226 8.19265C13.0972 7.86721 12.5695 7.86721 12.2441 8.19265L9.5 10.9367L8.42259 9.85931C8.09715 9.53387 7.56951 9.53387 7.24408 9.85931C6.91864 10.1847 6.91864 10.7124 7.24408 11.0378L8.91074 12.7045C9.23618 13.0299 9.76382 13.0299 10.0893 12.7045L13.4226 9.37116Z"
      fill={props.color ?? "#329961"}
    />
  </svg>
);
export default SVGComponent;
