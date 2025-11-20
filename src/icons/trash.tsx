import * as React from 'react'
import { IIconProps } from 'types'

function SvgComponent(props: IIconProps) {
  return (
    <svg width={20} height={20} viewBox='0 0 20 20' fill='none' xmlns='http://www.w3.org/2000/svg' {...props}>
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M3.813 4.795a.77.77 0 01.56-.24h11.254a.77.77 0 01.56.24.742.742 0 01.201.567l-.804 10.46a2.634 2.634 0 01-2.632 2.426H7.047a2.634 2.634 0 01-2.631-2.425L3.61 5.362a.742.742 0 01.202-.567zm9.14 11.953c.569 0 1.062-.441 1.108-1.039l.743-9.654H5.196l.742 9.655c.046.597.54 1.038 1.11 1.038h5.904z'
        fill={props.color || '#23262F'}
      />
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M2.567 5.31c0-.414.341-.75.763-.75H16.67c.422 0 .763.336.763.75 0 .415-.341.75-.763.75H3.33a.757.757 0 01-.763-.75z'
        fill={props.color || '#23262F'}
      />
      <path
        fillRule='evenodd'
        clipRule='evenodd'
        d='M7.655 3.243a.182.182 0 00-.175.188v1.126h5.039V3.43a.182.182 0 00-.175-.188h-4.69zm-1.701.188c0-.92.749-1.688 1.7-1.688h4.69c.953 0 1.702.768 1.702 1.688v1.876c0 .414-.342.75-.764.75H6.717a.757.757 0 01-.763-.75V3.43zM11.641 8.312c.422 0 .764.336.764.75v4.69c0 .414-.342.75-.764.75a.757.757 0 01-.763-.75v-4.69c0-.414.341-.75.763-.75zM8.358 8.312c.422 0 .763.336.763.75v4.69c0 .414-.341.75-.763.75a.757.757 0 01-.763-.75v-4.69c0-.414.341-.75.763-.75z'
        fill={props.color || '#23262F'}
      />
    </svg>
  )
}

export default SvgComponent
