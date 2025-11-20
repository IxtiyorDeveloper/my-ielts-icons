import * as React from "react";
import { IIconProps } from "types";

const TeachSmthSvg = (props: IIconProps) => (
  <svg
    width={props.width || 16}
    height={props.height || 16}
    fill="none"
    viewBox="0 0 16 16"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <g clipPath="url(#a)" fill={props.color || "#23262F"}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12.493 6.508h-.946l-.836 1.366-.83-1.366h-.99S6.61 6.48 6.445 8.448v.26l-.891-.611-.104-.072c-.888-.687-1.752.413-1.084 1.08l.495.336.69.462 1.314.874c.44.275 1.094-.099 1.094-.668V8.76h.677v3.23h4.104V8.78h.726v2.587c0 1 1.512.997 1.512 0V8.449s.09-1.892-2.485-1.941Z"
      />
      <path d="M12.08 5.48a1.933 1.933 0 0 1-2.738 0 2.048 2.048 0 0 1-.597-1.457c0-.572.228-1.086.597-1.454a1.932 1.932 0 0 1 2.738 0 2.049 2.049 0 0 1 .596 1.457 2.048 2.048 0 0 1-.596 1.454ZM.707 4.99l3.53 2.777-.248.495L.465 5.488l.242-.498Z" />
    </g>
    <defs>
      <clipPath id="a">
        <path fill="#fff" d="M0 0h16v16H0z" />
      </clipPath>
    </defs>
  </svg>
);

export default TeachSmthSvg;
