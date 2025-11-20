import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const ListeningSvg: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 16}
    height={props.height || 16}
    viewBox="0 0 16 16"
    fill="none"
    {...props}
  >
    <path
      fill={props.color || "#000"}
      d="M7.997.793C3.587.813 0 4.417 0 8.827c0 1.339.336 2.659.97 3.829V10.53c0-.39.14-.754.384-1.066a6.723 6.723 0 0 1-.03-.638c0-3.683 2.996-6.693 6.673-6.71 3.683.017 6.68 3.027 6.68 6.71 0 .236-.014.472-.038.707.212.295.332.634.332.997v2.232A8.037 8.037 0 0 0 16 8.827C16 4.417 12.412.813 7.997.793Z"
    />
    <path
      fill={props.color || "#000"}
      d="M1.462 10.189c-.034.11-.052.225-.052.343v3c0 .926 1.103 1.676 2.463 1.676H4.91V8.855H3.873c-1.187 0-2.178.572-2.411 1.334ZM14.531 13.532v-3c0-.072-.007-.143-.02-.213-.154-.826-1.189-1.464-2.443-1.464h-1.037v6.353h1.037c1.36 0 2.463-.75 2.463-1.676Z"
    />
  </svg>
);

export default ListeningSvg;
