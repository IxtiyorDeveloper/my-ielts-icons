import * as React from "react";

type TProps = {
  isActive?: boolean;
  onClick?: () => void;
};
const SwitchControlSvg = (props: TProps) => (
  <svg
    width={22}
    height={22}
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10Zm5.559-12.5a.75.75 0 1 0-1.118-1l-3.369 3.763c-.683.762-1.142 1.273-1.535 1.604-.375.314-.595.383-.787.383-.192 0-.412-.069-.787-.383-.393-.33-.852-.842-1.535-1.604l-.87-.97a.75.75 0 0 0-1.117 1l.907 1.012c.635.71 1.166 1.303 1.65 1.71.513.43 1.066.735 1.752.735.686 0 1.239-.304 1.752-.735.484-.407 1.015-1 1.65-1.71L17.56 9.5Z"
      fill={props.isActive ? "#23C16B" : "#979C9E"}
    />
  </svg>
);

export default SwitchControlSvg;
