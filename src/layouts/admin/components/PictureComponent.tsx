import React from 'react'
import type { IPicture } from '../../../interface'

type Props = {
    item: IPicture,
    onclick: (value: IPicture) => void
}
function PictureComponent({ item, onclick }: Props) {
    return (
        <div key={item.id}>
            <img src={item.download_url} height={item.height} width="400" alt="" />
            <h3>{item.author}</h3>
            <button onClick={() => onclick(item)}>Chọn</button>
        </div>
    )
}

export default PictureComponent