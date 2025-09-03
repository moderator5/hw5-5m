import React from 'react'

export const Input = ({ inputValue }) => {
    return (
        <input
            type="text"
            ref={inputValue}
            placeholder='Введите что-нибудь'
        />
    )
}