import * as React from "react";
import { IIconProps } from "types";

const NoteEditSvg = (props: IIconProps) => (
  <svg
    width={16}
    height={16}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      clipRule="evenodd"
      d="m6.695 11.925 6.853-6.854c.52-.52.52-1.364 0-1.885l-.748-.749a1.333 1.333 0 0 0-1.885 0L4.06 9.291c-.098.098-.179.21-.242.332L2.065 13.02c-.297.577.321 1.195.898.899l3.4-1.751c.122-.064.234-.145.332-.243Z"
      stroke={props.color || "#777E91"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="m3.941 9.46 2.587 2.588M12.002 14.001H2.695"
      stroke={props.color || "#777E91"}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default NoteEditSvg;
