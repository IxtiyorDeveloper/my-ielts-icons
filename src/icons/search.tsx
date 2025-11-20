import * as React from "react";
import { IIconProps } from "types";

const SearchSvg = (props: IIconProps) => (
  <svg
    width={20}
    height={20}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M11.494 11.494a.833.833 0 0 1 1.179 0l4.583 4.583a.833.833 0 1 1-1.179 1.179l-4.583-4.583a.833.833 0 0 1 0-1.179Z"
      fill="#777E91"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M8.333 4.167a4.167 4.167 0 1 0 0 8.333 4.167 4.167 0 0 0 0-8.333ZM2.5 8.333a5.833 5.833 0 1 1 11.667 0 5.833 5.833 0 0 1-11.667 0Z"
      fill="#777E91"
    />
  </svg>
);

export default SearchSvg;
