import * as React from "react";
import { FC } from "react";
import { IIconProps } from "types";

const GroupSvg: FC<IIconProps> = (props) => (
  <svg
    viewBox="0 0 20 20"
    width={props.width || 20}
    height={props.height || 20}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M17.327 7.937a1.686 1.686 0 1 1-2.384 2.384 1.686 1.686 0 0 1 2.384-2.384M11.835 4.927a2.596 2.596 0 1 1-3.672 3.671 2.596 2.596 0 0 1 3.672-3.67M5.057 7.937a1.686 1.686 0 1 1-2.384 2.384 1.686 1.686 0 0 1 2.384-2.384M19.166 15.833v-.913c0-1.15-.932-2.083-2.083-2.083h-.667M.833 15.833v-.913c0-1.15.932-2.083 2.083-2.083h.668M14.449 15.833V14.5a2.917 2.917 0 0 0-2.917-2.916H8.466a2.917 2.917 0 0 0-2.916 2.916v1.334"
      stroke={props.color || "#777E91"}
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default GroupSvg;
