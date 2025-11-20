import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const SpeakingSvg: FC<IIconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={props.width || 18}
    height={props.height || 14}
    viewBox="0 0 18 14"
    fill="none"
    {...props}
  >
    <path
      fill={props.color || "#000"}
      d="M7.706 13.083H1.584V9.456A4.902 4.902 0 0 1 0 5.84 4.927 4.927 0 0 1 4.922.918a4.93 4.93 0 0 1 4.748 3.63l.019.065.036.807 1.486 2.083-1.306.948v.726c0 .873-.71 1.584-1.585 1.584h-.614v2.322Zm-4.888-1.235h3.653V9.526H8.32a.35.35 0 0 0 .35-.35V7.824l.824-.6-.986-1.382-.047-1.033a3.693 3.693 0 0 0-3.54-2.655A3.69 3.69 0 0 0 1.235 5.84c0 1.111.494 2.152 1.356 2.856l.227.185v2.967ZM12.584 9.724l-.873-.873a1.43 1.43 0 0 0 0-2.02l.873-.874a2.667 2.667 0 0 1 0 3.767Z"
    />
    <path
      fill={props.color || "#000"}
      d="m14.252 11.041-.873-.873a3.292 3.292 0 0 0 0-4.65l.873-.873a4.529 4.529 0 0 1 0 6.396Z"
    />
    <path
      fill={props.color || "#000"}
      d="m16.166 12.272-.873-.873a5.038 5.038 0 0 0 0-7.116l.873-.873a6.273 6.273 0 0 1 0 8.862Z"
    />
  </svg>
);

export default SpeakingSvg;
