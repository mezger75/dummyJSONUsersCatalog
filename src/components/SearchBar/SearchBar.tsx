import type { ChangeEvent } from 'react'
import styles from './SearchBar.module.css'

interface SearchBarProps {
  value: string
  placeholder?: string
  onChange: (value: string) => void
}

export const SearchBar = ({ value, placeholder, onChange }: SearchBarProps) => {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value)
  }

  return (
    <div className={styles.root}>
      <div className={styles.inputWrapper}>
        <span className={styles.icon}>🔍</span>
        <input
          type="search"
          className={styles.input}
          placeholder={placeholder}
          value={value}
          onChange={handleChange}
        />
      </div>
    </div>
  )
}

export default SearchBar

