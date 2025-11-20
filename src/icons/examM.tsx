import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const ExamMSvg: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 16}
    height={props.height || 16}
    fill="none"
    viewBox="0 0 16 16"
    {...props}
  >
    <g fill={props.color || "#000"} clipPath="url(#a)">
      <path d="M1 15.5h9.5a.5.5 0 0 0 .5-.5V1a.5.5 0 0 0-.5-.5H1a.5.5 0 0 0-.5.5v14a.5.5 0 0 0 .5.5Zm.5-14H10v13H1.5v-13Zm13.985 2.132a.509.509 0 0 0-.027-.082l-1-2.25a.5.5 0 0 0-.913 0l-1 2.25a.509.509 0 0 0-.027.083v.014a.502.502 0 0 0-.018.103v10a1 1 0 0 0 1 1h1a1 1 0 0 0 1-1v-10a.502.502 0 0 0 0-.103l-.015-.014ZM13.5 4.25h1v7.5h-1v-7.5Zm.73-1h-.46l.23-.52.23.52Zm.27 10.5h-1v-1h1v1Z" />
      <path d="m4.457 3.041-1.06 1.06-.355-.352a.5.5 0 1 0-.708.707l.708.708a.5.5 0 0 0 .707 0l1.415-1.415a.5.5 0 1 0-.707-.708Zm0 3.5-1.06 1.06-.355-.352a.5.5 0 1 0-.708.707l.708.708a.5.5 0 0 0 .707 0l1.415-1.415a.5.5 0 1 0-.707-.708Zm0 3.5-1.06 1.06-.355-.352a.5.5 0 1 0-.708.707l.708.708a.502.502 0 0 0 .707 0l1.415-1.415a.5.5 0 0 0-.707-.708ZM8.999 3.75h-2.5a.5.5 0 1 0 0 1h2.5a.5.5 0 0 0 0-1Zm0 3.5h-2.5a.5.5 0 1 0 0 1h2.5a.5.5 0 0 0 0-1Zm-.25 3.5h-2.5a.5.5 0 1 0 0 1h2.5a.5.5 0 0 0 0-1Z" />
    </g>
    <defs>
      <clipPath id="a">
        <path fill="#fff" d="M0 0h16v16H0z" />
      </clipPath>
    </defs>
  </svg>
);
export default ExamMSvg;
