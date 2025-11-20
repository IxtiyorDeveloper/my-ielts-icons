import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg
      width={props.width ?? '20'}
      height={props.height ?? '20'}
      viewBox='0 0 20 20'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <path
        d='M6.24851 2.49609V4.99714'
        stroke={props.color ?? '#FCFCFD'}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M13.7516 2.49609V4.99714'
        stroke={props.color ?? '#FCFCFD'}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M9.16639 17.5057H4.99799C3.6167 17.5057 2.49695 16.386 2.49695 15.0047V6.25104C2.49695 4.86975 3.6167 3.75 4.99799 3.75H15.0022C16.3834 3.75 17.5032 4.86975 17.5032 6.25104V7.50156'
        stroke={props.color ?? '#FCFCFD'}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M9.58319 13.3348H8.74951'
        stroke={props.color ?? '#FCFCFD'}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M6.24851 13.2306C6.19095 13.2306 6.1443 13.2773 6.1443 13.3348C6.1443 13.3924 6.19095 13.439 6.24851 13.439C6.30606 13.439 6.35272 13.3924 6.35272 13.3348C6.35272 13.2773 6.30606 13.2306 6.24851 13.2306'
        stroke={props.color ?? '#FCFCFD'}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M10.8337 10.0028H8.74951'
        stroke={props.color ?? '#FCFCFD'}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        d='M6.24851 9.89857C6.19095 9.89857 6.1443 9.94522 6.1443 10.0028C6.1443 10.0603 6.19095 10.107 6.24851 10.107C6.30606 10.107 6.35272 10.0603 6.35272 10.0028C6.35272 9.94522 6.30606 9.89857 6.24851 9.89857'
        stroke={props.color ?? '#FCFCFD'}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M12.5011 17.0881V16.7496C12.5038 15.7866 13.2838 15.0067 14.2468 15.0039H16.5911C17.5541 15.0067 18.3341 15.7866 18.3369 16.7496V17.0881C18.3369 17.3183 18.1502 17.5049 17.92 17.5049H12.9179C12.6877 17.5049 12.5011 17.3183 12.5011 17.0881Z'
        stroke={props.color ?? '#FCFCFD'}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <ellipse
        cx='15.4189'
        cy='11.4603'
        rx='1.66736'
        ry='1.66736'
        stroke={props.color ?? '#FCFCFD'}
        strokeWidth='1.5'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}

export default SvgComponent
